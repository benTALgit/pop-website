// Ben's birthday fundraiser (popchildcare.org/hbdben): live progress bar.
//
// POST /api/hbdben/actblue   ActBlue "ActBlue Default" webhook (Basic auth). Keeps only gifts made on
//                            the hbdben and pophbdben forms and stores order number, amount, form and
//                            time in Airtable (POP base, "HBD Ben gifts (webhook)"). No donor details.
// GET  /api/hbdben/progress  { goal, raised, gifts, updated, source } for the page.
//
// The total = hbdben/progress.json on GitHub (the hourly count from the Google Sheet, as of its
// "updated" time) + webhook gifts made after that time. So nothing is double counted, and the hourly
// count catches anything the webhook missed.
//
// Copy of this file lives in the pop-website repo at tools/replit/server/hbdben.ts.

import type { Express, Request } from "express";
import { createHash, timingSafeEqual } from "node:crypto";
import { ReplitConnectors } from "@replit/connectors-sdk";

const GIFTS_PATH = "/v0/appZZI67MRBI5Lgpg/tblzAuImmvA8hp1nO";
const PROGRESS_JSON =
  "https://raw.githubusercontent.com/benTALgit/pop-website/main/hbdben/progress.json";
const FORMS = new Set(["hbdben", "pophbdben"]);
const SKIP_EMAILS = new Set(["ben@actionlabny.org"]);
// sha256 of "username:password" for the ActBlue webhook's Basic auth.
const AUTH_SHA256 = "cd9b85849e6e55937c9712e6d575a8d605a703b389c9fcb544bc1844a1ceea2b";

async function airtable(endpoint: string, init: { method: string; body?: string }): Promise<Response> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  try {
    const r = await new ReplitConnectors().proxy("airtable", endpoint, { ...init, headers });
    // HTTP 400 "Connection is disconnected" means the Airtable login has dropped; nothing was saved.
    const dropped = r.status === 400 && /connection is disconnected|reconnect this connection/i.test(await r.clone().text());
    if (!dropped && ![401, 403, 404].includes(r.status)) return r as unknown as globalThis.Response;
  } catch {
    /* fall through to API key */
  }
  const key = process.env.AIRTABLE_API_KEY;
  if (!key) throw new Error("Airtable is not configured.");
  return (await fetch(`https://api.airtable.com${endpoint}`, {
    ...init,
    headers: { ...headers, Authorization: `Bearer ${key}` },
  })) as unknown as globalThis.Response;
}

function authOk(req: Request): boolean {
  const h = req.headers.authorization || "";
  if (!h.startsWith("Basic ")) return false;
  const supplied = Buffer.from(h.slice(6), "base64").toString("utf8");
  const a = createHash("sha256").update(supplied).digest();
  const b = Buffer.from(AUTH_SHA256, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

type Gift = { order: string; amount: number; created: string };
let giftsCache: { at: number; gifts: Gift[] } | null = null;
let baseCache: { at: number; data: { goal: number; raised: number; gifts: number; updated: string } } | null = null;

async function loadGifts(force = false): Promise<Gift[]> {
  if (!force && giftsCache && Date.now() - giftsCache.at < 10_000) return giftsCache.gifts;
  const gifts: Gift[] = [];
  let offset = "";
  do {
    const r = await airtable(`${GIFTS_PATH}?pageSize=100${offset ? `&offset=${offset}` : ""}`, { method: "GET" });
    if (!r.ok) throw new Error(`Airtable HTTP ${r.status}`);
    const j = (await r.json()) as { records: { fields: Record<string, unknown> }[]; offset?: string };
    for (const rec of j.records) {
      const f = rec.fields;
      gifts.push({ order: String(f.Order ?? ""), amount: Number(f.Amount) || 0, created: String(f.Created ?? "") });
    }
    offset = j.offset || "";
  } while (offset);
  giftsCache = { at: Date.now(), gifts };
  return gifts;
}

async function loadBase() {
  if (baseCache && Date.now() - baseCache.at < 60_000) return baseCache.data;
  const r = await fetch(`${PROGRESS_JSON}?t=${Math.floor(Date.now() / 60_000)}`);
  if (!r.ok) throw new Error(`GitHub HTTP ${r.status}`);
  const d = (await r.json()) as { goal?: number; raised?: number; gifts?: number; updated?: string };
  const data = { goal: Number(d.goal) || 4200, raised: Number(d.raised) || 0, gifts: Number(d.gifts) || 0, updated: String(d.updated || "") };
  baseCache = { at: Date.now(), data };
  return data;
}

export function registerHbdbenRoutes(app: Express) {
  app.post("/api/hbdben/actblue", async (req, res) => {
    if (!authOk(req)) {
      res.setHeader("WWW-Authenticate", 'Basic realm="hbdben"');
      res.sendStatus(401);
      return;
    }
    try {
      const body = (req.body || {}) as Record<string, any>;
      const c = body.contribution || {};
      const form = String(c.contributionForm || body.form?.name || "").toLowerCase();
      const email = String(body.donor?.email || "").toLowerCase();
      const order = String(c.orderNumber || "");
      const created = String(c.createdAt || new Date().toISOString());
      const lineitems: any[] = Array.isArray(body.lineitems) ? body.lineitems : [];
      const amount = Math.round(lineitems.reduce((s, li) => s + (Number(li?.amount) || 0), 0) * 100) / 100;
      if (!FORMS.has(form) || SKIP_EMAILS.has(email) || !order || !(amount > 0)) {
        res.status(200).json({ ok: true, counted: false });
        return;
      }
      const gifts = await loadGifts(true);
      if (!gifts.some((g) => g.order === order)) {
        const r = await airtable(GIFTS_PATH, {
          method: "POST",
          body: JSON.stringify({ records: [{ fields: { Order: order, Amount: amount, Form: form, Created: created } }], typecast: true }),
        });
        if (!r.ok) throw new Error(`Airtable HTTP ${r.status}`);
        giftsCache = null;
      }
      res.status(200).json({ ok: true, counted: true });
    } catch (err) {
      console.error("hbdben webhook failed:", String(err));
      res.sendStatus(500); // ActBlue retries
    }
  });

  app.get("/api/hbdben/progress", async (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const base = await loadBase();
      const since = Date.parse(base.updated) || 0;
      let raised = base.raised;
      let count = base.gifts;
      try {
        for (const g of await loadGifts()) {
          if ((Date.parse(g.created) || 0) > since) {
            raised += g.amount;
            count += 1;
          }
        }
      } catch (err) {
        console.warn("hbdben gifts read failed:", String(err));
      }
      res.json({ goal: base.goal, raised: Math.round(raised * 100) / 100, gifts: count, updated: new Date().toISOString(), source: "live" });
    } catch (err) {
      console.error("hbdben progress failed:", String(err));
      res.status(503).json({ error: "unavailable" });
    }
  });
}
