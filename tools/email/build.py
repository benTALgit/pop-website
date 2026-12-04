"""Builds the POP Dec 4 2026 Bloomerang email as one email-safe HTML block.
All images are already hosted on popchildcare.org (or the outlet / shop that owns them)."""
import json, math, html, os
HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)

S = "https://popchildcare.org"
PH = S + "/releases/pay-our-providers-launch/photos/"
A = S + "/assets/"

CORAL = "#D9472B"; CORAL_D = "#B8361C"; INK = "#1F1A1A"; SOFT = "#4A4040"
PAPER = "#FDF8F7"; CHIP = "#F6ECE9"; LINE = "#E6D9D5"; TEAL = "#1F7A74"
F = "Arial, Helvetica, sans-serif"
FD = "'Arial Black', Arial, Helvetica, sans-serif"

LINKS = dict(
    campaign=S + "/campaign/",
    reps=S + "/campaign/#your-reps",
    pledge=S + "/campaign/#join",
    endorse=S + "/campaign/endorse/",
    video="https://www.instagram.com/reel/DgdhnpnAd6v/",
    release=S + "/releases/pay-our-providers-launch/",
    press=S + "/press",
    shirt=S + "/support/",
)

def p(text, extra=""):
    return (f'<p style="margin:0 0 16px 0;font-family:{F};font-size:17px;line-height:1.55;'
            f'color:{INK};{extra}">{text}</p>')

def a(href, text, color=CORAL_D):
    return f'<a href="{href}" style="color:{color};font-weight:bold;text-decoration:underline;">{text}</a>'

def img(src, alt, w, h=None, href=None, extra="", grow=False):
    hh = f' height="{h}"' if h else ""
    cls = ' class="pop-grow"' if grow else ''
    t = (f'<img{cls} src="{src}" alt="{html.escape(alt)}" width="{w}"{hh} border="0" '
         f'style="display:block;width:100%;max-width:{w}px;height:auto;border:0;outline:none;{extra}">')
    return f'<a href="{href}" target="_blank" style="text-decoration:none;">{t}</a>' if href else t

def button(href, text, bg=CORAL, fg="#FFFFFF"):
    return (f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">'
            f'<tr><td align="center" bgcolor="{bg}" style="border-radius:6px;">'
            f'<a href="{href}" target="_blank" style="display:inline-block;padding:13px 22px;font-family:{F};'
            f'font-size:16px;font-weight:bold;color:{fg};text-decoration:none;border-radius:6px;">{text}</a>'
            f'</td></tr></table>')

def row(inner, pad="0 28px", bg="#FFFFFF"):
    return f'<tr><td bgcolor="{bg}" style="padding:{pad};background:{bg};">{inner}</td></tr>'

def kicker(t, color=CORAL):
    return (f'<p style="margin:0 0 6px 0;font-family:{F};font-size:12px;font-weight:bold;letter-spacing:2px;'
            f'text-transform:uppercase;color:{color};">{t}</p>')

def h2(t):
    return (f'<h2 style="margin:0 0 14px 0;font-family:{FD};font-size:22px;line-height:1.25;color:{INK};'
            f'font-weight:900;">{t}</h2>')

def cols(blocks, gutter=20, total=544, valign="top"):
    """Fluid-hybrid columns: side by side on desktop, stacked on phones, ghost table for Outlook."""
    out = ['<div style="font-size:0;text-align:center;">',
           '<!--[if mso]><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><![endif]-->']
    for i, (w, inner) in enumerate(blocks):
        padr = gutter if i < len(blocks) - 1 else 0
        out.append(f'<!--[if mso]><td width="{w + padr}" valign="{valign}"><![endif]-->')
        out.append(f'<div class="pop-col" style="display:inline-block;width:100%;max-width:{w + padr}px;vertical-align:{valign};'
                   f'text-align:left;font-size:17px;">'
                   f'<div class="pop-colin" style="padding:0 {padr}px 18px 0;">{inner}</div></div>')
        out.append('<!--[if mso]></td><![endif]-->')
    out.append('<!--[if mso]></tr></table><![endif]--></div>')
    return "".join(out)

