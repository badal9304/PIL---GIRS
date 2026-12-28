/* GIRS shared UI helpers.
   Truncation tooltip: wherever text is cut off with "…" because its box is too narrow (table cells, chips,
   labels, side menu, inputs and selects), hovering or focusing it shows the full text in a tooltip.
   Elements that already carry their own title keep it.
   Icon buttons (.cm-ib, .btn-icon): hovering or focusing shows a chip with the action name (its title or aria-label). */
/* Text size (user menu → Text size): Small / Default / Large, remembered in localStorage 'girs.ts'.
   Each page fits its 1920px design to the window with a zoom on .groot; the text size multiplies that zoom. */
(function () {
  'use strict';
  var Z = { s: 0.9, m: 1, l: 1.15 };
  function read() { try { var v = localStorage.getItem('girs.ts'); return Z[v] ? v : 'm'; } catch (e) { return 'm'; } }
  window.GirsTextSize = {
    get: read,
    k: function () { return Z[read()] || 1; },
    set: function (v) { if (!Z[v]) return; try { localStorage.setItem('girs.ts', v); } catch (e) {} try { window.dispatchEvent(new Event('resize')); } catch (e) {} }
  };
})();

(function () {
  'use strict';
  var tip = null, timer = 0, cur = null, canvas = null;

  function full(el) {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return el.value || '';
    if (el.tagName === 'SELECT') { var o = el.options[el.selectedIndex]; return o ? o.text : ''; }
    return (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function textWidth(el, text) {
    canvas = canvas || document.createElement('canvas');
    var c = canvas.getContext('2d'), cs = getComputedStyle(el);
    c.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    return c.measureText(text).width;
  }
  function cut(el) {
    if (!el || el.nodeType !== 1 || el.closest('#gs-panel') || el.closest('.sr') || el.clientWidth < 8) return false;
    var cs = getComputedStyle(el);
    if (el.tagName === 'SELECT') {
      var pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      return textWidth(el, full(el)) > el.clientWidth - pad + 1;
    }
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return el.scrollWidth > el.clientWidth + 1 && !!el.value;
    // text boxes only — never a scroll area, panel or table
    if (!el.firstChild || el.querySelector('div,p,table,ul,ol,section,article,nav,input,select,textarea,button')) return false;
    var clipX = cs.textOverflow === 'ellipsis' || (cs.overflowX === 'hidden' && cs.whiteSpace.indexOf('nowrap') === 0);
    var clipY = cs.webkitLineClamp && cs.webkitLineClamp !== 'none';
    return (clipX && el.scrollWidth > el.clientWidth + 1) || (clipY && el.scrollHeight > el.clientHeight + 1);
  }
  // the truncated element is usually the hovered one or a near ancestor (e.g. a cell around a link)
  function find(t) {
    for (var el = t, i = 0; el && el !== document.body && i < 4; el = el.parentElement, i++) {
      if (el.hasAttribute && el.hasAttribute('title') && el.getAttribute('title')) return null;
      if (cut(el)) return el;
    }
    return null;
  }
  function iconBtn(t) { var b = t && t.closest ? t.closest('.cm-ib, .btn-icon') : null; return b && !b.closest('#gs-panel') ? b : null; }
  function iconText(b) { var t = b.getAttribute('title'); if (t) { b.setAttribute('data-gtip', t); b.removeAttribute('title'); } return b.getAttribute('data-gtip') || b.getAttribute('aria-label') || ''; }
  function show(el, given) {
    var text = given || full(el);
    if (!text) return;
    // light card with a small arrow pointing at the text (review 07-Dec, option A); dark theme uses the dark surface
    if (!tip) {
      tip = document.createElement('div'); tip.id = 'girs-tip'; tip.setAttribute('role', 'tooltip');
      tip.innerHTML = '<span class="gt-tx"></span><span class="gt-ar" aria-hidden="true"></span>';
      document.body.appendChild(tip);
    }
    var dark = !!document.querySelector('.theme[data-theme=dark]'), bg = dark ? '#191A1C' : '#FFFFFF', bd = dark ? '#43474D' : '#DADDE3';
    tip.style.cssText = 'position:fixed;z-index:2000;max-width:min(420px,calc(100vw - 24px));padding:7px 11px;border-radius:8px;background:' + bg + ';color:' + (dark ? '#ECEEF1' : '#161A21') + ';' +
      'border:1px solid ' + bd + ';font:12px/17px "IBM Plex Sans",system-ui,sans-serif;box-shadow:' + (dark ? '0 10px 28px rgba(0,0,0,.6)' : '0 8px 24px rgba(22,26,33,.14)') + ';pointer-events:none;white-space:normal;overflow-wrap:anywhere;box-sizing:border-box';
    tip.firstChild.textContent = text; tip.hidden = false;
    var r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.max(12, Math.min(given ? r.left + r.width / 2 - w / 2 : r.left - 6, window.innerWidth - w - 12)), top = r.top - h - 10, below = top < 8;
    if (below) top = r.bottom + 10;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
    var ax = Math.max(10, Math.min((given ? r.left + r.width / 2 : Math.min(r.left + 18, r.left + r.width / 2)) - left - 5, w - 20));
    tip.lastChild.style.cssText = 'position:absolute;left:' + ax + 'px;' + (below ? 'top:-6px;border-left:1px solid ' + bd + ';border-top:1px solid ' + bd : 'bottom:-6px;border-right:1px solid ' + bd + ';border-bottom:1px solid ' + bd) +
      ';width:10px;height:10px;background:' + bg + ';transform:rotate(45deg);box-sizing:border-box';
    el.setAttribute('aria-describedby', 'girs-tip'); cur = el;
  }
  function hide() {
    clearTimeout(timer);
    if (tip) tip.hidden = true;
    if (cur) { cur.removeAttribute('aria-describedby'); cur = null; }
  }
  function enter(e) {
    var b = iconBtn(e.target);
    if (b) { if (b === cur) return; hide(); var tx = iconText(b); if (tx) timer = setTimeout(function () { if (document.contains(b)) show(b, tx); }, 150); return; }
    var el = find(e.target);
    if (el === cur) return;
    hide();
    if (el) timer = setTimeout(function () { if (document.contains(el) && cut(el)) show(el); }, 350);
  }
  document.addEventListener('mouseover', enter, true);
  document.addEventListener('focusin', enter, true);
  document.addEventListener('mouseout', function (e) { if (cur && (!e.relatedTarget || !cur.contains(e.relatedTarget))) hide(); else if (!cur) clearTimeout(timer); }, true);
  document.addEventListener('focusout', hide, true);
  document.addEventListener('scroll', hide, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('blur', hide);
})();

/* System health — top-bar icon next to the approvals bell, on every screen.
   Names, states and details are the ones shown in the Integration Monitor. The ROE feed follows the
   port selected in the top bar and turns green once a rate is entered in Voyage Invoicing. */
(function () {
  'use strict';
  var PAIR = { SIN: 'USD → SGD', NSA: 'USD → INR', LCH: 'USD → THB', PKG: 'USD → MYR', JED: 'USD → SAR', ZLO: 'USD → MXN' };
  window.GIRS_HEALTH = function (comp, s) {
    var pair = PAIR[s.__hub] || PAIR.SIN, roeOk = false;
    try { roeOk = !!((JSON.parse(localStorage.getItem('girs.home') || '{}') || {}).roeSet || {})[pair]; } catch (e) {}
    var Y = [
      ['LMS', 'ok', 'B/L, booking and container data · last message 11:52'],
      ['Government tax portals', 'bad', '4 e-invoices rejected in validation · 11:58'],
      ['Treasury · ROE feed', roeOk ? 'ok' : 'warn', roeOk ? pair + ' rate entered manually' : pair + ' not received today · expected by 08:00'],
      ['GFS (Oracle Fusion)', 'warn', '1 receipt posting batch retrying · 11:40'],
      ['Email delivery', 'warn', '2 invoice emails bounced · 11:15'],
      ['Banks', 'ok', 'CAMT.053 statement imported · 11:22'],
      ['ODeX', 'ok', 'Invoice request accepted · 11:48'],
      ['Qwiik', 'ok', 'No errors today'],
      ['FAM', 'ok', 'Invoice request accepted · 11:02'],
      ['PowerBI · data lake · AI agents', 'ok', 'Business events delivered · 10:44']
    ];
    var ST = { ok: 'Connected', warn: 'Delayed', bad: 'Errors' };
    var iss = Y.filter(function (y) { return y[1] !== 'ok'; }), bad = Y.some(function (y) { return y[1] === 'bad'; });
    var order = { bad: 0, warn: 1, ok: 2 };
    var open = !!s.__hl;
    return {
      open: open, aria: open ? 'true' : 'false', n: String(iss.length), hasN: iss.length > 0,
      cls: 'btn btn-icon ghl-btn' + (iss.length ? (bad ? ' bad' : ' warn') : ''),
      label: iss.length ? 'System health: ' + iss.length + ' of ' + Y.length + ' need attention' : 'System health: all systems connected',
      sum: iss.length ? iss.length + ' of ' + Y.length + ' need attention' : 'All ' + Y.length + ' connected',
      items: (function () {
        var row = function (y) { return { isHead: false, isRow: true, head: '', name: y[0], detail: y[2], dot: 'ghl-d ' + y[1], state: y[0].indexOf('Treasury') === 0 ? (y[1] === 'ok' ? 'Received' : 'Not received') : ST[y[1]], sc: 'ghl-s ' + y[1] }; };
        var head = function (t) { return { isHead: true, isRow: false, head: t, name: '', detail: '', dot: '', state: '', sc: '' }; };
        var okL = Y.filter(function (y) { return y[1] === 'ok'; });
        var out = [];
        if (iss.length) { out.push(head('Needs attention')); iss.slice().sort(function (a, b) { return order[a[1]] - order[b[1]]; }).forEach(function (y) { out.push(row(y)); }); }
        out.push(head('Running normally'));
        okL.forEach(function (y) { out.push(row(y)); });
        return out;
      })(),
      tone: 'ghl-sum ' + (bad ? 'bad' : iss.length ? 'warn' : 'ok'), upd: 'Updated 2 min ago',
      toggle: function () { comp.setState({ __hl: !s.__hl, __um: false }); },
      close: function () { comp.setState({ __hl: false }); }
    };
  };
  try { document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var b = document.querySelector('.ghl-p'); if (b) { var x = document.querySelector('.ghl-scrim'); if (x) x.click(); } } }); } catch (e) {}
})();

