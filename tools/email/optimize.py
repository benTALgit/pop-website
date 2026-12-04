"""Makes email-sized copies (2x their display size) of every picture the Dec 4 email uses,
into updates/launch-week/email/, so the email downloads a few hundred KB instead of ~2 MB.
Run from the repo root: python3 tools/email/optimize.py  (needs Pillow; Playwright for the Met Council SVG)."""
import json, math, os, io, urllib.request
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "updates", "launch-week", "email")
os.makedirs(os.path.join(OUT, "logos"), exist_ok=True)
PH = os.path.join(ROOT, "releases", "pay-our-providers-launch", "photos")

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    return Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=30).read()))

def jpg(im, name, width, q=74):
    im = im.convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, name), "JPEG", quality=q, optimize=True, progressive=True)

jpg(Image.open(os.path.join(PH, "01.jpg")), "hero.jpg", 1200)
for n, w in [("09", 648), ("04", 360), ("10", 336), ("13", 336), ("07", 336)]:
    jpg(Image.open(os.path.join(PH, f"{n}.jpg")), f"photo-{n}.jpg", w)
for name, url in [
    ("press-journal-news.jpg", "https://popchildcare.org/assets/journal-news-albany-2026-12-03-BkfQjh2I.jpg"),
    ("press-poughkeepsie.jpg", "https://popchildcare.org/assets/poughkeepsie-journal-albany-2026-12-03-CD11fxTs.jpg"),
    ("press-harlem-world.jpg", "https://popchildcare.org/assets/harlem-world-pop-launch-2026-12-02-vXnt101c.jpg"),
    ("press-pop-release.jpg", "https://popchildcare.org/assets/pop-launch-2026-12-02-D5MRrqHD.jpg"),
]:
    jpg(fetch(url), name, 524, q=70)
shirt = fetch("https://mms-images.out.customink.com/mms/images/catalog/colors/176100/views/alt/"
              "front_large_extended.png?design=xdn0-00d4-dwdc&pblegacy=1&pblegacysize=big").convert("RGBA")
bg = Image.new("RGBA", shirt.size, "white"); bg.alpha_composite(shirt)
jpg(bg, "shirt.jpg", 340, q=80)
jpg(Image.open(os.path.join(ROOT, "dec2", "assets", "shirley.jpg")), "shirley.jpg", 300, q=80)

# Logos at 2x the size the email shows them (same sizing rule as build.py).
AREA, MAXW, MAXH = 2300, 80, 50
logos = json.load(open(os.path.join(HERE, "logos.json")))
for o in logos:
    if o["src"] is None:
        continue
    path = os.path.join(ROOT, o["src"].split("popchildcare.org/")[1])
    im = Image.open(path).convert("RGBA")
    w, h = im.size
    s = min(math.sqrt(AREA / (w * h)), MAXW / w, MAXH / h)
    W, H = round(w * s) * 2, round(h * s) * 2
    im = im.resize((W, H), Image.LANCZOS)
    flat = Image.new("RGBA", im.size, "white"); flat.alpha_composite(im)  # the email's logo area is white
    flat.convert("RGB").quantize(colors=64).save(
        os.path.join(OUT, "logos", os.path.basename(path)), "PNG", optimize=True)

# Met Council's logo is an SVG, which Gmail won't show: rasterize it to PNG.
from playwright.sync_api import sync_playwright
svg = os.path.join(ROOT, "pay", "assets", "logos", "met-council.svg")
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(device_scale_factor=2)
    pg.set_content(f'<body style="margin:0;background:transparent"><img id=i src="file://{svg}" style="height:50px"></body>')
    pg.goto("file://" + svg) if False else None
    pg.set_content(open(svg).read().replace("<svg", '<svg id="i" style="height:50px;width:auto;display:block"', 1))
    pg.locator("#i").screenshot(path=os.path.join(OUT, "logos", "met-council.png"), omit_background=True)
    b.close()
total = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(OUT) for f in fs)
print(f"{total // 1024} KB in {OUT}")
