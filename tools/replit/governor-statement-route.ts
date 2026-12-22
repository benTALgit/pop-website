// POST /api/governor-statement: saves pay/statement/ (popchildcare.org/campaign/statement/) to the Airtable table
// "Governor Letter Statements", with the uploaded letter attached.
//
// To add to the Replit app:
//  1. server/routes.ts: paste the constants near the other table constants, and the route inside registerRoutes(),
//     after /api/endorse. It reuses popPledgeCors, formRateLimit and popPledgeAirtableRequest, which already exist there.
//  2. server/index.ts: give this path the larger JSON limit too (letters can be 5 MB):
//       (["/api/endorse", "/api/governor-statement"].includes(req.path) ? endorseJsonParser : standardJsonParser)(req, res, next);
//  3. Copy pay/statement/ to wherever payStatic serves pay/ from, like pay/endorse/.

/* ---------- constants ---------- */

const GOV_STATEMENTS_AIRTABLE_PATH = `/v0/${POP_PLEDGE_AIRTABLE_BASE_ID}/tbl5cgM3fHYRTzuuG`;
const GOV_STATEMENT_FIELDS = {
  organization: "fldrVNH3aDnHw5Omg",
  contactName: "fldH5j0YHEUx75isR",
  contactTitle: "fldzVrdQibRvbiVro",
  email: "fldfFoWLWkaIEuCLH",
  statement: "fld9WhDsX30bdMgbY",
  letter: "fld7247lRkTSMy9y1",
  authorized: "fldf5R9qMpWpBq6uT",
  publicOk: "fld4Jjz14wgriilf9",
  status: "fldZ7m8rCrb3u9vL2",
  notes: "fldFNCE7ZFYXvx19l",
} as const;

/* ---------- route (inside registerRoutes) ---------- */

  app.options("/api/governor-statement", popPledgeCors);
  app.post("/api/governor-statement", popPledgeCors, formRateLimit, async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ ok: false });
    }
    if (typeof body.website === "string" && body.website.length > 0) {
      return res.json({ ok: true });
    }
    const schema = z.object({
      form: z.literal("governor-statement"),
      organization: z.string().trim().min(1).max(200),
      contact_name: z.string().trim().min(1).max(200),
      contact_title: z.string().trim().min(1).max(200),
      email: z.string().trim().email().max(200),
      statement: z.string().trim().max(3000).optional().default(""),
      authorized: z.literal(true),
      public_ok: z.boolean().optional().default(false),
      letter: z.object({
        name: z.string().min(1).max(255),
        type: z.enum([
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ]),
        data: z.string().min(1),
      }).optional(),
    }).refine((d) => d.statement.length > 0 || d.letter, { message: "A statement or a letter is required." });
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || "Invalid details." });
    }
    const d = parsed.data;
    if (d.letter) {
      const bytes = Buffer.from(d.letter.data, "base64").length;
      if (!/^[A-Za-z0-9+/]+={0,2}$/.test(d.letter.data) || bytes === 0 || bytes > 5 * 1024 * 1024) {
        return res.status(400).json({ ok: false, error: "The letter must be a file of 5 MB or smaller." });
      }
    }

    const F = GOV_STATEMENT_FIELDS;
    const jsonHeaders = { "Content-Type": "application/json" };
    try {
      const created = await popPledgeAirtableRequest(GOV_STATEMENTS_AIRTABLE_PATH, {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify({
          records: [{
            fields: {
              [F.organization]: d.organization,
              [F.contactName]: d.contact_name,
              [F.contactTitle]: d.contact_title,
              [F.email]: d.email,
              [F.statement]: d.statement,
              [F.authorized]: true,
              [F.publicOk]: d.public_ok,
              [F.status]: "New",
            },
          }],
          typecast: true,
        }),
      });
      if (!created.ok) return res.status(502).json({ ok: false });
      const id = ((await created.json()) as { records?: Array<{ id?: string }> }).records?.[0]?.id;
      if (!id) return res.status(502).json({ ok: false });

      if (d.letter) {
        let uploaded = false;
        try {
          const up = await popPledgeAirtableRequest(
            `https://content.airtable.com/v0/${POP_PLEDGE_AIRTABLE_BASE_ID}/${id}/${F.letter}/uploadAttachment`,
            {
              method: "POST",
              headers: jsonHeaders,
              body: JSON.stringify({ contentType: d.letter.type, filename: d.letter.name, file: d.letter.data }),
            },
          );
          uploaded = up.ok;
        } catch {
          console.error("Governor statement letter upload threw.");
        }
        if (!uploaded) {
          // Keep the row and flag it, so staff can ask the organization to email the letter.
          const patched = await popPledgeAirtableRequest(`${GOV_STATEMENTS_AIRTABLE_PATH}/${id}`, {
            method: "PATCH",
            headers: jsonHeaders,
            body: JSON.stringify({
              fields: { [F.status]: "Needs follow-up", [F.notes]: `Letter upload failed (${d.letter.name}). Ask them to email it.` },
            }),
          });
          if (!patched.ok) console.error("Governor statement upload-failure note also failed.");
        }
      }
      return res.status(201).json({ ok: true, id });
    } catch {
      return res.status(502).json({ ok: false });
    }
  });
