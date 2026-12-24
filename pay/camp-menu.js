/* The caret next to "Campaign" in the site header: opens the campaign menu (the same links as the
   .camp-nav bar on /campaign/) from any page. Load it right after the .site-nav header:
     <script src="../pay/camp-menu.js"></script>
   The React pages have the same menu in client/src/components/layout/Navigation.tsx. When a link in
   the campaign bar changes, change LINKS here, CAMPAIGN_LINKS there, and the bar on the campaign pages. */
(function () {
  var BASE = 'https://popchildcare.org/campaign/';
  var LINKS = [
    ['Demands', 'Demandas', '#demands'],
    ['Toolkit', 'Materiales', 'toolkit/'],
    ['Endorse', 'Respaldar', 'endorse/'],
    ['Champions', 'Representantes que nos apoyan', '#champions'],
    ['Join', 'Únete', '#join']
  ];
  var nav = document.querySelector('.site-nav');
  if (!nav || nav.querySelector('.sn-camp')) return;

  var css = document.createElement('style');
  css.textContent =
    '.site-nav .sn-camp{position:relative;display:flex;align-items:center}' +
    '.site-nav .sc-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:36px;margin:0;padding:0;border:0;border-radius:6px;background:none;color:rgba(43,28,31,.7);cursor:pointer}' +
    '.site-nav .sc-btn:hover,.site-nav .sc-btn[aria-expanded=true]{color:#2B1C1F}' +
    '.site-nav .sc-btn:focus-visible{outline:2px solid #FF5757;outline-offset:2px}' +
    '.site-nav .sc-btn svg{width:16px;height:16px;transition:transform .15s}' +
    '.site-nav .sc-btn[aria-expanded=true] svg{transform:rotate(180deg)}' +
    '.site-nav .sc-panel[hidden]{display:none}' +
    '.site-nav .sn-links .sc-panel{position:absolute;left:-10px;top:100%;z-index:60;min-width:200px;margin-top:6px;padding:8px;background:#FDF8F7;border:1px solid #F1DEDA;border-radius:8px;box-shadow:0 10px 30px rgba(43,28,31,.12)}' +
    '.site-nav .sn-camp.sn-camp.sn-camp.sn-camp .sc-panel a{display:block;padding:10px 12px;border-radius:6px;font-family:Pimento,Georgia,serif;font-size:14px;line-height:20px;color:#2B1C1F;text-decoration:none}' +
    '.site-nav .sn-camp.sn-camp.sn-camp.sn-camp .sc-panel a:hover,.site-nav .sn-camp.sn-camp.sn-camp.sn-camp .sc-panel a[aria-current]{background:#F7EAE7}' +
    /* tablets: tighter gaps make up the caret's width, so the row is no wider than without it */
    '@media (max-width:1023px){.site-nav .sn-links{gap:6px}.site-nav .sn-links .sc-btn{width:24px;margin-left:-4px}}' +
    '.site-nav .sn-drop .sn-camp{flex-wrap:wrap}' +
    '.site-nav .sn-drop .sn-camp>a{flex:1}' +
    '.site-nav .sn-drop .sc-btn{width:44px;height:44px}' +
    '.site-nav .sn-drop .sc-panel{width:100%;box-sizing:border-box;margin:0 0 6px 14px;padding-left:6px;border-left:2px solid #F1DEDA}' +
    '@media (prefers-reduced-motion:reduce){.site-nav .sc-btn svg{transition:none}}';
  document.head.appendChild(css);

  var here = location.pathname.replace(/^\/pay\//, '/campaign/').replace(/index\.html$/, '').replace(/\/?$/, '/');
  var menus = [];

  function close(m) { m.panel.hidden = true; m.btn.setAttribute('aria-expanded', 'false'); }

  Array.prototype.forEach.call(nav.querySelectorAll('.sn-links, .sn-drop'), function (box, i) {
    var link = box.querySelector('a'); // Campaign is the first link in both
    if (!link || !/\/campaign\/$/.test(link.href)) return;
    var wrap = document.createElement('div'); wrap.className = 'sn-camp';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sc-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'sc-panel-' + i);
    btn.setAttribute('aria-label', 'Campaign menu');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var panel = document.createElement('div'); panel.className = 'sc-panel'; panel.id = 'sc-panel-' + i; panel.hidden = true;
    var items = LINKS.map(function (l) {
      var a = document.createElement('a');
      a.href = BASE + l[2]; a.textContent = l[0];
      if (l[2] === '#join') a.setAttribute('data-join', ''); // on /campaign/ this opens the join form
      if (l[2].charAt(0) !== '#' && here === '/campaign/' + l[2]) a.setAttribute('aria-current', 'page');
      panel.appendChild(a);
      return a;
    });
    link.parentNode.insertBefore(wrap, link);
    wrap.appendChild(link); wrap.appendChild(btn); wrap.appendChild(panel);
    var m = { wrap: wrap, btn: btn, panel: panel };
    menus.push(m);

    btn.addEventListener('click', function () {
      if (!panel.hidden) { close(m); return; }
      // Follow the header's own language (some pages switch it to Spanish)
      var es = /campaña/i.test(link.textContent);
      items.forEach(function (a, n) { a.textContent = LINKS[n][es ? 1 : 0]; });
      btn.setAttribute('aria-label', es ? 'Menú de la campaña' : 'Campaign menu');
      panel.hidden = false; btn.setAttribute('aria-expanded', 'true');
    });
    panel.addEventListener('click', function (e) {
      if (!e.target.closest('a')) return;
      close(m);
      var d = wrap.closest('details'); if (d) d.open = false;
    });
  });

  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (!m.wrap.contains(e.target)) close(m); });
  });
  document.addEventListener('focusin', function (e) {
    menus.forEach(function (m) { if (!m.wrap.contains(e.target)) close(m); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) { if (!m.panel.hidden) { close(m); m.btn.focus(); } });
  });
})();