# ---------- sections ----------
LANG = "en"
def T(en, es):
    return es if LANG == "es" else en

def sections(lang, es_link=None):
    global LANG
    LANG = lang
    parts = []

    # Header: POP logo + campaign tag
    parts.append(row(
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
        f'<td valign="middle" style="width:120px;"><a href="{S}/" target="_blank">'
        f'<img src="{S}/dec2/assets/logos/pop.png" alt="Providers Organized for Power" width="112" '
        f'style="display:block;width:112px;height:auto;border:0;"></a></td>'
        f'<td valign="middle" align="right" style="font-family:{F};font-size:12px;font-weight:bold;'
        f'letter-spacing:2px;text-transform:uppercase;color:{CORAL};">Pay Our Providers<br>'
        f'<span style="color:{SOFT};letter-spacing:1px;">{T("Campaign update &middot; Dec&nbsp;2,&nbsp;2026","Novedades &middot; 2&nbsp;de&nbsp;dic.&nbsp;de&nbsp;2026")}</span></td>'
        f'</tr></table>', pad="22px 28px 18px 28px"))

    # Hero photo + headline band
    parts.append(f'<tr><td style="padding:0;">{img(PH + "01.jpg", "Providers, parents and elected officials fill the stage at Hamilton-Madison House for the Pay Our Providers launch", 600, href=LINKS["release"])}</td></tr>')
    parts.append(row(
        f'<h1 style="margin:0;font-family:{F};font-size:28px;line-height:1.2;color:#FFFFFF;font-weight:bold;">'
        f'{T("What an incredible week this has been!","¡Qué semana tan increíble!")}</h1>',
        pad="20px 28px 20px 28px", bg=CORAL))

    # Greeting + Buffalo
    buffalo_text = (kicker(T("Monday &middot; Buffalo","Lunes &middot; Buffalo")) +
        p(T("On Monday evening, POP joined our partners in Buffalo to celebrate the <b>102nd birthday of the "
          "Honorable Shirley Chisholm</b> and the trailblazing work she did on behalf of workers across the "
          "country and for child care in particular. We signed up new campaign members who are already helping "
          "to lead the charge for provider pay justice in western New York!",
          "El lunes por la tarde, POP se unió a organizaciones aliadas en Buffalo para celebrar el <b>cumpleaños "
          "número 102 de la Honorable Shirley Chisholm</b> y el trabajo pionero que ella hizo por la clase trabajadora "
          "de todo el país y, en especial, por el cuidado infantil. ¡Se sumaron a la campaña nuevas personas que ya "
          "están ayudando a encabezar la lucha por un pago justo para las personas proveedoras en el oeste de Nueva York!"), "margin:0;"))
    shirley = (img(S + "/dec2/assets/shirley.jpg", "Shirley Chisholm", 150, 190, extra="border-radius:4px;") +
               f'<p style="margin:6px 0 0 0;font-family:{F};font-size:12px;line-height:1.3;color:{SOFT};">'
               f'Shirley Chisholm, 1924&ndash;2005</p>')
    parts.append(row(cols([(150, shirley), (374, buffalo_text)]), pad="26px 28px 6px 28px"))

    # Launch + sidebar
    launch_text = (kicker(T("Wednesday &middot; NYC + Albany","Miércoles &middot; NYC + Albany")) +
        p(T("On Wednesday morning, POP gathered in both NYC and Albany to formally launch the <b>Pay Our "
          "Providers</b> campaign. We were joined by 200 providers, parents, advocates, and elected officials "
          "to announce the New York State bill that will guarantee providers the pay they are due:",
          "El miércoles por la mañana, POP se reunió en NYC y en Albany para lanzar oficialmente la campaña <b>Pay Our "
          "Providers</b>. Nos acompañaron 200 personas (proveedoras de cuidado infantil, familias, activistas y "
          "representantes en cargos electos) para anunciar el proyecto de ley del Estado de Nueva York que garantizará "
          "el pago que las personas proveedoras merecen:")) +
        f'<p style="margin:0 0 16px 0;padding:12px 16px;border-left:5px solid {CORAL};background:{CHIP};'
        f'font-family:{FD};font-size:18px;line-height:1.3;color:{INK};font-weight:900;">'
        f'{a(S + "/pay-equity-act/", "The Shirley Chisholm Early Childhood Educator Pay Equity Act", INK)}</p>' +
        img(PH + "09-sm.jpg", "Las Doñas members with their banner at the NYC launch", 324, href=LINKS["release"],
            extra="border-radius:4px;", grow=True))
    sidebar = (
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" '
        f'style="background:{PAPER};border:2px solid {CORAL};border-radius:6px;">'
        f'<tr><td style="padding:16px 16px 18px 16px;">'
        f'{kicker(T("Thank you, champions","Gracias a quienes nos apoyan"))}'
        f'<p style="margin:0 0 12px 0;font-family:{F};font-size:15px;line-height:1.5;color:{INK};">'
        + T(f'Thank you to all of {a(LINKS["campaign"] + "#champions", "POP&rsquo;s elected champions")} for committing '
        f'to pass this bill and to ensure it receives the <b>$2B</b> it needs next year.',
        f'Gracias a cada una de las {a(LINKS["campaign"] + "#champions", "personas legisladoras aliadas de POP")} por '
        f'comprometerse a aprobar este proyecto de ley y a asegurar que reciba los <b>$2 mil millones</b> que necesita '
        f'el próximo año.') + '</p>'
        f'{img(PH + "04-sm.jpg", "Assemblymember and Senator-Elect Jessica González-Rojas announces the bill", 180, href=LINKS["video"], extra="border-radius:4px;", grow=True)}'
        f'<p style="margin:10px 0 0 0;font-family:{F};font-size:15px;line-height:1.45;color:{INK};">'
        + T(f'&#9654; {a(LINKS["video"], "Watch")} Assemblymember and Senator-Elect Jessica Gonz&aacute;lez-Rojas '
        f'announce the bill.', f'&#9654; {a(LINKS["video"], "Miren")} a la asambleísta y senadora electa Jessica '
        f'Gonz&aacute;lez-Rojas anunciar el proyecto de ley.') + '</p>'
        f'</td></tr></table>')
    parts.append(row(cols([(324, launch_text), (212, sidebar)], gutter=8), pad="14px 28px 0 28px"))

    # Photo strip
    strip = [("10-sm.jpg", "Supporters in “Let’s finish what Shirley started” shirts"),
             ("13-sm.jpg", "An adult reads “Who Was Shirley Chisholm?” with a child"),
             ("07-sm.jpg", "A provider holds a Pay Our Providers sign")]
    parts.append(row(cols([(168, img(PH + f, alt, 168, href=LINKS["release"], extra="border-radius:4px;", grow=True))
                           for f, alt in strip], gutter=20, valign="top") +
                     f'<p style="margin:-6px 0 0 0;font-family:{F};font-size:13px;color:{SOFT};text-align:center;">'
                     + T(f'More photos and video: {a(LINKS["release"], "see the launch page")}', f'Más fotos y video: {a(LINKS["release"], "vean la página del lanzamiento")}') + '</p>',
                     pad="6px 28px 22px 28px"))

    # Press
    press = [
        ("journal-news-albany-2026-12-03-BkfQjh2I.jpg", "The Journal News &middot; Video",
         "Why NYS child care workers are pushing for higher pay",
         "https://www.lohud.com/videos/news/politics/2026/12/03/why-nys-child-care-workers-are-pushing-for-higher-pay/93058081007/"),
        ("poughkeepsie-journal-albany-2026-12-03-CD11fxTs.jpg", "Poughkeepsie Journal",
         "NY child care advocates ask for $4B to raise pay, fund universal care",
         "https://www.poughkeepsiejournal.com/story/news/2026/12/03/ny-child-care-advocates-ask-for-4b-to-raise-pay-fund-universal-care/93062722007/"),
        ("harlem-world-pop-launch-2026-12-02-vXnt101c.jpg", "Harlem World Magazine",
         "Child Care Providers Launch &ldquo;Pay Our Providers&rdquo; Campaign Honoring Shirley Chisholm&rsquo;s Birthday",
         "https://www.harlemworldmagazine.com/child-care-providers-launch-pay-our-providers-campaign-in-nyc-and-albany-for-shirley-chisholms-birthday/"),
        ("pop-launch-2026-12-02-D5MRrqHD.jpg", T("POP &middot; Press release","POP &middot; Comunicado de prensa"),
         T("Read the full release, with quotes from our champions and partners","Lean el comunicado completo, con citas de representantes y organizaciones aliadas (en inglés)"), LINKS["release"]),
    ]
    def card(fn, outlet, title, url):
        return (img(A + fn, html.unescape(title), 262, href=url, extra=f"border-radius:4px;border:1px solid {LINE};", grow=True) +
                f'<p style="margin:8px 0 2px 0;font-family:{F};font-size:11px;font-weight:bold;letter-spacing:1.5px;'
                f'text-transform:uppercase;color:{CORAL};">{outlet}</p>'
                f'<p style="margin:0;font-family:{F};font-size:15px;line-height:1.35;font-weight:bold;">'
                f'<a href="{url}" target="_blank" style="color:{INK};text-decoration:none;">{title}</a></p>')
    press_html = (kicker(T("In the news","En las noticias")) + h2(T("The launch made headlines","El lanzamiento fue noticia")) +
                  cols([(262, card(*press[0])), (262, card(*press[1]))]) +
                  cols([(262, card(*press[2])), (262, card(*press[3]))]))
    parts.append(row(press_html, pad="24px 28px 8px 28px", bg=PAPER))

    # Next steps + actions
    parts.append(row(
        p(T("New York&rsquo;s legislative session begins in a month, and POP will be in Albany and in our "
          "representatives&rsquo; offices all over the state to make sure they hear us:",
          "La sesión legislativa de Nueva York empieza en un mes, y POP va a estar en Albany y en las oficinas de "
          "quienes nos representan en todo el estado para asegurarnos de que nos escuchen:"), "margin-top:26px;") +
        f'<p style="margin:0 0 22px 0;font-family:{FD};font-size:24px;line-height:1.2;color:{CORAL};'
        f'font-weight:900;text-align:center;">&ldquo;Be like Shirley! Pay Our Providers!&rdquo;</p>'
        + T('', f'<p style="margin:-14px 0 22px 0;font-family:{F};font-size:15px;color:{SOFT};text-align:center;">'
                f'(¡Sean como Shirley! ¡Páguenles a las personas proveedoras!)</p>')
        + h2(T("Two simple things you can do now","Dos cosas sencillas que pueden hacer ahora")), pad="0 28px"))
    def action(n, text, href, btn):
        return (f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" '
                f'style="background:{CHIP};border-radius:6px;margin:0 0 12px 0;"><tr>'
                f'<td valign="top" style="padding:16px 0 16px 16px;width:44px;">'
                f'<div style="width:36px;height:36px;line-height:36px;border-radius:18px;background:{CORAL};'
                f'color:#FFFFFF;font-family:{FD};font-size:18px;font-weight:900;text-align:center;">{n}</div></td>'
                f'<td valign="middle" style="padding:16px;font-family:{F};font-size:17px;line-height:1.4;color:{INK};">'
                f'<b>{text}</b><div style="height:10px;line-height:10px;font-size:10px;">&nbsp;</div>'
                f'<a href="{href}" target="_blank" style="display:inline-block;padding:10px 16px;background:{CORAL};'
                f'color:#FFFFFF;font-family:{F};font-size:15px;font-weight:bold;text-decoration:none;'
                f'border-radius:5px;">{btn} &rarr;</a></td></tr></table>')
    parts.append(row(
        action(1, T("Ask your representatives to sign up as POP Champions","Pídanles a sus representantes que se sumen como POP Champions (representantes aliadas de POP)"), LINKS["reps"], T("Find your reps","Busquen a sus representantes")) +
        action(2, T("Pledge to work with POP to pass the Shirley Chisholm ECE Pay Equity Act!","¡Comprométanse a trabajar con POP para aprobar la Shirley Chisholm ECE Pay Equity Act!"), LINKS["pledge"], T("Take the pledge","Hagan el compromiso")),
        pad="0 28px 10px 28px"))

    # Close + sign-off
    parts.append(row(
        p(T("Together, we are going to finish what Shirley started. A bill with Shirley Chisholm&rsquo;s name on it "
          "demands that we turn out and do her proud. So spread the word (just forward this email) and whether "
          "you&rsquo;re a provider or parent or not &ndash; join us.",
          "En conjunto, vamos a terminar lo que Shirley empezó. Un proyecto de ley con el nombre de Shirley Chisholm "
          "nos exige salir con fuerza y hacer que ella se sienta orgullosa. Así que corran la voz (solo reenvíen este "
          "correo) y, sean o no personas proveedoras o familias, ¡súmense!"), "margin-top:14px;") +
        p(T("Thank you!","¡Gracias!")) +
        p(T("<b>Ben Parisi</b>, on behalf of the POP Coalition","<b>Ben Parisi</b>, en nombre de la coalición POP"), "margin-bottom:24px;"), pad="0 28px"))

    # P.S. with shirt
    ps_text = (p(T(f'<b>P.S.</b> Did you catch the awesome shirts we were wearing at the launch? '
                 f'You can get one yourself {a(LINKS["shirt"], "right here")}.',
                 f'<b>P.D.</b> ¿Vieron las camisetas tan bonitas que llevábamos en el lanzamiento? '
                 f'Pueden conseguir la suya {a(LINKS["shirt"], "aquí mismo")}.'), "margin:0 0 14px 0;") +
               f'<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>'
               f'<td bgcolor="{INK}" style="border-radius:5px;"><a href="{LINKS["shirt"]}" target="_blank" '
               f'style="display:inline-block;padding:10px 16px;font-family:{F};font-size:15px;font-weight:bold;'
               f'color:#FFFFFF;text-decoration:none;">{T("Get your shirt","Consigan su camiseta")} &rarr;</a></td></tr></table>')
    shirt = img("https://mms-images.out.customink.com/mms/images/catalog/colors/176100/views/alt/"
                "front_large_extended.png?design=xdn0-00d4-dwdc&pblegacy=1&pblegacysize=big",
                "White “Let’s finish what Shirley started · Pay Our Providers” t-shirt", 170, href=LINKS["shirt"])
    parts.append(row(
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" '
        f'style="border-top:1px solid {LINE};"><tr><td style="padding-top:20px;">'
        + cols([(170, shirt), (354, ps_text)], valign="middle") + '</td></tr></table>',
        pad="0 28px 8px 28px"))

    # Endorsers grid
    logos = json.load(open(os.path.join(HERE, "logos.json")))
    AREA, MAXW, MAXH = 2300, 80, 50
    def logo_cell(o):
        if o["src"] is None:  # Met Council: their SVG wordmark won't show in Gmail, so icon + name
            inner = (f'<img src="https://irp.cdn-website.com/faa59973/dms3rep/multi/opt/MetCouncil-mini-logo_icon-1920w.png" '
                     f'alt="" width="26" height="26" style="display:block;margin:0 auto 3px auto;width:26px;height:26px;border:0;'
                     f'filter:grayscale(1);">'
                     f'<span style="display:block;white-space:nowrap;font-family:{FD};font-size:8px;line-height:10px;color:#000000;font-weight:900;">'
                     f'MET COUNCIL<br>ON HOUSING</span>')
        else:
            w, h = o["w"], o["h"]
            s = min(math.sqrt(AREA / (w * h)), MAXW / w, MAXH / h)
            W, H = round(w * s), round(h * s)
            inner = (f'<img src="{o["src"]}" alt="{o["alt"]}" width="{W}" height="{H}" '
                     f'style="display:inline-block;width:{W}px;max-width:100%;height:auto;border:0;">')
        return (f'<a href="{o["href"]}" target="_blank" title="{o["alt"]}" style="text-decoration:none;">{inner}</a>')
    rows_html, per = [], 6
    chunks = [logos[i:i + per] for i in range(0, len(logos), per)]
    for ch in chunks:
        w = f"{100 / len(ch):.2f}%"
        tds = "".join(f'<td align="center" valign="middle" width="{w}" style="padding:10px 3px;height:56px;">{logo_cell(o)}</td>'
                      for o in ch)
        rows_html.append(f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>{tds}</tr></table>')
    parts.append(row(
        f'<div style="text-align:center;padding-top:26px;">{kicker(T("With gratitude","Con gratitud"))}'
        f'<h2 style="margin:0 0 6px 0;font-family:{FD};font-size:22px;line-height:1.25;color:{INK};font-weight:900;">'
        f'{T("Thank you to POP&rsquo;s endorsers","Gracias a las organizaciones que respaldan a POP")}</h2>'
        f'<p style="margin:0 0 14px 0;font-family:{F};font-size:15px;color:{SOFT};">'
        + T(f'{len(logos)} organizations standing with New York&rsquo;s child care providers', f'{len(logos)} organizaciones que apoyan a las personas proveedoras de cuidado infantil de Nueva York') + '</p></div>'
        + "".join(rows_html) +
        f'<div style="padding:18px 0 28px 0;text-align:center;">'
        f'<p style="margin:0 0 12px 0;font-family:{F};font-size:16px;color:{INK};">'
        + T('Is your organization ready to stand with providers?','¿Su organización está lista para apoyar a las personas proveedoras?') + '</p>'
        + button(LINKS["endorse"], T("Sign up to endorse Pay Our Providers","Respalden Pay Our Providers")) + '</div>',
        pad="0 22px", bg="#FFFFFF"))

    # Footer
    parts.append(row(
        f'<p style="margin:0;font-family:{F};font-size:13px;line-height:1.5;color:#FFE9E3;text-align:center;">'
        f'<b style="color:#FFFFFF;">Providers Organized for Power (POP)</b><br>'
        f'<a href="{LINKS["campaign"]}" style="color:#FFFFFF;">popchildcare.org/campaign</a> &middot; '
        f'<a href="mailto:info@popchildcare.org" style="color:#FFFFFF;">info@popchildcare.org</a></p>',
        pad="18px 28px", bg=INK))

    if es_link:
        parts.insert(0, f'<tr><td align="right" bgcolor="{PAPER}" style="background:{PAPER};padding:0 4px 10px 0;'
                        f'font-family:{F};font-size:14px;line-height:1.4;color:{SOFT};">'
                        f'<a href="{es_link}" target="_blank" style="color:{CORAL_D};font-weight:bold;'
                        f'text-decoration:underline;">Lee este correo en espa&ntilde;ol</a> &rarr;</td></tr>')
    return parts

PAGE = S + "/updates/launch-week/"
MQ = ('<style>@media only screen and (max-width:560px){.pop-col{max-width:100% !important;}'
      '.pop-colin{padding-right:0 !important;}.pop-grow{max-width:100% !important;}}</style>\n')

def wrap(parts, comment=True, pad="16px 8px"):
    return (
        ('<!-- POP Pay Our Providers update, Dec 2026: single HTML block for Bloomerang -->\n' + MQ if comment else '') +
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{PAPER}" '
        f'style="background:{PAPER};"><tr><td align="center" style="padding:{pad};">\n'
        '<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->\n'
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" '
        f'style="max-width:600px;margin:0 auto;background:#FFFFFF;border-collapse:collapse;">\n'
        + "\n".join(parts) +
        '\n</table>\n<!--[if mso]></td></tr></table><![endif]-->\n</td></tr></table>\n')

block = wrap(sections("en", es_link=PAGE + "?lang=es"))
open(os.path.join(HERE, "out", "email-block.html"), "w").write(block)
open(os.path.join(HERE, "out", "email-preview.html"), "w").write(
    '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    '<title>POP email preview</title></head><body style="margin:0;">' + block + '</body></html>')
print(len(block.encode()), "bytes email")

en_page = wrap(sections("en")[1:], comment=False, pad="8px 8px 32px 8px")
es_page = wrap(sections("es")[1:], comment=False, pad="8px 8px 32px 8px")
page = open(os.path.join(HERE, "page_template.html")).read()
page = page.replace("<!--EN-->", en_page).replace("<!--ES-->", es_page).replace("<!--MQ-->", MQ)
open(os.path.join(HERE, "..", "..", "updates", "launch-week", "index.html"), "w").write(page)
print(len(page.encode()), "bytes page")
