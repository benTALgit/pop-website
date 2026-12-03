#!/usr/bin/env python3
"""Build a press release page at releases/<slug>/ and its Press tab thumbnail.

Usage (from the repo root):
    python3 tools/press/new-release.py path/to/spec.json

The spec (keep it next to the page as releases/<slug>/spec.json so the page can be rebuilt):
{
  "slug": "pay-our-providers-launch",          # URL: popchildcare.org/releases/<slug>/
  "kind": "Press release",                       # kicker before the date
  "date": "December 2, 2026",
  "title": "Child Care Providers Launch ...",     # plain text, straight or curly quotes
  "description": "...",                          # meta + social preview text
  "meta_html": "For immediate release · Contact: ...",   # line under the title (HTML)
  "know": ["bullet", "bullet"],                  # optional "What you should know" box (HTML allowed)
  "paragraphs": ["<p> body, HTML allowed", ...], # the release text, one item per paragraph
  "media_note_html": "From the ... Full-size files: <a ...>download from Google Drive</a>.",
  "videos": [{"drive_id": "...", "title": "Video: ..."}],   # Drive file must be shared "anyone with the link"
  "photos": [{"src": "/abs/path.png", "alt": "..."}],      # first photo = lead photo; order = gallery order
  "thumb_photo": 0,                                # which photo becomes the Press card thumbnail
  "thumb_name": "pop-launch-2026-12-02.jpg"       # file name in Replit attached_assets/
}
Photos are resized to 1600px (lightbox/lead) and 640px (gallery tiles), JPEG.
Add --text-only to rebuild index.html from an edited spec without touching the photo files
(the photo "src" paths only need to exist when photos are being made).
"""
import html, json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TEXT_ONLY = "--text-only" in sys.argv
spec = json.load(open([a for a in sys.argv[1:] if not a.startswith("--")][0]))
slug = spec["slug"]
out = os.path.join(ROOT, "releases", slug)
os.makedirs(os.path.join(out, "photos"), exist_ok=True)
esc = lambda s: html.escape(s, quote=True)

def curly(s):
    """Plain title -> typographic HTML (curly quotes and apostrophes)."""
    res, open_q = [], True
    for i, ch in enumerate(s):
        if ch == '"':
            res.append("&ldquo;" if open_q else "&rdquo;"); open_q = not open_q
        elif ch == "'":
            res.append("&rsquo;")
        else:
            res.append(html.escape(ch, quote=False))
    return "".join(res)

# Photos
photos = spec.get("photos", [])
for i, p in enumerate([] if TEXT_ONLY else photos, 1):
    im = Image.open(p["src"]).convert("RGB")
    big = im.copy(); big.thumbnail((1600, 1600))
    big.save(f"{out}/photos/{i:02d}.jpg", quality=80, optimize=True, progressive=True)
    sm = im.copy(); sm.thumbnail((640, 640))
    sm.save(f"{out}/photos/{i:02d}-sm.jpg", quality=78, optimize=True, progressive=True)

def cover_16x9(path, w, h):
    im = Image.open(path).convert("RGB")
    r = w / h
    if im.width / im.height > r:
        nw = int(im.height * r); x = (im.width - nw) // 2; im = im.crop((x, 0, x + nw, im.height))
    else:
        nh = int(im.width / r); y = (im.height - nh) // 2; im = im.crop((0, y, im.width, y + nh))
    return im.resize((w, h), Image.LANCZOS)

if photos and not TEXT_ONLY:
    t = photos[spec.get("thumb_photo", 0)]["src"]
    cover_16x9(t, 1200, 630).save(f"{out}/og.jpg", quality=82, optimize=True)
    assets = os.path.join(ROOT, "tools", "replit", "attached_assets")
    os.makedirs(assets, exist_ok=True)
    cover_16x9(t, 1280, 720).save(os.path.join(assets, spec["thumb_name"]), quality=82, optimize=True, progressive=True)

# Gallery rows: 4 across on desktop with a double-size first tile when that makes even rows.
n = len(photos)
if (n + 3) % 4 == 0:
    rule = ".grid li:first-child { grid-column:span 2; grid-row:span 2; }"
elif n % 4 == 0:
    rule = ""
elif n % 3 == 0:
    rule = ".grid { grid-template-columns:repeat(3, minmax(0,1fr)) !important; }"
else:
    rule = ".grid li:first-child { grid-column:span 2; grid-row:span 2; }"
if n % 2 == 0:  # phones show 2 across under a full-width first tile; keep the last row full
    rule += "\n  @media (max-width:560px) { .grid li:last-child { grid-column:span 2; } }"
if "first-child" not in rule:
    rule += "\n  @media (max-width:560px) { .grid li:first-child { grid-column:span 2; } }"

gallery = "\n".join(
    f'    <li><a href="photos/{i:02d}.jpg"><img src="photos/{i:02d}-sm.jpg" alt="{esc(p["alt"])}" '
    f'width="640" height="360" loading="lazy" decoding="async"></a></li>'
    for i, p in enumerate(photos, 1))
videos = "\n".join(
    f'    <div class="video"><iframe src="https://drive.google.com/file/d/{v["drive_id"]}/preview" '
    f'title="{esc(v["title"])}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>'
    for v in spec.get("videos", []))
know = ""
if spec.get("know"):
    know = ('  <section class="know">\n    <h2>What you should know</h2>\n    <ul>\n'
            + "\n".join(f"      <li>{k}</li>" for k in spec["know"]) + "\n    </ul>\n  </section>")
body = "\n".join(f"  <p>{p}</p>" for p in spec["paragraphs"])
note = f'    <p class="note">{spec["media_note_html"]}</p>' if spec.get("media_note_html") else ""

tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "release-template.html")).read()
title = spec["title"]
for k, v in {
    "{{TITLE_TEXT}}": esc(title), "{{TITLE_ATTR}}": esc(title), "{{TITLE_HTML}}": curly(title),
    "{{DESCRIPTION}}": esc(spec["description"]), "{{SLUG}}": slug,
    "{{KIND}}": esc(spec.get("kind", "Press release")), "{{DATE}}": esc(spec["date"]),
    "{{META}}": spec.get("meta_html", ""), "{{LEAD_ALT}}": esc(photos[0]["alt"]) if photos else "",
    "{{KNOW}}": know, "{{BODY}}": body, "{{MEDIA_NOTE}}": note, "{{VIDEOS}}": videos,
    "{{GALLERY}}": gallery, "{{GRID_RULE}}": rule,
}.items():
    tpl = tpl.replace(k, v)
if not photos:  # no lead photo, no gallery
    tpl = tpl.replace('  <figure class="lead-photo"><img src="photos/01.jpg" alt="" width="1600" height="900"></figure>\n', "")
open(os.path.join(out, "index.html"), "w").write(tpl)

var = "".join(w.capitalize() for w in slug.split("-"))
print(f"Built releases/{slug}/ ({n} photos, {len(spec.get('videos', []))} videos)\n")
print("Press.tsx import (after the last @assets import):")
print(f'import release{var}Thumb from "@assets/{spec["thumb_name"]}";\n')
print("Press.tsx card (top of featuredLinks, newest first):")
print(f"""  {{
    id: "{slug}",
    outlet: "POP",
    type: "{spec.get('kind', 'Press release')}",
    date: "{spec['date']}",
    icon: FileText,
    title: {json.dumps(title, ensure_ascii=False)},
    url: "/releases/{slug}/",
    buttonText: "Read the release{' · Photos & video' if photos or spec.get('videos') else ''}",
    thumbnail: release{var}Thumb,
  }},""")
