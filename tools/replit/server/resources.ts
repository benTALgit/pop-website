// popchildcare.org/resources/: the list of resources, read from Airtable.
//
// GET /api/resources   { updated, items: [...] }
//
// Reads the POP base's "Resources" table by field ID. An item goes out only when Status is Approved,
// it has an http(s) link, today (Eastern) is on or after its first day, and its last day hasn't passed.
// Organize and advocate items must have a last day; Find child care listings can stay up without one.
// Staff notes, who added it and the reason for the date never leave the server.
//
// Copy of this file lives in the pop-website repo at tools/replit/server/resources.ts.

import type { Express } from "express";
import { ReplitConnectors } from "@replit/connectors-sdk";

const TABLE_PATH = "/v0/appZZI67MRBI5Lgpg/tblmwiSqq3uvggGBz";
const F = {
  title: "fldBtekYppXFSazr6",
  status: "fld7mkvQs4Q61iwjb",
  link: "fldxDeAPNN7CRCCG2",
  description: "flddvouiYHI3vDVvk",
  org: "fldIW5LSIdgxuzoXo",
  when: "fldDbMh3OkL6dL2xB",
  section: "fldvfMGD5654ou3Xj",
  type: "fld77YMO2BFBxshpE",
  topics: "fldrWwVob7xP1JhXC",
  place: "fldEHBWHdrmspOs2n",
  spanish: "fldSPERDfSynJ8Y9y",
  firstDay: "fldEsXMFoEjaYw5hi",
  lastDay: "fldoAJx20dF3pX9MR",
  date: "fldOIiroaxRAEIGB2",
  dateLabel: "fldsdYvHzomqy7EGj",
  phone: "fldSLMfmoRgrGzCEN",
  titleEs: "fld61IkpkwCw3Rohk",
  descriptionEs: "fldO3E3YvlgpPbFQn",
  whenEs: "fldkSrmvC7ooGINaO",
  dateLabelEs: "fldYb5YpldLkboR6v",
  fromPop: "fldOGM5vLaU9Vv0ag",
} as const;
const FAMILIES = "Find child care";
const CACHE_MS = 10 * 60_000;

type Item = {
  id: string; ti: string; tis: string; b: string; bs: string; u: string; o: string; dt: string; dts: string;
  fam: boolean; t: string; k: string[]; p: string; es: boolean; pop: boolean;
  on: string; off: string; d: string; dl: string; dls: string; ph: string;
};

async function airtable(endpoint: string): Promise<globalThis.Response> {
  try {
    const r = await new ReplitConnectors().proxy("airtable", endpoint, { method: "GET" });
    if (r.ok) return r as unknown as globalThis.Response;
    console.warn(`resources: Airtable connection returned HTTP ${r.status}; trying the API key.`);
  } catch {
    /* fall through to the API key (a dropped connection answers HTTP 400, so any failure counts) */
  }
  const key = process.env.AIRTABLE_API_KEY;
  if (!key) throw new Error("Airtable is not configured.");
  return fetch(`https://api.airtable.com${endpoint}`, { headers: { Authorization: `Bearer ${key}` } });
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const day = (v: unknown) => (/^\d{4}-\d{2}-\d{2}/.test(text(v)) ? text(v).slice(0, 10) : "");
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());

let cache: { at: number; items: Item[] } | null = null;
let loading: Promise<Item[]> | null = null;

async function load(): Promise<Item[]> {
  const items: Item[] = [];
  let offset = "";
  do {
    const q = new URLSearchParams({ pageSize: "100", returnFieldsByFieldId: "true" });
    for (const id of Object.values(F)) q.append("fields[]", id);
    if (offset) q.set("offset", offset);
    const r = await airtable(`${TABLE_PATH}?${q}`);
    if (!r.ok) throw new Error(`Airtable HTTP ${r.status}`);
    const j = (await r.json()) as { records: { id: string; fields: Record<string, unknown> }[]; offset?: string };
    for (const { id, fields: f } of j.records) {
      const u = text(f[F.link]);
      const fam = text(f[F.section]) === FAMILIES;
      const off = day(f[F.lastDay]);
      if (text(f[F.status]) !== "Approved" || !text(f[F.title]) || !/^https?:\/\//i.test(u) || (!off && !fam)) continue;
      items.push({
        id, u, fam, off,
        ti: text(f[F.title]), tis: text(f[F.titleEs]),
        b: text(f[F.description]), bs: text(f[F.descriptionEs]),
        o: text(f[F.org]), dt: text(f[F.when]), dts: text(f[F.whenEs]),
        t: text(f[F.type]), k: Array.isArray(f[F.topics]) ? (f[F.topics] as unknown[]).map(text) : [], p: text(f[F.place]),
        es: f[F.spanish] === true, pop: f[F.fromPop] === true,
        on: day(f[F.firstDay]), d: day(f[F.date]), dl: text(f[F.dateLabel]), dls: text(f[F.dateLabelEs]),
        ph: text(f[F.phone]),
      });
    }
    offset = j.offset || "";
  } while (offset);
  return items;
}

export function registerResourcesRoutes(app: Express) {
  app.get("/api/resources", async (_req, res) => {
    try {
      if (!cache || Date.now() - cache.at > CACHE_MS) {
        try {
          loading ??= load().finally(() => { loading = null; });
          cache = { at: Date.now(), items: await loading };
        } catch (err) {
          console.error("resources read failed:", String(err));
          if (!cache) throw err; // otherwise keep serving the last good list
        }
      }
      const now = today();
      res.setHeader("Cache-Control", "public, max-age=60");
      res.json({
        updated: new Date(cache.at).toISOString(),
        items: cache.items.filter((x) => (!x.on || x.on <= now) && (!x.off || x.off >= now)),
      });
    } catch {
      res.setHeader("Cache-Control", "no-store");
      res.status(503).json({ error: "unavailable" }); // the page falls back to resources/resources.json
    }
  });
}
