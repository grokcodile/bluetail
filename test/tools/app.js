/* ---------- Home Care and Handoff Lists: the two tools beside the report. Nothing here changes the report, and nothing is tracked. What was unchecked or picked stays for the visit (sessionStorage), and that's all ---------- */
(function () {
  var D = window.DATA, F = D.f, L = D.l, K = D.care, R = D.rep, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function E(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function I(d, c) { return '<svg class="i' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function n_(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  var P = {
    send: '<path d="M12 15V4M8 7.5L12 3.5l4 4M6 11H5v9h14v-9h-1"/>', preview: '<path d="M2.8 12C5 8 8.2 6 12 6s7 2 9.2 6c-2.2 4-5.4 6-9.2 6s-7-2-9.2-6z"/><circle cx="12" cy="12" r="2.8"/>',
    ch: '<path d="M8.5 4.5L16 12l-7.5 7.5"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    home: '<path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6"/>', sum: '<path d="M6 21V4M6 4h13l-3 4.5 3 4.500H6"/>', ins: '<path d="M15 4.500h2a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6.500a2 2 0 0 1 2-2h2"/><path d="M9 3h6v3.500H9zM8.8 13.600l2.3 2.3 4.2-4.6"/>', gal: '<path d="M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.500L20 17M15.5 9h.1"/>',
    lists: '<path d="M4 5.200l1.3 1.300L7.8 4M4 11.700l1.3 1.3 2.5-2.500M4 18.200l1.3 1.300L7.8 17M11.5 5.500H20M11.5 12H20M11.5 18.500H20"/>', care: '<path d="M4 11l8-7 8 7M6 9.500V20h12V9.5"/><path d="M12 17.200c-1.9-1.3-3.2-2.4-3.2-3.9 0-1 .7-1.7 1.6-1.7.7 0 1.3.4 1.6 1 .3-.6.9-1 1.6-1 .9 0 1.6.7 1.6 1.7 0 1.5-1.3 2.6-3.2 3.900z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.500L20.5 20.5"/>', print: '<path d="M7 9V4h10v5M7 17H3V9h18v8h-4M7 14h10v6H7z"/>', share: '<path d="M12 15V4M8 7.500L12 3.500l4 4M6 11H5v9h14v-9h-1"/>', save: '<path d="M13.5 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500zM13.5 3v5.500H19M12 11.500v6M9.3 14.900l2.7 2.7 2.7-2.7"/>', ok: '<path d="M4.500 12.500l5 5L19.500 7"/>', out: '<path d="M14 4h6v6M20 4l-9.500 9.500M18 13.500V20H4V6h6.500"/>', copy: '<path d="M9 9h11v11H9zM15 9V4H4v11h5"/>', book: '<path d="M12 6.600C10 5 7 4.4 2.8 4.600v13c4.2-.2 7.2.4 9.2 2 2-1.6 5-2.2 9.2-2v-13C17 4.4 14 5 12 6.600zM12 6.600v13"/>'
  };
  /* the three drawings on the report's cards */
  var ST = ['<g transform="translate(0.64 -0.62)"><g transform="translate(11.3 12.7) rotate(-45)"><path d="M-1.5-2.700h-8.300a1.7 1.7 0 0 0-1.7 1.700v2a1.7 1.7 0 0 0 1.7 1.700h8.3"/><path d="M-1.5-2.700L2.5-4.700H5v9.400H2.500L-1.5 2.700z"/><path d="M-7 0h1.8"/><path d="M8.3 0h2.700M7.8-3.700l2.2-1.400M7.8 3.700l2.2 1.4"/></g></g>', P.book, '<g transform="translate(1.57 0.45)"><path d="M7.2 16.300L7.9 11H4.30A1.8 1.8 0 0 1 2.50 9.200V5.900A1.8 1.8 0 0 1 4.30 4.100H14.900V11H11.900L11.2 16.300M14.9 5.100l3.7.9v3.100L14.9 10M18.6 7.550h2M4.9 16.300H12.700a1.5 1.5 0 0 1 1.5 1.500v2.600H4.900z"/></g>'];
  var FLG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V3" stroke-width="2.2"/><path d="M4 3h17l-3.6 5.500L21 14H4z" stroke-width="1.9"/></svg>', TRI = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff"><path d="M12 3.2 22.2 20.600H1.800z" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 9.600v5" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.7" r="1.350" fill="#fff" stroke="none"/></svg>';
  var LB = ['What was seen', 'Why it matters', 'What to do'], SMP = '<span class="smp">Sample</span>', DOT = { Repair: 'repair', Evaluate: 'evaluate', Maintain: 'maintain', Monitor: 'monitor' };

  /* ---------- what was unchecked, and the lists people made ---------- */
  var S = { off: {}, own: [], seq: 0 };
  try { var q = JSON.parse(sessionStorage.getItem('report-tools') || 'null'); if (q && q.off && q.own) S = q; } catch (x) {}
  function keep() { try { sessionStorage.setItem('report-tools', JSON.stringify(S)); } catch (x) {} }
  var ALL = Object.keys(F), HOME = ALL.filter(function (n) { return F[n].w === 'Homeowner'; }), GR = L.map(function (t) { return { k: t.k, n: t.n, f: t.f }; }).concat([{ k: 'homeowner', n: 'Homeowner', f: HOME }]);
  function trade(k) { return L.filter(function (t) { return t.k === k; })[0]; }
  function own(id) { return S.own.filter(function (o) { return o.id === +id; })[0]; }
  function isOn(k, n) { var m = /^own-(\d+)$/.exec(k); return m ? !!own(m[1]).on[n] : !(S.off[k] && S.off[k][n]); }
  function put(k, n, v) { var m = /^own-(\d+)$/.exec(k); if (m) { var o = own(m[1]).on; if (v) o[n] = 1; else delete o[n]; } else { var f = S.off[k] || (S.off[k] = {}); if (v) delete f[n]; else f[n] = 1; } }
  function has(k) { return (/^own-/.test(k) ? ALL : trade(k).f).filter(function (n) { return isOn(k, n); }); }
  function oname(o) { return (o.name || '').trim() || 'Selected Findings'; }
  /* a list as the paper wants it */
  function paperOf(k) { var m = /^own-(\d+)$/.exec(k), t; if (m) { t = own(m[1]); var g = GR.map(function (q) { return { n: q.n, f: q.f.filter(function (n) { return t.on[n]; }) }; }).filter(function (q) { return q.f.length; }); return { title: oname(t), own: true, groups: g, f: [].concat.apply([], g.map(function (q) { return q.f; })) }; } t = trade(k); return { title: t.n, who: t.who, f: has(k) }; }

  /* ---------- the places. The address names each one ---------- */
  var TOOLS = { lists: { r: 'handoff-lists', n: 'Handoff Lists', i: P.lists, s: 'The report’s findings, sorted by who to call.' }, care: { r: 'home-care', n: 'Home Care', i: P.care, s: 'What’s good to know once you live here.' } };
  var CARE = [{ k: 'care-facts', p: 'facts', n: 'Key Facts', s: 'The house in one place, for insurance quotes and service calls', i: K.ic.snapshot }, { k: 'care-upkeep', p: 'upkeep', n: 'Upkeep', s: 'Small jobs by month, season and year', i: K.ic.upkeep }, { k: 'care-aging', p: 'aging', n: 'Service Life', s: 'What to plan and budget for, and when', i: K.ic.planning }, { k: 'care-equipment', p: 'equipment', n: 'Equipment Manuals', s: 'Model and serial numbers, labels and manuals', i: K.ic.manuals }];
  var cur = null, ys = {}, moved = false; try { history.scrollRestoration = 'manual'; } catch (x) {}
  function where() { var h = location.hash.slice(1), m; if (h === 'home-care') return { t: 'care', d: null }; if (CARE.some(function (c) { return c.k === h; })) return { t: 'care', d: h }; if ((m = /^list-(.+)$/.exec(h)) && trade(m[1])) return { t: 'lists', d: m[1] }; if ((m = /^own-(\d+)$/.exec(h)) && own(m[1])) return { t: 'lists', d: h }; return { t: h === 'handoff-lists' || h === 'trade-lists' ? 'lists' : 'care', d: null }; }
  function wide() { return matchMedia('(min-width:1000px)').matches; }
  function shown() { return cur.d || (cur.t === 'care' ? CARE[0].k : L[0].k); }

  /* ---------- the menu: the way back to the report, then the tools ---------- */
  function rows() {
    return '<a class="wmb" href="../">' + I(P.ins) + '<span>Back to the report</span></a><div class="tg"><h2>Tools</h2>' + ['care', 'lists'].map(function (k) { var t = TOOLS[k]; return '<a class="wmb" href="#' + t.r + '" data-t="' + k + '">' + I(t.i) + '<div>' + t.n + '<p>' + (k === 'lists' ? 'Findings for each trade, ready to send' : 'Key facts, upkeep, service life and manuals') + '</p></div></a>'; }).join('') + '</div>';
  }
  var menu = $('#menu'), mb = $('#mb'), bar = $('.bar');
  menu.innerHTML = rows();
  $('#rail').innerHTML = rows();
  function openMenu(o) { if (o) document.documentElement.style.setProperty('--mt', Math.round($('.bw').getBoundingClientRect().bottom) + 'px'); menu.hidden = !o; mb.setAttribute('aria-expanded', o); mb.innerHTML = o ? I(P.x) + 'Close' : I(P.menu) + 'Menu'; document.documentElement.classList.toggle('lock', o); }
  mb.onclick = function () { openMenu(menu.hidden); };

  /* ---------- pieces ---------- */
  var TOR = '<a class="tor" href="../">Back to the report</a></div>';
  /* the two action buttons: Preview, and one that opens a small menu with Print, Save PDF and Send */
  var COMBO = 'Print or Share', DOWN = '<path d="M5 8.5l7 7 7-7"/>';
  function combo(k, cls) { return '<button type="button" class="' + cls + '" data-m="' + k + '" aria-haspopup="menu" aria-expanded="false">' + COMBO + I(DOWN, 'dn') + '</button>'; }
  function act(o) { return '<div class="act" data-for="' + o.k + '"><p class="c"><span class="ct"></span></p><div class="b"><button type="button" class="bt" data-a="preview">' + I(P.preview) + 'Preview</button>' + combo(o.k, 'bt p') + '</div></div>'; }
  function flags(x) { return (x.f ? '<span class="fl' + (x.f === 2 ? ' imm' : '') + '" title="' + (x.f === 2 ? 'Immediate Attention' : 'Attention') + '">' + FLG + '<span>' + (x.f === 2 ? 'Immediate Attention' : 'Attention') + '</span></span>' : '') + (x.s ? '<span class="fl saf" title="Safety">' + TRI + '<span>Safety</span></span>' : ''); }
  function card(n, k) {
    var x = F[n], on = isOn(k, n), p = x.p[0], id = 'b-' + n.replace(/\./g, '-');
    return '<li class="fc' + (on ? '' : ' off') + '" data-n="' + n + '"><div class="fh"><label class="ck"><input type="checkbox" data-n="' + n + '"' + (on ? ' checked' : '') + ' aria-label="Include ' + E(x.h) + '"><i class="bx" aria-hidden="true"></i></label><button type="button" class="rw" aria-expanded="false" aria-controls="' + id + '"><div><span class="no"><span>' + n + '</span>' + flags(x) + '</span><b>' + E(x.h) + '</b><span class="tgs"><span class="ty" style="--dot:var(--' + DOT[x.t] + ')">' + x.t + '</span>' + (x.m ? SMP : '') + '</span></div>' + (p ? '<img class="th" src="' + D.img[p[0]][2] + '" alt="" loading="lazy">' : '') + I(P.ch, 'ch') + '</button></div><div class="bd" id="' + id + '" hidden></div></li>';
  }
  function body(n) { var x = F[n]; return (x.p.length ? '<div class="ph">' + x.p.map(function (p, i) { return '<button type="button" data-ph="' + n + '|' + i + '" style="--r:' + D.img[p[0]][1] + '" aria-label="Enlarge photo: ' + E(p[1]) + '"><img src="' + D.img[p[0]][0] + '" alt="' + E(p[1]) + '"></button>'; }).join('') + '</div>' : '') + x.b.map(function (t, i) { return '<div class="pt">' + I(ST[i]) + '<h3>' + LB[i] + '</h3><p>' + E(t) + '</p></div>'; }).join(''); }

  /* ---------- Handoff Lists ---------- */
  function listRow(h, n, t, s, c) { return '<li><a class="go" href="#' + h + '" data-k="' + c + '"><span class="n">' + n + '</span><div><b>' + E(t) + '</b><small>' + E(s) + '</small></div>' + I(P.ch, 'ch') + '</a></li>'; }
  function sideLists() {
    var mine = S.own.filter(function (o) { return Object.keys(o.on).length; });
    return '<div class="own"><button type="button" class="go" data-a="new"><span class="n">' + I(P.plus) + '</span><div><b>Make your own list</b><small>For a realtor or a general contractor</small></div>' + I(P.ch, 'ch') + '</button></div>' + (mine.length ? '<h2 class="lbl">Lists you made</h2><ul class="card">' + mine.map(function (o) { return listRow('own-' + o.id, Object.keys(o.on).length, oname(o), GR.filter(function (g) { return g.f.some(function (n) { return o.on[n]; }); }).map(function (g) { return g.n; }).join(', '), 'own-' + o.id); }).join('') + '</ul>' : '') + '<h2 class="lbl">Ready to use, one for each trade</h2><ul class="card">' + L.map(function (t) { var n = has(t.k).length; return listRow('list-' + t.k, n, t.n, n === t.f.length ? t.d : n + ' of ' + t.f.length + ' included', t.k); }).join('') + '</ul>' + 
      act({ k: 'all', send: 1 });
  }
  var KIND = [['Repair', 'To repair or evaluate'], ['Maintain', 'To maintain'], ['Monitor', 'To plan for']];
  function detList(k) {
    var t = trade(k), G = KIND.map(function (q) { return [q[1], t.f.filter(function (n) { var y = F[n].t; return (y === 'Evaluate' ? 'Repair' : y) === q[0]; })]; }).filter(function (q) { return q[1].length; });
    return '<header class="dh"><div class="bks"><a class="bk" href="#handoff-lists">' + I(P.ch) + 'Handoff Lists</a>' + TOR + '<h1 tabindex="-1">' + E(t.n) + '</h1><p>' + E(t.who) + '</p></header><p class="hint"><span>' + (t.f.length > 1 ? 'Uncheck anything you don’t want on this list.' : 'Tap the finding to read it in full.') + '</span><button type="button" class="txb" data-a="all" hidden>Check all</button></p>' + G.map(function (g) { return (G.length > 1 || g[0] !== KIND[0][1] ? '<h2 class="lbl">' + g[0] + '</h2>' : '') + '<ul class="fcs">' + g[1].map(function (n) { return card(n, k); }).join('') + '</ul>'; }).join('') + act({ k: k, send: 1 });
  }
  var QK = [['flag', 'Everything flagged', ALL.filter(function (n) { return F[n].f; })], ['safe', 'Safety', ALL.filter(function (n) { return F[n].s; })], ['all', 'All findings', ALL]];
  function detOwn(k) {
    var o = own(k.slice(4));
    return '<header class="dh"><div class="bks"><a class="bk" href="#handoff-lists">' + I(P.ch) + 'Handoff Lists</a>' + TOR + '<h1 tabindex="-1">Make Your Own List</h1><p>Pick any findings from any trade.</p></header><div class="fld"><label for="own-name">Name this list</label><input id="own-name" type="text" maxlength="50" autocomplete="off" placeholder="Selected Findings" value="' + E(o.name || '') + '"></div><div class="qk" role="group" aria-label="Start with"><p>Start with</p><div>' + QK.map(function (q) { return '<button type="button" data-q="' + q[0] + '" aria-pressed="false">' + q[1] + ', ' + q[2].length + '</button>'; }).join('') + '</div></div><h2 class="lbl">Or pick by trade</h2><ul class="gr">' +
      GR.map(function (g) { return '<li data-g="' + g.k + '"><div class="gh"><label class="ck"><input type="checkbox" data-g="' + g.k + '" aria-label="All ' + E(g.n) + ' findings"><i class="bx" aria-hidden="true"></i></label><button type="button" aria-expanded="false" aria-controls="g-' + g.k + '"><span>' + E(g.n) + '</span><small></small>' + I(P.ch, 'ch') + '</button></div><ul class="fcs" id="g-' + g.k + '" hidden>' + g.f.map(function (n) { return card(n, k); }).join('') + '</ul></li>'; }).join('') + '</ul><p class="hint"><span></span><button type="button" class="txb" data-a="drop">Remove this list</button></p>' + act({ k: k, send: 1 });
  }

  /* ---------- Home Care ---------- */
  function sideCare() { return '<h2 class="lbl">From your inspection report</h2><ul class="card">' + CARE.map(function (c) { return '<li><a class="go" href="#' + c.k + '" data-k="' + c.k + '">' + c.i.replace('<svg', '<svg class="i"') + '<div><b>' + c.n + '</b><small>' + c.s + '</small></div>' + I(P.ch, 'ch') + '</a></li>'; }).join('') + '</ul>'; }
  var BODY = {
    'care-upkeep': function () { return '<p class="ld">' + E(K.lead.upkeep) + '</p><div class="sheet">' + K.upkeep.map(function (g) { return '<section><h2>' + E(g[0]) + '<small>' + E(g[1]) + '</small></h2><ul class="jobs">' + g[2].map(function (j) { return '<li>' + j[0] + '<span>' + E(j[1]) + (j[2] ? ' ' + SMP : '') + '</span></li>'; }).join('') + '</ul></section>'; }).join('') + '</div>'; },
    'care-aging': function () { return '<p class="ld">' + E(K.lead.aging) + '</p><p class="key" aria-hidden="true"><span><i class="k"></i>Age now</span><span><i></i>When it’s often replaced</span></p>' + K.aging.map(function (a) { var s = Paper.scale(a), right = s.b > 62; return '<section class="sec"><h2>' + a.svg + E(a.n) + '</h2><div class="ag">' + (a.sub ? '<p class="su">' + E(a.sub) + '</p>' : '') + '<div class="tl" aria-hidden="true"><i class="rl"></i><i class="lf" style="left:' + s.l + '%;width:' + (s.h - s.l) + '%"></i><i class="nw" style="left:' + s.a + '%;width:' + (s.b - s.a) + '%"></i><span class="a" style="' + (right ? 'right:' + (100 - s.b) : 'left:' + s.a) + '%">' + s.now + '</span><span class="b" style="left:0;transform:none">New</span><span class="b" style="left:' + s.l + '%">' + a.life[0] + ' years</span><span class="b" style="left:' + s.h + '%">' + a.life[1] + ' years</span></div><dl>' + a.w.map(function (w) { return '<div><dt>' + E(w[0]) + '</dt><dd>' + E(w[1].charAt(0).toUpperCase() + w[1].slice(1)) + '</dd></div>'; }).join('') + '</dl></div></section>'; }).join(''); },
    'care-facts': function () { return '<p class="ld">' + E(K.lead.facts) + '</p><div class="gd2">' + K.facts.map(function (g) { return '<section class="sec"><h2>' + g[1] + E(g[0]) + '</h2><dl class="fx">' + g[2].map(function (r) { return '<div><dt>' + E(r[0]) + '</dt><dd>' + E(r[1]) + '</dd></div>'; }).join('') + '</dl></section>'; }).join('') + '</div>'; },
    'care-equipment': function () { return '<p class="ld">Every system whose model number was recorded at the inspection. A repair company usually asks for the model and serial number.</p>' + K.equip.map(function (q, i) { return '<section class="sec"><h2>' + E(q.n) + '</h2><div class="eq"><button type="button" class="lp" data-eq="' + i + '" aria-label="Enlarge photo: ' + E(q.p[1]) + '"><img src="' + D.img[q.p[0]][0] + '" alt="' + E(q.p[1]) + '"></button><div><p class="su">' + E(q.sub) + '</p><dl class="ms"><div><dt>Model</dt><dd>' + num(q, 'model') + '</dd></div><div><dt>Serial</dt><dd>' + num(q, 'serial') + '</dd></div></dl></div></div><dl class="e4">' + q.fx.map(function (f) { return '<div><dt>' + E(f[0]) + '</dt><dd>' + E(f[1]) + '</dd></div>'; }).join('') + '</dl><div class="mu">' + link(q) + '</div><p class="en">' + E(q.link) + '. ' + E(q.note) + '</p></section>'; }).join('') + '<p class="nt">' + E(K.lead.note) + '</p><p class="sr" id="cps" role="status"></p>'; }
  };
  /* a number and its copy icon. The icon holds on to the last few letters, so it never lands on a line of its own */
  function num(q, w) { var v = q[w] || ''; return !/\d/.test(v) ? E(v || 'Not recorded') : E(v.slice(0, -4)) + '<span class="nw">' + E(v.slice(-4)) + '<button type="button" class="cpn" data-cp="' + E(v) + '" data-w="' + w + '" aria-label="Copy ' + w + ' number, ' + E(q.n) + '">' + I(P.copy) + '</button></span>'; }
  function link(q) { var u = q.url; return '<a href="' + E(u) + '" target="_blank" rel="noopener"><span class="bt p">' + (q.direct ? 'Manual' : 'Find the manual') + I(P.out) + '</span><span class="ua">' + E(u).replace(/([^:\/])([\/-])/g, '$1$2<wbr>') + '</span><span class="sr">, ' + (q.direct ? 'opens the maker’s manual' : 'opens the maker’s site') + ' in a new tab</span></a>'; }
  function detCare(k) { var c = CARE.filter(function (q) { return q.k === k; })[0]; return '<header class="dh"><div class="bks"><a class="bk" href="#home-care">' + I(P.ch) + 'Home Care</a>' + TOR + '<h1 tabindex="-1">' + c.n + '</h1></header>' + BODY[k]() + act({ k: k }); }

  /* ---------- drawing a place, and keeping its counts right ---------- */
  function draw(focus) {
    var w = where(), t = TOOLS[w.t], old = cur, key = w.t + '/' + (w.d || '');
    if (old) ys[old.t + '/' + (old.d || '')] = scrollY;
    cur = w; shut(); openMenu(false); document.documentElement.dataset.lv = w.d ? 'det' : 'home';
    $('#band').innerHTML = '<a class="bk" href="../">' + I(P.ch) + 'Back to the report</a>' + I(t.i) + '<div><h1 tabindex="-1">' + t.n + '</h1><p>' + t.s + '</p></div>';
    $('#side').innerHTML = w.t === 'care' ? sideCare() : sideLists();
    var k = shown(); if (!old || old.t !== w.t || $('#det').dataset.k !== k) { $('#det').dataset.k = k; $('#det').innerHTML = w.t === 'care' ? detCare(k) : /^own-/.test(k) ? detOwn(k) : detList(k); }
    counts(); document.title = (w.d ? $('#det h1').textContent + ' | ' : '') + t.n;
    $$('.tg .wmb').forEach(function (b) { if (b.dataset.t === w.t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $('#wyf').innerHTML = '<b>' + E(w.d ? $('#det h1').textContent : t.n) + '</b><span>' + E(R.address) + '</span>';
    document.documentElement.style.setProperty('--bnh', $('#band').offsetHeight + 'px');
    if (wide()) { if (old && old.t !== w.t) scrollTo(0, 0); else if (old && old.d !== w.d) { var y = $('#det').getBoundingClientRect().top + scrollY - 90; if (scrollY > y) scrollTo(0, y); } } else scrollTo(0, moved && !w.d ? ys[key] || 0 : 0);
    if (focus) { var h = w.d || wide() ? $('#det h1') : $('#band h1'); if (h) h.focus({ preventScroll: true }); } moved = false; strip();
  }
  function counts() {
    var a = $('.side .act .ct'), n;
    if (cur.t === 'lists') { var full = L.filter(function (t) { return has(t.k).length; }); n = full.reduce(function (s, t) { return s + has(t.k).length; }, 0); a.innerHTML = '<b>All ' + n_(full.length, 'handoff list') + '</b>, ' + n_(n, 'finding'); $$('.side .act button').forEach(function (b) { b.disabled = !n; }); }
    $$('.go[data-k]').forEach(function (g) { if (g.dataset.k === shown()) g.setAttribute('aria-current', 'true'); else g.removeAttribute('aria-current'); });
    var k = shown(), c = $('.det .act .ct'), all;
    if (cur.t === 'care') { c.innerHTML = '<b>' + E($('#det h1').textContent) + '</b>'; return; }
    n = has(k).length; all = /^own-/.test(k) ? null : trade(k).f.length;
    c.innerHTML = all === null ? '<b>' + n_(n, 'finding') + '</b><i> picked</i>' : n === all ? '<b>' + n_(n, 'finding') + '</b><i> on this list</i>' : '<b>' + n + ' of ' + n_(all, 'finding') + '</b><i> on this list</i>';
    $$('.det .act button').forEach(function (b) { b.disabled = !n; });
    var ca = $('.det [data-a=all]'); if (ca) ca.hidden = n === all;
    $$('.fc').forEach(function (l) { var on = isOn(k, l.dataset.n); l.classList.toggle('off', !on && all !== null); $('.ck input', l).checked = on; });
    $$('.gr>li').forEach(function (l) { var g = GR.filter(function (q) { return q.k === l.dataset.g; })[0], m = g.f.filter(function (x) { return isOn(k, x); }).length, i = $('.gh input', l); i.checked = m === g.f.length; i.indeterminate = m > 0 && m < g.f.length; $('.gh small', l).textContent = m ? m + ' of ' + g.f.length : g.f.length; });
    $$('[data-q]').forEach(function (b) { var q = QK.filter(function (z) { return z[0] === b.dataset.q; })[0][2]; b.setAttribute('aria-pressed', q.length === n && q.every(function (x) { return isOn(k, x); })); });
  }
  function side() { if (cur.t === 'lists') { $('#side').innerHTML = sideLists(); counts(); } }
  function strip() { bar.classList.toggle('wy', scrollY > (cur.d ? 90 : 70) && menu.hidden); }
  addEventListener('scroll', strip, { passive: true });
  addEventListener('popstate', function () { moved = true; }); addEventListener('hashchange', function () { draw(true); });

  /* ---------- Send, Save, Print ---------- */
  function docs(k) {
    if (k === 'all') { var z = L.filter(function (t) { return has(t.k).length; }); return { d: z.map(function (t) { return Paper.list(paperOf(t.k)); }), n: 'Handoff lists', w: 'handoff lists', c: z.reduce(function (s, t) { return s + has(t.k).length; }, 0) }; }
    if (/^care-/.test(k)) { var c = CARE.filter(function (q) { return q.k === k; })[0]; return { d: [Paper[c.p]()], n: c.n }; }
    var o = paperOf(k); return { d: [Paper.list(o)], n: o.own ? o.title : o.title, c: o.f.length };
  }
  function fname(n) { return n.replace(/[\/\\:*?"<>|]+/g, ' ').trim() + ', ' + R.address + '.pdf'; }
  function make(k) { return Paper.load().then(function () { return docs(k); }); }
  function fail() { toast('The pages couldn’t be made just now. Please try again.'); }
  function saveBlob(b, name) {
    var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); return Promise.resolve('');
  }
  function save(k, btn) { if (btn) btn.disabled = true; return make(k).then(function (o) { return Paper.pdf(o.d, fname(o.n)).then(function (b) { return saveBlob(b, fname(o.n)); }); }).then(function (t) { if (t) toast(t); }, fail).then(function () { if (btn) btn.disabled = false; }); }
  /* the browser's print window. Where a browser doesn't open one, the pages are shown and it says so */
  function print(k) { return make(k).then(function (o) { return Paper.pics(o.d).then(function () { $('#prt').innerHTML = Paper.svg(o.d); document.documentElement.classList.add('prt'); var ok = false, f = function () { ok = true; }; addEventListener('beforeprint', f); var t = document.title; document.title = fname(o.n).replace(/\.pdf$/, ''); try { window.print(); } catch (x) {} setTimeout(function () { removeEventListener('beforeprint', f); document.title = t; if (!ok) pages(k, 'This browser didn’t open its print window, so here are the pages. Save PDF gives you the same ones as a file you can print.'); }, 350); }); }).catch(fail); }
  /* Cmd+P or Ctrl+P prints the list or part that's open. The sheets stay in place until the next tap, since some phones print them late */
  function unprt() { document.documentElement.classList.remove('prt'); }
  addEventListener('pointerdown', unprt, true);
  addEventListener('keydown', function (x) { if ((x.metaKey || x.ctrlKey) && !x.altKey && !x.shiftKey && x.key.toLowerCase() === 'p') { x.preventDefault(); var k = shown(); if (/^care-/.test(k) || has(k).length) print(k); } else unprt(); }, true);
  function lock(o) { document.documentElement.classList.toggle('lock', o); }
  function dlg(id, h) { var d = $(id); d.innerHTML = h; if (!d.open) d.showModal(); lock(true); return d; }
  $$('dialog').forEach(function (d) { d.addEventListener('close', function () { lock($$('dialog').some(function (q) { return q.open; }) || !menu.hidden); if (d.id !== 'photo') d.innerHTML = ''; }); d.addEventListener('click', function (x) { if (x.target === d && d.id === 'send' || x.target.closest('[data-x]')) d.close(); }); });
  function pages(k, say) { return make(k).then(function (o) { var d = dlg('#pages', '<p class="st">' + (say || '') + '</p><div class="vw" tabindex="0">' + Paper.svg(o.d) + '</div><div class="fb">' + combo(k, '') + '<span class="sp"></span><button type="button" data-x="1">' + I(P.x) + 'Close</button></div>'); $('.vw', d).focus(); }).catch(fail); }
  /* Send never sends anything by itself. It makes the PDF and the words, then hands them to the phone's own share panel */
  function care(k) { return /^care-/.test(k); }
  function words(k, o) { if (care(k)) return o.n + ', ' + R.address + ', ' + R.city + '. From the home inspection on ' + R.date + ', not the full report.'; return (k === 'all' ? o.n : 'Handoff list: ' + o.n) + ', ' + R.address + ', ' + R.city + '. ' + (o.c === 1 ? 'This is ' : 'These are ') + Paper.count(o.c) + ' from the home inspection on ' + R.date + ', not the full report.'; }
  var CTX = {
    upkeep: function () { return K.upkeep.map(function (g) { return g[0] + '\n' + g[2].map(function (j) { return '• ' + j[1] + (j[2] ? ' (Sample)' : ''); }).join('\n'); }).join('\n\n'); },
    aging: function () { return K.lead.aging + '\n\n' + K.aging.map(function (a) { return a.n + '\n' + a.w.map(function (w) { return w[0] + ': ' + w[1]; }).join('\n'); }).join('\n\n'); },
    facts: function () { return K.facts.map(function (g) { return g[0] + '\n' + g[2].map(function (r) { return r[0] + ': ' + r[1]; }).join('\n'); }).join('\n\n'); },
    equipment: function () { return K.equip.map(function (q) { return q.n + ', ' + q.sub + '\nModel: ' + q.model + '\nSerial: ' + q.serial + '\n' + q.fx.map(function (f) { return f[0] + ': ' + f[1]; }).join('\n') + (q.direct ? '\nManual: ' : '\nFind the manual: ') + q.url; }).join('\n\n'); }
  };
  function plain(k) { if (care(k)) return CTX[k.slice(5)](); return (k === 'all' ? L.filter(function (t) { return has(t.k).length; }).map(function (t) { return paperOf(t.k); }) : [paperOf(k)]).map(function (p) { var i = 0; return (k === 'all' ? p.title.toUpperCase() + '\n\n' : '') + p.f.map(function (n) { var x = F[n]; return ++i + '. ' + x.h + (x.m ? ' (Sample)' : '') + (p.own ? '\nTrade: ' + x.w : '') + '\nWhere: ' + x.l + '\n' + LB.map(function (l, j) { return l + ': ' + x.b[j]; }).join('\n'); }).join('\n\n'); }).join('\n\n\n'); }
  function send(k) { return make(k).then(function (o) {
      var W = words(k, o), pg = o.d.reduce(function (s, d) { return s + d.pages.length; }, 0), name = fname(o.n), file = null, d = dlg('#send', '<div class="in"><h2 id="sendh" tabindex="-1">Send ' + (k === 'all' ? 'all the lists' : care(k) ? E(o.n) : 'this list') + '</h2><button type="button" class="x" data-x="1" aria-label="Close">' + I(P.x) + '</button><div class="att">' + I(P.save) + '<div><b>' + E(name) + '</b><small>' + n_(pg, 'page') + (care(k) && k !== 'care-equipment' ? '' : ', with the photos') + '</small></div></div><p class="msg">' + E(W) + '</p><div class="b"><button type="button" class="bt p" id="shr" disabled>' + I(P.share) + 'Share</button><button type="button" class="bt" id="cpw">' + I(P.copy) + 'Copy as text</button></div><p class="st" role="status">Share opens your phone’s own panel, where you pick who gets it. Nothing goes out before that.</p></div>'), st = $('.st', d), sh = $('#shr', d);
      $('#sendh').focus();
      $('#cpw', d).onclick = function () { copy(W + '\n\n' + plain(k)).then(function (y) { st.textContent = y ? 'Copied. Paste it into a text or an email.' : 'It couldn’t be copied here.'; }); };
      Paper.pdf(o.d, name).then(function (b) { try { file = new File([b], name, { type: 'application/pdf' }); } catch (x) {} sh.disabled = false; }, function () { st.textContent = 'The PDF couldn’t be made just now. Copy as text still works.'; });
      sh.onclick = function () { var no = function (x) { if (x && x.name === 'AbortError') return; st.textContent = 'This browser has no share panel. Save the PDF and attach it, or copy it as text.'; }; if (!navigator.share) return no(); var q = { text: W, title: o.n }; if (file && navigator.canShare && navigator.canShare({ files: [file] })) q.files = [file]; try { navigator.share(q).then(function () { d.close(); }, no); } catch (x) { no(x); } };
    }).catch(fail); }
  function copy(t) { function old() { var a = document.createElement('textarea'), y = false; a.value = t; a.style.cssText = 'position:fixed;opacity:0'; ($('dialog[open]') || document.body).appendChild(a); a.select(); try { y = document.execCommand('copy'); } catch (x) {} a.remove(); return y; } return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(function () { return true; }, old) : Promise.resolve(old()); }

  /* ---------- the Print or Share menu. It stands over everything, opens to the side with more room, and stays on the screen ---------- */
  var mE = document.createElement('div'), mB = null; mE.className = 'am'; mE.hidden = true; mE.setAttribute('role', 'menu'); mE.setAttribute('aria-label', COMBO);
  function shut(back) { if (!mB) return; var b = mB; mB = null; mE.hidden = true; b.setAttribute('aria-expanded', 'false'); if (back) b.focus({ preventScroll: true }); }
  function open(b, last) {
    var k = b.dataset.m, box = b.closest('dialog') || document.body; shut(); mB = b;
    mE.innerHTML = [['print', 'Print'], ['save', 'Save PDF'], ['send', 'Send']].map(function (q) { return '<button type="button" role="menuitem" tabindex="-1" data-a="' + q[0] + '" data-for="' + k + '">' + I(P[q[0]]) + q[1] + '</button>'; }).join('');
    box.appendChild(mE); mE.hidden = false; b.setAttribute('aria-expanded', 'true');
    var r = b.getBoundingClientRect(), w = Math.max(r.width, 200), h = mE.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight, top = box === document.body ? $('.bw').getBoundingClientRect().bottom : 0, up = H - r.bottom < h + 14 && r.top - top > H - r.bottom;
    mE.style.width = w + 'px'; mE.style.left = Math.max(8, Math.min(r.right - w, W - w - 8)) + 'px'; mE.style.top = Math.max(top + 8, Math.min(up ? r.top - h - 7 : r.bottom + 7, H - h - 8)) + 'px';
    var L = $$('button', mE); L[last ? L.length - 1 : 0].focus({ preventScroll: true });
  }
  document.addEventListener('pointerdown', function (x) { if (mB && !mE.contains(x.target) && !mB.contains(x.target)) shut(); }, true);
  addEventListener('scroll', function () { shut(); }, true); addEventListener('resize', function () { shut(); });
  document.addEventListener('keydown', function (x) {
    var t = x.target.closest && x.target.closest('[data-m]'); if (!mB) { if (t && (x.key === 'ArrowDown' || x.key === 'ArrowUp')) { x.preventDefault(); open(t, x.key === 'ArrowUp'); } return; }
    if (x.key === 'Escape') { x.preventDefault(); x.stopImmediatePropagation(); return shut(true); } if (x.key === 'Tab') return shut(true);
    var L = $$('button', mE), i = L.indexOf(document.activeElement), n = { ArrowDown: (i + 1) % L.length, ArrowUp: (i + L.length - 1) % L.length, Home: 0, End: L.length - 1 }[x.key]; if (n !== undefined) { x.preventDefault(); L[n].focus(); }
  }, true);
  $$('dialog').forEach(function (d) { d.addEventListener('cancel', function (x) { if (mB) { x.preventDefault(); shut(true); } }); });

  /* ---------- photos ---------- */
  function photo(L2, i) { function show() { var p = L2[i], c = p[2]; dlg('#photo', '<div class="vw"><img src="' + D.img[p[0]][0] + '" alt="' + E(p[1]) + '"><p>' + E(p[1]) + (c ? '<small>“<a href="' + E(c.url) + '" target="_blank" rel="noopener">' + E(c.title) + '</a>” by ' + E(c.by) + ', <a href="' + E(c.license_url) + '" target="_blank" rel="noopener">' + E(c.license) + '</a></small>' : '') + '</p></div><div class="fb">' + (L2.length > 1 ? '<button type="button" data-st="-1" aria-label="Previous photo">' + I('<path d="M15.5 4.500L8 12l7.5 7.5"/>') + '</button>' : '') + '<button type="button" data-x="1">' + I(P.x) + 'Close</button>' + (L2.length > 1 ? '<button type="button" data-st="1" aria-label="Next photo">' + I(P.ch) + '</button>' : '') + '</div>'); } $('#photo').onclick = function (x) { var b = x.target.closest('[data-st]'); if (b) { i = (i + +b.dataset.st + L2.length) % L2.length; show(); } }; $('#photo').onkeydown = function (x) { var s = { ArrowLeft: -1, ArrowRight: 1 }[x.key]; if (s && L2.length > 1) { i = (i + s + L2.length) % L2.length; show(); } }; show(); }
  var tT; function toast(t) { var o = $('#toast'), d = $('dialog[open]'); (d || document.body).appendChild(o); o.textContent = t; o.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { o.classList.remove('on'); document.body.appendChild(o); }, 3200); }

  function mark(b, y) { var s = $('#cps'); b.innerHTML = I(y ? P.ok : P.copy); b.classList.toggle('ok', y); if (s) s.textContent = y ? (b.dataset.w === 'model' ? 'Model' : 'Serial') + ' number copied' : ''; }
  /* ---------- taps ---------- */
  document.addEventListener('click', function (x) {
    var b = x.target.closest('button,a'), k = shown(), v; if (!b) return;
    if (b.matches('.tg .wmb') && b.getAttribute('href') === location.hash) { openMenu(false); scrollTo(0, 0); return; }
    if (b.matches('.rw')) { var li = b.closest('.fc'), bd = $('.bd', li), o = bd.hidden; if (o && !bd.innerHTML) bd.innerHTML = body(li.dataset.n); bd.hidden = !o; li.classList.toggle('op', o); b.setAttribute('aria-expanded', o); return; }
    if (b.closest('.gh')) { var g = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', g); $('.fcs', b.closest('li')).hidden = !g; b.closest('li').classList.toggle('o', g); return; }
    if ((v = b.dataset.ph)) { v = v.split('|'); return photo(F[v[0]].p, +v[1]); }
    if (b.dataset.eq) return photo([K.equip[+b.dataset.eq].p], 0);
    if (b.dataset.cp) return copy(b.dataset.cp).then(function (y) { b.focus({ preventScroll: true }); if (!y) return toast('It couldn’t be copied here.'); mark(b, true); clearTimeout(b._t); b._t = setTimeout(function () { mark(b, false); }, 1500); });
    if (b.dataset.q) { var on = b.getAttribute('aria-pressed') === 'true', q = QK.filter(function (z) { return z[0] === b.dataset.q; })[0][2]; ALL.forEach(function (n) { put(k, n, !on && q.indexOf(n) > -1); }); keep(); counts(); if (wide()) side(); return; }
    if (b.dataset.m) return mB === b ? shut() : open(b);
    v = b.dataset.a; if (!v) return; var f = b.dataset.for || (b.closest('.act') || {}).dataset && b.closest('.act').dataset.for;
    if (mB && mE.contains(b)) { b = mB; shut(true); }
    if (v === 'new') { var e0 = S.own.filter(function (o) { return !Object.keys(o.on).length; })[0]; if (!e0) { e0 = { id: ++S.seq, name: '', on: {} }; S.own.push(e0); keep(); } location.hash = 'own-' + e0.id; }
    else if (v === 'drop') { S.own = S.own.filter(function (o) { return 'own-' + o.id !== k; }); keep(); location.hash = 'handoff-lists'; }
    else if (v === 'all') { trade(k).f.forEach(function (n) { put(k, n, true); }); keep(); counts(); if (wide()) side(); }
    else if (v === 'send') send(f); else if (v === 'save') save(f, b); else if (v === 'print') print(f); else if (v === 'preview') pages(f);
  });
  document.addEventListener('change', function (x) { var t = x.target, k = shown(); if (t.dataset.n) put(k, t.dataset.n, t.checked); else if (t.dataset.g) { var g = GR.filter(function (q) { return q.k === t.dataset.g; })[0], full = g.f.every(function (n) { return isOn(k, n); }); g.f.forEach(function (n) { put(k, n, !full); }); } else return; keep(); counts(); if (wide()) side(); });
  document.addEventListener('input', function (x) { if (x.target.id !== 'own-name') return; own(shown().slice(4)).name = x.target.value; keep(); if (wide()) side(); });
  document.addEventListener('keydown', function (x) { if (x.key === 'Escape' && !menu.hidden && !$('dialog[open]')) { openMenu(false); mb.focus(); } });
  var wd = wide(); addEventListener('resize', function () { document.documentElement.style.setProperty('--bnh', $('#band').offsetHeight + 'px'); if (wide() !== wd) { wd = wide(); draw(); } });
  draw();
})();
