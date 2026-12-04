// Copy of the POP pledge code in Replit's server/routes.ts that handles the Join form's
// "Are you a member of a POP Coalition organization?" question. Kept here so the change is reviewable;
// the live code is in Replit (server/routes.ts).
//
// 1. Module level, next to popPledgeZipCache:

// Choice names already used in POP Pledge > "Coalition Organization" for orgs whose name in the
// Organizations table is different. Orgs not listed here are saved under their Organizations name
// (typecast adds the choice the first time).
const POP_PLEDGE_ORG_CHOICES: Record<string, string> = {
  "Alliance for Quality Education (AQE)": "AQE",
  "Citizen Action of New York": "Citizen Action of NY",
  "CSEA / VOICE": "CSEA Voice",
  "DC 37, AFSCME": "DC37",
  "ECE on the Move": "ECE on The Move",
  "Empire State Campaign for Child Care": "ESCCC",
  "ILR Worker Institute (Cornell)": "Cornell University",
  "New York Communities for Change": "NYCC ",
  "UFT (United Federation of Teachers)": "UFT",
};

let popCoalitionOrgsCache: { orgs: string[]; expiresAt: number } | null = null;

// Organizations rows with "Coalition Member" ticked, by name. Cached for 10 minutes.
async function getPopCoalitionOrgs(): Promise<string[]> {
  if (popCoalitionOrgsCache && popCoalitionOrgsCache.expiresAt > Date.now()) {
    return popCoalitionOrgsCache.orgs;
  }
  const orgs: string[] = [];
  let offset: string | undefined;
  do {
    const params = new URLSearchParams();
    params.set("filterByFormula", "{Coalition Member}");
    params.append("fields[]", "Organization");
    params.set("pageSize", "100");
    if (offset) params.set("offset", offset);
    const airtableRes = await popPledgeAirtableRequest(
      `${ENDORSEMENT_ORGANIZATIONS_PATH}?${params.toString()}`,
      { method: "GET" },
    );
    if (!airtableRes.ok) throw new Error(`Coalition orgs lookup failed (${airtableRes.status})`);
    const payload = (await airtableRes.json()) as {
      records?: Array<{ fields?: { Organization?: string } }>;
      offset?: string;
    };
    for (const record of payload.records || []) {
      const name = record.fields?.Organization?.trim();
      if (name) orgs.push(name);
    }
    offset = payload.offset;
  } while (offset);
  orgs.sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
  popCoalitionOrgsCache = { orgs, expiresAt: Date.now() + 10 * 60 * 1000 };
  return orgs;
}

// 2. Routes, next to the /api/pop-pledge/zips route:

app.options("/api/pop-pledge/orgs", popPledgeCors);
app.get("/api/pop-pledge/orgs", popPledgeCors, async (_req, res) => {
  try {
    return res.json({ ok: true, orgs: await getPopCoalitionOrgs() });
  } catch (error) {
    console.error("POP coalition orgs lookup failed.");
    return res.status(502).json({ ok: false, orgs: [] });
  }
});

// 3. In POST /api/pop-pledge:
//    - add to pledgeSchema:
//        organizations: z.array(z.string().max(200)).max(40).optional().default([]),
//    - replace the old `if (data.organization !== "") { ... }` block with:

const orgChoices = new Set<string>();
if (data.organization !== "") orgChoices.add(data.organization);
if (data.organizations.length) {
  // Only names that are on the current coalition list are saved, so the form can't add stray choices.
  let allowed: string[] = [];
  try {
    allowed = await getPopCoalitionOrgs();
  } catch {
    console.error("POP coalition orgs lookup failed; saving pledge without organizations.");
  }
  for (const name of data.organizations) {
    if (allowed.includes(name)) orgChoices.add(POP_PLEDGE_ORG_CHOICES[name] ?? name);
  }
}
if (orgChoices.size) {
  fields["Coalition Organization"] = Array.from(orgChoices);
}

// 4. Campaign Committee checkbox (Dec 4, 2026). In POST /api/pop-pledge:
//    - add to pledgeSchema:
//        committee: z.boolean().optional().default(false),
//    - after the Coalition Organization block:
if (data.committee) {
  // POP Pledge > "Interested in a Campaign Committee" (checkbox), by field ID so renaming it is safe.
  fields["fldEJe5BOiHqI7YFO"] = true;
}

// 5. Required fields (Dec 4, 2026): everything but the organization question is required. In pledgeSchema:
//        phone: z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 10, "A cell phone number is required."),
//        supporter: z.array(z.string()).min(1, "Choose who you are."),
