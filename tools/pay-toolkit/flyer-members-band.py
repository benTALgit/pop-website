"""Re-lay the Dec 2 flyer's bottom logo band as POP + coalition members only, with an endorsers line.

Nov 30, 2026: the band had grown to 29 logos (15 + 14) and read as cluttered. Ben asked for just the
POP coalition member logos plus "and endorsers" and the URL of the endorsers list. This keeps the
POP logo and the 17 members (Airtable Organizations, Coalition Member = checked), 9 per row in two
rows, a little larger, and adds one line of text under them.
Later the same day: the POP logo goes first and larger, with a thin rule and its 17 members beside it
(it isn't one of its own members), and the line says how many endorsers (N_ENDORSERS).
Run on the 29-logo files: git show d18aa20~1:<path> > <path>. Endorsers live on the site only now:
new endorsers no longer need a flyer change.

Run from the repo root on the CURRENT 29-logo PDFs (EN, ES, combined); it writes <file>.new.
Then paste the band into the JPGs: render page 1 at 150 dpi and paste box (100,1480,960,1640).
If membership changes, edit KEEP (indices into the old band, row-major after sorting) or rebuild
from patch-flyer-logos.py's history.
"""
import sys
import pymupdf as fitz

OLD = 29
# old band order: row 1 (15) = Empire State, POP, UFT, CSEA/VOICE, DC 37, Day Care Council, NY Union Child Care
# Coalition, ECE on the Move, Las Doñas, NYCC, Make the Road, Citizen Action, AQE, MomsRising, CWE;
# row 2 (14) = ILR Worker Institute, The Action Lab, UNH, Hamilton-Madison, WNY CCAT, All Our Kin, PEC, SEFA,
# WNY Women's Foundation, NAFCC, WHEDco, CC4EFN, NY WFP, First Learning.
POP = 1  # the POP logo: first and larger, with the members beside it
KEEP = [0] + list(range(2, 15)) + [15, 16, 19]  # the 17 members: row 1 minus POP, then ILR, Action Lab, WNY CCAT
PER = 9
POP_H = 44.0        # POP logo height, pt
PX0, PX1 = 50.0, 128.0  # POP logo column; a thin rule follows it, then the members
AREA = 520.0        # pt², each member logo's target box area
MAXH = 22.0
MX0 = 140.0         # members start here (to X1)
X0, X1 = 50.0, 448.0
ROWY = [722.0, 751.0]
TEXT_Y = 779.0      # baseline of the endorsers line
N_ENDORSERS = '20+'  # endorsers on the page that are not coalition members (27 listed, 7 of them members, Nov 30)
TEXT = {'en': f'and {N_ENDORSERS} endorsers: popny.org/pay#endorsers',
        'es': f'y más de {N_ENDORSERS[:-1]} organizaciones aliadas: popny.org/pay#endorsers'}
COLOR = (0x4A / 255, 0x40 / 255, 0x40 / 255)  # the flyer's body text colour


def patch(path):
    d = fitz.open(path)
    for p in d:
        infos = [i for i in p.get_image_info(xrefs=True) if i['bbox'][1] > 700 and i['bbox'][2] < 450]
        assert len(infos) == OLD, (path, len(infos))
        infos.sort(key=lambda i: (i['bbox'][1] > 745, i['bbox'][0]))
        items = [(infos[k]['xref'], fitz.Rect(infos[k]['bbox'])) for k in KEEP]
        p.add_redact_annot(fitz.Rect(X0 - 4, 706, X1 + 2, 786), fill=False)
        p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_REMOVE, graphics=fitz.PDF_REDACT_LINE_ART_NONE,
                           text=fitz.PDF_REDACT_TEXT_NONE)
        pi = infos[POP]; pr = fitz.Rect(pi['bbox']); ph = POP_H; pw = ph * pr.width / pr.height
        if pw > PX1 - PX0: pw = PX1 - PX0; ph = pw * pr.height / pr.width
        pcx, pcy = (PX0 + PX1) / 2, (ROWY[0] + ROWY[1]) / 2
        p.insert_image(fitz.Rect(pcx - pw / 2, pcy - ph / 2, pcx + pw / 2, pcy + ph / 2), xref=pi['xref'])
        p.draw_line((MX0 - 6, ROWY[0] - 13), (MX0 - 6, ROWY[1] + 13), color=COLOR, width=0.6)
        slot = (X1 - MX0) / PER
        for n, (xref, r) in enumerate(items):
            row, col = divmod(n, PER)
            in_row = min(PER, len(items) - row * PER)
            a = r.width / r.height  # equal visual area for every logo, within the slot and a max height
            w = (AREA * a) ** .5; h = w / a
            if w > slot - 5: w = slot - 5; h = w / a
            if h > MAXH: h = MAXH; w = h * a
            cx = MX0 + slot * (col + .5 + (PER - in_row) / 2); cy = ROWY[row]
            p.insert_image(fitz.Rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), xref=xref)
        lang = 'es' if 'cumpleaños' in p.get_text() else 'en'  # the combined file has both pages
        t = TEXT[lang]; fs = 8.5
        tw = fitz.get_text_length(t, fontname='helv', fontsize=fs)
        p.insert_text(((MX0 + X1) / 2 - tw / 2, TEXT_Y), t, fontname='helv', fontsize=fs, color=COLOR)
    d.save(path + '.new', garbage=3, deflate=True)
    d.close()


for f in sys.argv[1:]:
    patch(f)
    print('patched', f)