/* Top bar context: Country, Port and Entity pickers (searchable) and the Notifications pop-up.
   Countries are the 42 countries in the PIL invoice set; ports are each country's main UN/LOCODE ports.
   The port also drives the older 3-letter hub code (girs.hub) that Home and Voyage Invoicing read. */
(function () {
  'use strict';
  var C = [
    ['AR', 'Argentina', [['ARBUE', 'Buenos Aires']]],
    ['AU', 'Australia', [['AUSYD', 'Sydney'], ['AUMEL', 'Melbourne'], ['AUBNE', 'Brisbane'], ['AUFRE', 'Fremantle'], ['AUADL', 'Adelaide'], ['AUDRW', 'Darwin']]],
    ['BD', 'Bangladesh', [['BDCGP', 'Chattogram'], ['BDMGL', 'Mongla']]],
    ['BJ', 'Benin', [['BJCOO', 'Cotonou']]],
    ['BR', 'Brazil', [['BRSSZ', 'Santos'], ['BRPNG', 'Paranaguá'], ['BRITJ', 'Itajaí'], ['BRRIG', 'Rio Grande'], ['BRRIO', 'Rio de Janeiro'], ['BRSUA', 'Suape']]],
    ['KH', 'Cambodia', [['KHKOS', 'Sihanoukville'], ['KHPNH', 'Phnom Penh']]],
    ['CM', 'Cameroon', [['CMDLA', 'Douala'], ['CMKBI', 'Kribi']]],
    ['CL', 'Chile', [['CLSAI', 'San Antonio'], ['CLVAP', 'Valparaíso'], ['CLIQQ', 'Iquique']]],
    ['CN', 'China', [['CNSHA', 'Shanghai'], ['CNNGB', 'Ningbo'], ['CNYTN', 'Yantian'], ['CNSHK', 'Shekou'], ['CNNSA', 'Nansha'], ['CNQIN', 'Qingdao'], ['CNTXG', 'Tianjin Xingang'], ['CNXMN', 'Xiamen'], ['CNDLC', 'Dalian']]],
    ['CI', "Côte d'Ivoire", [['CIABJ', 'Abidjan'], ['CISPY', 'San Pedro']]],
    ['DJ', 'Djibouti', [['DJJIB', 'Djibouti']]],
    ['EC', 'Ecuador', [['ECGYE', 'Guayaquil']]],
    ['EG', 'Egypt', [['EGALY', 'Alexandria'], ['EGPSD', 'Port Said'], ['EGSOK', 'Sokhna']]],
    ['GH', 'Ghana', [['GHTEM', 'Tema'], ['GHTKD', 'Takoradi']]],
    ['GT', 'Guatemala', [['GTPRQ', 'Puerto Quetzal'], ['GTSTC', 'Santo Tomás de Castilla']]],
    ['HK', 'Hong Kong', [['HKHKG', 'Hong Kong']]],
    ['IN', 'India', [['INNSA', 'Nhava Sheva'], ['INMUN', 'Mundra'], ['INMAA', 'Chennai'], ['INKAT', 'Kattupalli'], ['INPAV', 'Pipavav'], ['INHZA', 'Hazira'], ['INCCU', 'Kolkata'], ['INVTZ', 'Visakhapatnam'], ['INCOK', 'Kochi'], ['INTUT', 'Tuticorin']]],
    ['ID', 'Indonesia', [['IDTPP', 'Tanjung Priok'], ['IDSUB', 'Surabaya'], ['IDSRG', 'Semarang'], ['IDBLW', 'Belawan']]],
    ['JO', 'Jordan', [['JOAQJ', 'Aqaba']]],
    ['KE', 'Kenya', [['KEMBA', 'Mombasa']]],
    ['MY', 'Malaysia', [['MYPKG', 'Port Klang'], ['MYTPP', 'Tanjung Pelepas'], ['MYPGU', 'Pasir Gudang'], ['MYPEN', 'Penang'], ['MYKCH', 'Kuching'], ['MYBKI', 'Kota Kinabalu']]],
    ['MX', 'Mexico', [['MXZLO', 'Manzanillo'], ['MXLZC', 'Lázaro Cárdenas'], ['MXVER', 'Veracruz']]],
    ['MZ', 'Mozambique', [['MZMPM', 'Maputo'], ['MZBEW', 'Beira'], ['MZMNC', 'Nacala']]],
    ['MM', 'Myanmar', [['MMRGN', 'Yangon']]],
    ['NZ', 'New Zealand', [['NZAKL', 'Auckland'], ['NZTRG', 'Tauranga'], ['NZLYT', 'Lyttelton']]],
    ['NG', 'Nigeria', [['NGAPP', 'Apapa'], ['NGTIN', 'Tin Can Island'], ['NGONN', 'Onne']]],
    ['PG', 'Papua New Guinea', [['PGPOM', 'Port Moresby'], ['PGLAE', 'Lae']]],
    ['PE', 'Peru', [['PECLL', 'Callao'], ['PEPAI', 'Paita']]],
    ['PH', 'Philippines', [['PHMNL', 'Manila'], ['PHCEB', 'Cebu'], ['PHDVO', 'Davao']]],
    ['SG', 'Singapore', [['SGSIN', 'Singapore']]],
    ['ZA', 'South Africa', [['ZADUR', 'Durban'], ['ZACPT', 'Cape Town'], ['ZAPLZ', 'Gqeberha (Port Elizabeth)'], ['ZAZBA', 'Ngqura']]],
    ['KR', 'South Korea', [['KRPUS', 'Busan'], ['KRINC', 'Incheon'], ['KRKAN', 'Gwangyang']]],
    ['LK', 'Sri Lanka', [['LKCMB', 'Colombo']]],
    ['SD', 'Sudan', [['SDPZU', 'Port Sudan']]],
    ['TW', 'Taiwan', [['TWKHH', 'Kaohsiung'], ['TWKEL', 'Keelung'], ['TWTXG', 'Taichung']]],
    ['TZ', 'Tanzania', [['TZDAR', 'Dar es Salaam'], ['TZZNZ', 'Zanzibar']]],
    ['TH', 'Thailand', [['THLCH', 'Laem Chabang'], ['THBKK', 'Bangkok'], ['THSGZ', 'Songkhla']]],
    ['TG', 'Togo', [['TGLFW', 'Lomé']]],
    ['AE', 'United Arab Emirates', [['AEJEA', 'Jebel Ali'], ['AEKHL', 'Khalifa Port'], ['AEKLF', 'Khor Fakkan']]],
    ['VN', 'Vietnam', [['VNSGN', 'Ho Chi Minh City'], ['VNCMT', 'Cai Mep'], ['VNHPH', 'Haiphong'], ['VNDAD', 'Da Nang']]],
    ['ZM', 'Zambia', [['ZMLUN', 'Lusaka'], ['ZMNLA', 'Ndola']]],
    ['ZW', 'Zimbabwe', [['ZWHRE', 'Harare'], ['ZWBUQ', 'Bulawayo']]]
  ];
  var ENT = [['PIL', ''], ['MELL', ''], ['MSC', '']];
  // older 3-letter hub codes used by Home, Voyage Invoicing and the health pop-up
  var HUB = { SGSIN: 'SIN', INNSA: 'NSA', THLCH: 'LCH', MYPKG: 'PKG', MXZLO: 'ZLO' }, HUB_PORT = { SIN: 'SGSIN', NSA: 'INNSA', LCH: 'THLCH', PKG: 'MYPKG', ZLO: 'MXZLO' };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  window.GIRS_COUNTRIES = C; // [code, name, [[UN/LOCODE, port], …]] · the 42 countries in the PIL invoice set
  var byCode = {}; C.forEach(function (c) { byCode[c[0]] = c; });
  function current(s) {
    var port = s.__port || get('girs.port') || HUB_PORT[s.__hub || get('girs.hub')] || 'SGSIN';
    var cty = s.__cty || get('girs.cty') || port.slice(0, 2);
    if (!byCode[cty]) cty = 'SG';
    var ports = byCode[cty][2];
    if (!ports.some(function (p) { return p[0] === port; })) port = ports[0][0];
    var ent = s.__ent || get('girs.ent') || 'PIL';
    if (!ENT.some(function (e) { return e[0] === ent; })) ent = 'PIL';
    return { cty: cty, port: port, ent: ent };
  }
  window.GIRS_CTX_SEL = function (s) {
    var c = current(s || {}), cc = byCode[c.cty], p = cc[2].filter(function (x) { return x[0] === c.port; })[0];
    return { cc: c.cty, country: cc[1], locode: c.port, port: p[1], ent: c.ent };
  };
  window.GIRS_CTX = function (comp, s) {
    var cur = current(s), dd = s.__dd || '', q = (s.__ddq || '').trim().toLowerCase();
    var close = function () { comp.setState({ __dd: '', __ddq: '' }); };
    var match = function (t) { return !q || t.toLowerCase().indexOf(q) >= 0; };
    var setPort = function (code) { put('girs.port', code); var h = HUB[code] || code; put('girs.hub', h); return { __port: code, __hub: h }; };
    function picker(key, name, w, label, opts, pickFn) {
      var open = dd === key, list = open ? opts.filter(function (o) { return match(o.label + ' ' + o.sub); }) : [];
      return {
        key: key, name: name, lname: name.toLowerCase(), label: label, tip: label, search: key !== 'ent', w: 'width:' + w + 'px', open: open, aria: open ? 'true' : 'false',
        btn: 'hdd-b' + (open ? ' on' : ''), q: open ? (s.__ddq || '') : '', none: open && !list.length,
        toggle: function () { comp.setState({ __dd: open ? '' : key, __ddq: '', __um: false, __hl: false, __nt: false }); if (!open) setTimeout(function () { var i = document.querySelector('.hdd-q') || document.querySelector('.hdd-o.on') || document.querySelector('.hdd-o'); if (i) i.focus(); }, 30); },
        setQ: function (e) { comp.setState({ __ddq: e.target.value }); },
        key2: function (e) { if (e.key === 'Enter' && list.length) { e.preventDefault(); list[0].pick(); } },
        close: close,
        items: list.map(function (o) { o.pick = function () { pickFn(o.v); }; o.on = o.v === (key === 'cty' ? cur.cty : key === 'port' ? cur.port : cur.ent) ? 'true' : 'false'; o.cls = 'hdd-o' + (o.on === 'true' ? ' on' : ''); return o; })
      };
    }
    var cc = byCode[cur.cty], pn = cc[2].filter(function (p) { return p[0] === cur.port; })[0];
    var dds = [
      picker('cty', 'Country', 120, cc[1], C.map(function (c) { return { v: c[0], label: c[1], sub: c[0] }; }), function (v) {
        put('girs.cty', v); comp.setState(Object.assign({ __cty: v, __dd: '', __ddq: '' }, setPort(byCode[v][2][0][0])));
      }),
      picker('port', 'Port', 164, pn[1] + ' · ' + cur.port, cc[2].map(function (p) { return { v: p[0], label: p[1], sub: p[0] }; }), function (v) {
        comp.setState(Object.assign({ __dd: '', __ddq: '' }, setPort(v)));
      }),
      picker('ent', 'Entity', 72, cur.ent, ENT.map(function (e) { return { v: e[0], label: e[0], sub: e[1] }; }), function (v) {
        put('girs.ent', v); comp.setState({ __ent: v, __dd: '', __ddq: '' });
      })
    ];
    var nt = !!s.__nt;
    return {
      dds: dds,
      nt: { open: nt, aria: nt ? 'true' : 'false', toggle: function () { comp.setState({ __nt: !nt, __dd: '', __um: false, __hl: false }); }, close: function () { comp.setState({ __nt: false }); } }
    };
  };
  try { document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; ['.hdd-scrim', '.gnt-scrim'].forEach(function (sel) { var x = document.querySelector(sel); if (x) x.click(); }); }); } catch (e) {}
})();

