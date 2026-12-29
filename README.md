# popny.org

Pages for Providers Organized for Power (POP), served by GitHub Pages at popny.org.

- `dec2/`: the Dec 2, 2026 launch has passed, so popny.org/dec2 now forwards to the campaign page. The registration page is kept in `archive/dec2-launch-registration/`; `dec2/assets/` stays because other pages use its photos and logos
- `pay/`: Pay Our Providers campaign page (popny.org/pay)
- `pay/toolkit/`: social media kit, one-pagers and launch flyer (popny.org/pay/toolkit)
- `pay/endorse/`: endorsement form (popny.org/pay/endorse)
- `pay/statement/`: endorsers add a statement or letter to the campaign's letter to Governor Hochul, due Jan 15, 2027 (popchildcare.org/campaign/statement/). Saves to Airtable "Governor Letter Statements" through `/api/governor-statement` (`tools/replit/governor-statement-route.ts`)
- `pay/testify/`, `testify/`, `testifica/`: the Oct 29, 2026 hearing sign-up is over, so these now forward to the campaign page. The page and testimony guide are kept in `archive/oct29-hearing-testify/` (see its README to reuse them for the next hearing)
- `captains/`: the campaign team's district captains map (popchildcare.org/captains), behind a team password. See "District captains" below
- `releases/<slug>/`: POP press releases with their photo gallery and video (popchildcare.org/releases/<slug>/), linked from the Press tab. See "Press releases" below
- `pay-equity-act/`: the Shirley Chisholm ECE Pay Equity Act policy proposal (popchildcare.org/pay-equity-act/): the PDF to download, the pages to read on the site, and `cover.jpg`, the thumbnail the homepage News section uses. Also holds the two-sided CCAP & Shirley Chisholm Act 1-Pager (`ccap-shirley-chisholm-act-1-pager.pdf` and `one-pager-cover.jpg`), linked above the proposal here and on the toolkit page. Copy the folder into Replit's `client/public/pay-equity-act/`
- `support/`: the Support page, the Pay Our Providers shirt fundraiser (popchildcare.org/support/). The shirt card links to the Custom Ink campaign (customink.com/fundraising/popchildcare) instead of embedding Custom Ink's widget, so their logo stays off the page; the goal bar is set by hand (`18 shirts sold`, `width: 18%`) until a live count is wired up. English/Español toggle; `?lang=es` opens it in Spanish. Copy the folder into Replit's `client/public/support/`. Every site header has a Support button next to Join: the static pages through `pay/site-nav.css` (`.sn-support`), the React pages through `client/src/components/layout/Navigation.tsx` (copy in `tools/replit/`)
- `resources/`: the Resources page (popchildcare.org/resources/). The list comes from the "Resources" table in the POP Airtable base through `/api/resources` (route in `tools/replit/server/resources.ts`), so adding or removing an item never needs a site update. `resources.json` is a backup copy, used only when that read fails. The referral agencies by county are in the page itself (`AG`). `#families` opens Find child care, `?lang=es` opens it in Spanish. Copy the folder into Replit's `client/public/resources/`
- `tools/replit/client/src/pages/Media.tsx`: the events list (`eventItems`) behind /events and the homepage's "On the calendar" (a React file; Replit's `client/src/pages/Media.tsx` is an exact copy). An event moves to Past events by itself the day after its date
- `pay/camp-menu.js`: the caret next to Campaign in the site header, which opens the campaign menu (Demands, Toolkit, Endorse, Champions, Join) from any page. Every static page with the site header loads it right after the header, so new pages need that script line too (the press release and email templates have it). The React pages have the same list in `Navigation.tsx` (`CAMPAIGN_LINKS`); change both together
- `updates/<slug>/`: campaign update emails as web pages, in English and Spanish (popchildcare.org/updates/<slug>/, `?lang=es` opens the Spanish). Not linked from Press. The email's "Lee este correo en español" link points here. `updates/launch-week/` is the Dec 4, 2026 email; it and the Bloomerang HTML block are built by `tools/email/build.py` (`python3 tools/email/build.py`; the block lands in `tools/email/out/`). Copy the folder into Replit's `client/public/updates/`
- `index.html`: sends visitors to popchildcare.org

popchildcare.org is the main site and serves these same pages. On popny.org, each page forwards to the same path on popchildcare.org, so the short links never show an old copy.

Each folder is one page: add `name/index.html` and it's live at popny.org/name.

## Rebuilding the toolkit files

The social graphics (`pay/toolkit/social/*.png`) and one-pager PDFs (`pay/toolkit/onepagers/*.pdf`) are rendered from HTML.
Edit `tools/pay-toolkit/cards.html` or `pay/toolkit/onepagers/*.html`, then from the repo root:

```
python3 -m http.server 8765 &
node tools/pay-toolkit/render.js   # needs Playwright (set PLAYWRIGHT=/path/to/playwright if it isn't resolvable)
```

## Endorsement form

`pay/endorse/` sends each endorsement to a Google Sheet and saves the logo to a Google Drive folder.
To turn it on, paste `pay/endorse/google-sheet-script.gs` into a Google Sheet's Apps Script, deploy it as a web app
(Execute as: Me, Who has access: Anyone), and put the `/exec` URL into `SUBMIT_URL` in `pay/endorse/index.html`.
Until then the form shows its thank-you screen without sending anything.

## Editing text in the preview

The claude.ai preview of the campaign page has an "Edit text" button. Saved edits land in the preview's
`edits.json` as `{"edits": {"<data-e id>": "<new inner HTML>"}}`. To bring them into the site, save that
`edits` object to a file and run `python3 tools/preview_edits.py apply pay/index.html that-file.json`.
The `data-e` attributes on `pay/index.html` mark the editable blocks; after adding new text, run
`python3 tools/preview_edits.py tag pay/index.html` to number the new blocks. `tools/pay-preview/build.sh`
builds the preview folder.

## District captains

`captains/index.html` is only the page: its look, maps and editing screens. It holds no district or committee data,
because this repo is public. The page asks for the team password, then loads and saves everything through the
popchildcare.org server's `/api/captains` route, which checks the password (the `CAPTAINS_CODE` secret in Replit)
and reads and writes two Airtable tables in the POP base: "District Captains" (one row per target district) and
"Captains Committee Homes" (committee members' home districts, never street addresses).

popchildcare.org serves this file straight from the `main` branch here, so changing the look is just editing
`captains/index.html` and merging; it shows up on the site within about five minutes, with no Replit redeploy.
On popny.org the page forwards to popchildcare.org like the others.

## Press releases

The Press tab (popchildcare.org/press) is a React page that lives in Replit (`client/src/pages/Press.tsx`).
`tools/replit/client/src/pages/Press.tsx` is an exact copy of it; card thumbnails live in Replit's `attached_assets/`
(copies in `tools/replit/attached_assets/`). A POP release gets its own static page here at `releases/<slug>/`
(not under `/press/`, because a static folder there would make Express redirect /press to /press/).

To add one: write `releases/<slug>/spec.json` (fields are described at the top of `tools/press/new-release.py`), run
`python3 tools/press/new-release.py releases/<slug>/spec.json`, and paste the import and card it prints at the top of
`featuredLinks` in the Press.tsx copy. To fix text later, edit spec.json and rerun with `--text-only`.
After merging, copy into Replit: `releases/<slug>/**` to `client/public/releases/<slug>/`, the thumbnail to
`attached_assets/`, and Press.tsx to `client/src/pages/Press.tsx`; then publish.