/* Number formats used across the sample data (review 07-Dec), taken from the LMS SAR invoice ABJ600036200:
   VVD "KSJI / 0531 / E" (vessel code / voyage / direction), B/L and booking "ABJ600036200" (load port + 9 digits),
   customer code "SG802853", containers with owner / lessor prefixes (CAIU, FFAU, GAOU …) and a valid check digit. */
(function () {
  'use strict';
  var VSL = [['KOTA SEJATI', 'KSJI'], ['KOTA LEMBAH', 'KLMB'], ['KOTA PEMIMPIN', 'KPMP'], ['KOTA MAKMUR', 'KMKR'], ['KOTA GEMILANG', 'KGML'], ['KOTA HAKIM', 'KHKM'],
    ['KOTA CAHAYA', 'KCHY'], ['KOTA PERDANA', 'KPRD'], ['KOTA RAKYAT', 'KRKY'], ['KOTA SATRIA', 'KSTR'], ['KOTA LAYANG', 'KLYG'], ['KOTA NASRAT', 'KNSR'], ['KOTA JUBAH', 'KJBH'],
    ['KOTA PEKARANG', 'KPKR'], ['KOTA CARUM', 'KCRM'], ['KOTA LUMAYAN', 'KLMY'], ['CMA CGM LEKKI', 'CLKK'], ['CMA CGM KAURI', 'CKRI'], ['NORFOLK', 'NRFK']];
  var BY = {}; VSL.forEach(function (v) { BY[v[1]] = v[0]; });
  var OWN = ['PCIU', 'PCIU', 'PCIU', 'CAIU', 'FFAU', 'GAOU', 'TGHU', 'TCNU'];
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // ISO 6346 check digit
  function check(o) { var v = function (c) { if (/\d/.test(c)) return +c; var n = c.charCodeAt(0) - 55; return n + Math.floor((n - 1) / 10); }, s = 0; for (var i = 0; i < 10; i++) s += v(o[i]) * Math.pow(2, i); return (s % 11) % 10; }
  function cntr(key, j) { var h = hash(key), own = OWN[h % OWN.length], ser = String((h % 900000) + 100000 + (j || 0) * 37).slice(-6); return own + ser + check(own + ser); }
  window.GirsFmt = {
    vessels: VSL, hash: hash, cntr: cntr,
    vesselName: function (code) { return BY[code] || ''; },
    vesselCode: function (name) { var v = VSL.filter(function (x) { return x[0] === name; })[0]; return v ? v[1] : String(name || '').replace(/[^A-Z]/g, '').slice(0, 4); },
    // B/L or booking number: load port (3 letters of the UN/LOCODE) + 9 digits
    bl: function (port, key, seq) { var p = String(port || 'SGSIN'); p = p.length === 5 ? p.slice(2) : p.slice(0, 3); return p + String(600000000 + (hash(key) % 300000000) + (seq || 0)).slice(-9); },
    vvd: function (code, voy, dir) { return code + ' / ' + String(voy).padStart(4, '0') + ' / ' + (dir || 'E'); },
    // "KSJI / 0531 / E" -> { code, voy, dir, name }
    parseVvd: function (s) { var m = String(s || '').match(/^([A-Z]{4}) \/ (\d{3,4}) \/ ([EWNSI])$/); return m ? { code: m[1], voy: m[2], dir: m[3], name: BY[m[1]] || '' } : null; }
  };
})();

/* Searchable dropdowns: any native select with more than 15 options opens a list with a search box instead of the
   browser's plain list. Type to filter, arrow keys to move, Enter to pick, Escape to close. The select stays the
   source of truth: picking sets its value and fires the usual change event. */
(function () {
  'use strict';
  var MIN = 15, pop = null, cur = null, items = [], hi = 0, q = null, list = null;
  function big(el) { return el && el.tagName === 'SELECT' && !el.disabled && !el.multiple && el.options.length > MIN; }
  function close(refocus) {
    if (!pop) return;
    pop.remove(); pop = null; document.removeEventListener('mousedown', outside, true); window.removeEventListener('resize', place);
    var c = cur; cur = null; if (refocus && c) try { c.focus(); } catch (e) {}
    if (c) c.setAttribute('aria-expanded', 'false');
  }
  function outside(e) { if (pop && !pop.contains(e.target) && e.target !== cur) close(false); }
  function place() {
    if (!pop || !cur) return;
    // The page zoom (fit to window × text size) lives on .groot; the popover sits outside it, so it gets the same zoom
    var g = cur.closest('.groot'), k = g ? (parseFloat(getComputedStyle(g).zoom) || 1) : 1;
    pop.style.zoom = k === 1 ? '' : String(k);
    var r = cur.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, h = Math.min(340 * k, H - 24), up = r.bottom + h > H && r.top > h, w = Math.max(r.width, 260 * k);
    pop.style.left = Math.max(8, Math.min(r.left, W - w - 8)) / k + 'px';
    pop.style.width = w / k + 'px';
    pop.style.top = (up ? r.top - 4 : r.bottom + 4) / k + 'px';
    pop.style.transform = up ? 'translateY(-100%)' : '';
  }
  function render() {
    var t = (q.value || '').trim().toLowerCase(), opts = Array.prototype.slice.call(cur.options);
    items = opts.filter(function (o) { return !o.disabled && (!t || o.text.toLowerCase().indexOf(t) >= 0 || String(o.value).toLowerCase().indexOf(t) >= 0); });
    if (hi >= items.length) hi = Math.max(0, items.length - 1);
    list.innerHTML = '';
    if (!items.length) { var e = document.createElement('div'); e.className = 'gss-e'; e.textContent = 'No matches'; list.appendChild(e); return; }
    items.forEach(function (o, i) {
      var b = document.createElement('div');
      b.className = 'gss-o' + (i === hi ? ' hi' : '') + (o.value === cur.value ? ' on' : '');
      b.setAttribute('role', 'option'); b.id = 'gss-o' + i; b.setAttribute('aria-selected', o.value === cur.value ? 'true' : 'false');
      b.textContent = o.text;
      b.addEventListener('mousedown', function (ev) { ev.preventDefault(); pick(o); });
      b.addEventListener('mousemove', function () { if (hi !== i) { hi = i; mark(); } });
      list.appendChild(b);
    });
    q.setAttribute('aria-activedescendant', 'gss-o' + hi);
  }
  function mark() {
    Array.prototype.forEach.call(list.children, function (c, i) { c.classList.toggle('hi', i === hi); });
    var h = list.children[hi]; if (h && h.scrollIntoView) h.scrollIntoView({ block: 'nearest' });
    q.setAttribute('aria-activedescendant', 'gss-o' + hi);
  }
  function pick(o) {
    var el = cur;
    if (o.value !== el.value) {
      el.value = o.value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
    close(true);
  }
  function open(el) {
    close(false); cur = el; el.setAttribute('aria-expanded', 'true');
    pop = document.createElement('div'); pop.className = 'gss';
    var lbl = el.getAttribute('aria-label') || (el.id && document.querySelector('label[for="' + el.id + '"]') || {}).textContent || 'option';
    pop.innerHTML = '<div class="gss-q"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg><input type="search" autocomplete="off" spellcheck="false"></div><div class="gss-l" role="listbox"></div>';
    q = pop.querySelector('input'); list = pop.querySelector('.gss-l');
    q.placeholder = 'Search ' + String(lbl).trim().split(/\s+/).map(function (w) { return /^[A-Z0-9/.&-]{2,}$/.test(w) ? w : w.toLowerCase(); }).join(' ');
    q.setAttribute('aria-label', 'Search ' + String(lbl).trim()); q.setAttribute('role', 'combobox'); q.setAttribute('aria-expanded', 'true');
    list.setAttribute('aria-label', String(lbl).trim());
    hi = Math.max(0, Array.prototype.findIndex.call(el.options, function (o) { return o.value === el.value; }));
    document.body.appendChild(pop); place(); render(); mark();
    q.addEventListener('input', function () { hi = 0; render(); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(items.length - 1, hi + 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); hi = Math.max(0, hi - 1); mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (items[hi]) pick(items[hi]); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') close(false);
    });
    document.addEventListener('mousedown', outside, true); window.addEventListener('resize', place);
    setTimeout(function () { try { q.focus(); } catch (e) {} }, 0);
  }
  document.addEventListener('mousedown', function (e) {
    var el = e.target; if (!big(el)) return;
    e.preventDefault(); if (cur === el && pop) { close(true); return; } try { el.focus(); } catch (x) {} open(el);
  }, true);
  document.addEventListener('keydown', function (e) {
    var el = e.target; if (!big(el) || pop) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); open(el); }
  }, true);
  document.addEventListener('scroll', function (e) { if (pop && !pop.contains(e.target)) place(); }, true);
})();
