/* ---------- Tools: Key Facts, Home Care, Service Life, Owner’s Manuals and Handoff Lists, beside the report. Nothing here changes the report, and nothing is tracked. What was unchecked or picked stays for the visit (sessionStorage), and that's all ---------- */
/* ReportTools({}) runs the page on its own. In the report each tool is started by itself, with options, and README.md lists them:
   tool: which one ('key-facts'); root: its own box, a shadow root; heading: false when the report draws it; folded: true starts it as one closed row that opens in place; base: in front of lib/ and fonts/; print: what prints the pages */
window.ReportTools = function (opt) {
  opt = opt || {}; var ROOT = opt.root || document, LAY = document.body, INS = !!opt.tool; Paper.base = opt.base || '';
  if (INS) { LAY = document.createElement('div'); LAY.className = 'inl'; LAY.innerHTML = '<div class="cn" id="cn"></div><dialog id="send" class="dlg" aria-labelledby="sendh"></dialog><dialog id="pages" class="fs" aria-label="The printed pages"></dialog><dialog id="photo" class="fs" aria-label="Photo"></dialog><div id="toast" class="toast" role="status"></div>'; (ROOT.querySelector('.tb') || ROOT).appendChild(LAY); }
  var D = window.DATA, F = D.f, L = D.l, K = D.care, R = D.rep, $ = function (s, r) { return (r || ROOT).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || ROOT).querySelectorAll(s)); };
  function E(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function I(d, c) { return '<svg class="i' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function n_(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  var P = {
    send: '<path d="M12 15V4M8 7.5L12 3.5l4 4M6 11H5v9h14v-9h-1"/>',
    ch: '<path d="M8.5 4.5L16 12l-7.5 7.5"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    home: '<path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6"/>', sum: '<path d="M6 21V4M6 4h13l-3 4.5 3 4.500H6"/>', ins: '<path d="M15 4.500h2a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6.500a2 2 0 0 1 2-2h2"/><path d="M9 3h6v3.500H9zM8.8 13.600l2.3 2.3 4.2-4.6"/>', gal: '<path d="M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.500L20 17M15.5 9h.1"/>',
    lists: '<path d="M4 5.200l1.3 1.300L7.8 4M4 11.700l1.3 1.3 2.5-2.500M4 18.200l1.3 1.300L7.8 17M11.5 5.500H20M11.5 12H20M11.5 18.500H20"/>',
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
  /* what the five are called together. The only place it's written */
  var GROUP = 'Tools';
  var TOOLS = [
    { r: 'key-facts', k: 'care-facts', p: 'facts', n: 'Key Facts', i: K.ic.snapshot, s: 'The house in one place, for insurance quotes and service calls' },
    { r: 'home-care', k: 'care-upkeep', p: 'upkeep', n: 'Home Care', i: K.ic.upkeep, s: 'Small jobs by month, season and year' },
    { r: 'service-life', k: 'care-aging', p: 'aging', n: 'Service Life', i: K.ic.planning, s: 'What to plan and budget for, and when' },
    { r: 'equipment-manuals', k: 'care-equipment', p: 'equipment', n: 'Owner’s Manuals', i: K.ic.manuals, s: 'Model and serial numbers, labels and manuals' },
    { r: 'handoff-lists', k: 'lists', n: 'Handoff Lists', i: P.lists, s: 'Findings sorted by who to call' }];
  /* addresses from before the five stood side by side */
  var OLD = { 'care-facts': 'key-facts', 'care-upkeep': 'home-care', 'care-aging': 'service-life', 'care-equipment': 'equipment-manuals', 'trade-lists': 'handoff-lists', 'owners-manuals': 'equipment-manuals' };
  function tool(w, v) { return TOOLS.filter(function (t) { return t[w] === v; })[0] || null; }
  function ico(t) { return /^<svg/.test(t.i) ? t.i.replace('<svg', '<svg class="i"') : I(t.i); }
  /* where we are: t is the tool (null on the first screen, which lists the five), d the list that's open */
  var cur = null, ys = {}, moved = false; if (!INS) try { history.scrollRestoration = 'manual'; } catch (x) {}
  function place(h) { var m, t; if ((m = /^list-(.+)$/.exec(h)) && trade(m[1])) return { t: tool('k', 'lists'), d: m[1] }; if ((m = /^own-(\d+)$/.exec(h)) && own(m[1])) return { t: tool('k', 'lists'), d: h }; return { t: tool('r', OLD[h] || h), d: null }; }
  function where() { var h = location.hash.slice(1); if (OLD[h]) try { history.replaceState(history.state, '', '#' + OLD[h]); } catch (x) {} return place(h); }
  function lists() { return !!cur.t && cur.t.k === 'lists'; }
  function wide() { return !INS && matchMedia('(min-width:1000px)').matches; }
  function shown() { return !cur.t ? null : lists() ? cur.d || L[0].k : cur.t.k; }
  /* the list or sheet that something on the page belongs to */
  function of(e) { var c = e.closest('[data-l]'); return c ? c.dataset.l : INS ? null : shown(); }
  function name() { return cur.d ? $('#det h1').textContent : cur.t ? cur.t.n : GROUP; }

  /* ---------- the menu: the way back to the report, then the tools ---------- */
  function five() { return '<div class="tg"><h2>' + GROUP + '</h2>' + TOOLS.map(function (t) { return '<a class="wmb" href="#' + t.r + '" data-t="' + t.r + '">' + ico(t) + '<div>' + t.n + '<p>' + t.s + '</p></div></a>'; }).join('') + '</div>'; }
  function rows() {
    return '<a class="wmb" href="../">' + I(P.ins) + '<span>Back to the report</span></a>' + five();
  }
  var menu = $('#menu'), mb = $('#mb'), bar = $('.bar');
  if (!INS) {
  menu.innerHTML = rows();
  $('#rail').innerHTML = rows();
  }
  function openMenu(o) { if (INS) return; if (o) document.documentElement.style.setProperty('--mt', Math.round($('.bw').getBoundingClientRect().bottom) + 'px'); menu.hidden = !o; mb.setAttribute('aria-expanded', o); mb.innerHTML = o ? I(P.x) + 'Close' : I(P.menu) + 'Menu'; document.documentElement.classList.toggle('lock', o); }
  if (!INS) mb.onclick = function () { openMenu(menu.hidden); };

  /* ---------- pieces ---------- */
  /* the row above a title on phones: one step back, and the way to the report */
  var HOME_ = '<div class="bks rp"><a class="bk" href="../">' + I(P.ch) + 'Back to the report</a></div>', TOR = '<a class="tor" href="../">Back to the report</a>';
  function back(h, n) { return '<div class="bks"><a class="bk" href="#' + h + '">' + I(P.ch) + n + '</a>' + TOR + '</div>'; }
  /* the small buttons right after a name: Print for a tool, Print and Send for a handoff list. Print goes straight to the browser's print window */
  function care(k) { return /^care-/.test(k); }
  function pb(a, k, t, n) { return '<button type="button" class="pb" data-a="' + a + '" data-for="' + k + '" aria-label="' + t + ' ' + E(n) + '">' + I(P[a]) + t + '</button>'; }
  function acts(k) { var t = care(k) ? '' : /^own-/.test(k) ? 'this list' : 'the ' + trade(k).n + ' list'; return '<div class="pr">' + (care(k) ? pb('print', k, 'Print', tool('k', k).n) : pb('print', k, 'Print', t) + pb('send', k, 'Send', t)) + '</div>'; }
  function flags(x) { return (x.f ? '<span class="fl' + (x.f === 2 ? ' imm' : '') + '" title="' + (x.f === 2 ? 'Immediate Attention' : 'Attention') + '">' + FLG + '<span>' + (x.f === 2 ? 'Immediate Attention' : 'Attention') + '</span></span>' : '') + (x.s ? '<span class="fl saf" title="Safety">' + TRI + '<span>Safety</span></span>' : ''); }
  function card(n, k) {
    var x = F[n], on = isOn(k, n), p = x.p[0], id = 'b-' + k + '-' + n.replace(/\./g, '-');
    return '<li class="fc' + (on ? '' : ' off') + '" data-n="' + n + '"><div class="fh"><label class="ck"><input type="checkbox" data-n="' + n + '"' + (on ? ' checked' : '') + ' aria-label="Include ' + E(x.h) + '"><i class="bx" aria-hidden="true"></i></label><button type="button" class="rw" aria-expanded="false" aria-controls="' + id + '"><div><span class="no"><span>' + n + '</span>' + flags(x) + '</span><b>' + E(x.h) + '</b><span class="tgs"><span class="ty" style="--dot:var(--' + DOT[x.t] + ')">' + x.t + '</span>' + (x.m ? SMP : '') + '</span></div>' + (p ? '<img class="th" src="' + D.img[p[0]][2] + '" alt="" loading="lazy">' : '') + I(P.ch, 'ch') + '</button></div><div class="bd" id="' + id + '" hidden></div></li>';
  }
  function body(n) { var x = F[n]; return (x.p.length ? '<div class="ph">' + x.p.map(function (p, i) { return '<button type="button" data-ph="' + n + '|' + i + '" style="--r:' + D.img[p[0]][1] + '" aria-label="Enlarge photo: ' + E(p[1]) + '"><img src="' + D.img[p[0]][0] + '" alt="' + E(p[1]) + '"></button>'; }).join('') + '</div>' : '') + x.b.map(function (t, i) { return '<div class="pt">' + I(ST[i]) + '<h3>' + LB[i] + '</h3><p>' + E(t) + '</p></div>'; }).join(''); }

  /* ---------- Handoff Lists ---------- */
  function listRow(h, n, t, s, c) { return '<li><a class="go" href="#' + h + '" data-k="' + c + '"><span class="n">' + n + '</span><div><b>' + E(t) + '</b><small>' + E(s) + '</small></div>' + I(P.ch, 'ch') + '</a></li>'; }
  /* a new, empty list. One that was started and left empty is used again */
  function blank() { var o = S.own.filter(function (o) { return !Object.keys(o.on).length && !$('#made [data-l="own-' + o.id + '"]'); })[0]; if (!o) { o = { id: ++S.seq, name: '', on: {} }; S.own.push(o); keep(); } return 'own-' + o.id; }
  function mine() { return S.own.filter(function (o) { return Object.keys(o.on).length; }); }
  function from(o) { return GR.filter(function (g) { return g.f.some(function (n) { return o.on[n]; }); }).map(function (g) { return g.n; }).join(', '); }
  function sideLists() {
    var my = mine();
    return '<div class="own"><button type="button" class="go" data-a="new"><span class="n">' + I(P.plus) + '</span><div><b>Make your own list</b><small>For a realtor or a general contractor</small></div>' + I(P.ch, 'ch') + '</button></div>' + (my.length ? '<h2 class="lbl">Lists you made</h2><ul class="card">' + my.map(function (o) { return listRow('own-' + o.id, Object.keys(o.on).length, oname(o), from(o), 'own-' + o.id); }).join('') + '</ul>' : '') + '<h2 class="lbl">Ready to use, one for each trade</h2><ul class="card">' + L.map(function (t) { var n = has(t.k).length; return listRow('list-' + t.k, n, t.n, n === t.f.length ? t.d : n + ' of ' + t.f.length + ' included', t.k); }).join('') + '</ul>';
  }
  var KIND = [['Repair', 'To repair or evaluate'], ['Maintain', 'To maintain'], ['Monitor', 'To plan for']];
  function detList(k) {
    var t = trade(k), G = KIND.map(function (q) { return [q[1], t.f.filter(function (n) { var y = F[n].t; return (y === 'Evaluate' ? 'Repair' : y) === q[0]; })]; }).filter(function (q) { return q[1].length; });
    return (INS ? acts(k) + '<p class="who">' + E(t.who) + '</p>' : '<header class="dh">' + back('handoff-lists', 'Handoff Lists') + '<div class="hl"><h1 tabindex="-1">' + E(t.n) + '</h1>' + acts(k) + '</div><p>' + E(t.who) + '</p></header>') + '<p class="hint"><span><span class="ct"></span>. ' + (t.f.length > 1 ? 'Uncheck anything you don’t want.' : 'Tap it to read it in full.') + '</span><button type="button" class="txb" data-a="all" hidden>Check all</button></p>' + G.map(function (g) { return (G.length > 1 || g[0] !== KIND[0][1] ? '<h2 class="lbl">' + g[0] + '</h2>' : '') + '<ul class="fcs">' + g[1].map(function (n) { return card(n, k); }).join('') + '</ul>'; }).join('');
  }
  var QK = [['flag', 'Everything flagged', ALL.filter(function (n) { return F[n].f; })], ['safe', 'Safety', ALL.filter(function (n) { return F[n].s; })], ['all', 'All findings', ALL]];
  function detOwn(k) {
    var o = own(k.slice(4));
    return (INS ? acts(k) + '<p class="who">Pick any findings from any trade.</p>' : '<header class="dh">' + back('handoff-lists', 'Handoff Lists') + '<div class="hl"><h1 tabindex="-1">Make Your Own List</h1>' + acts(k) + '</div><p>Pick any findings from any trade.</p></header>') + '<div class="fld"><label for="name-' + k + '">Name this list</label><input id="name-' + k + '" class="nm" type="text" maxlength="50" autocomplete="off" placeholder="Selected Findings" value="' + E(o.name || '') + '"></div><div class="qk" role="group" aria-label="Start with"><p>Start with</p><div>' + QK.map(function (q) { return '<button type="button" data-q="' + q[0] + '" aria-pressed="false">' + q[1] + ', ' + q[2].length + '</button>'; }).join('') + '</div></div><h2 class="lbl">Or pick by trade</h2><ul class="gr">' +
      GR.map(function (g) { return '<li data-g="' + g.k + '"><div class="gh"><label class="ck"><input type="checkbox" data-g="' + g.k + '" aria-label="All ' + E(g.n) + ' findings"><i class="bx" aria-hidden="true"></i></label><button type="button" aria-expanded="false" aria-controls="g-' + k + '-' + g.k + '"><span>' + E(g.n) + '</span><small></small>' + I(P.ch, 'ch') + '</button></div><ul class="fcs" id="g-' + k + '-' + g.k + '" hidden>' + g.f.map(function (n) { return card(n, k); }).join('') + '</ul></li>'; }).join('') + '</ul><p class="hint"><span class="ct"></span><button type="button" class="txb" data-a="drop">Remove this list</button></p>' + acts(k);
  }

  /* ---------- the first screen, and the four sheets ---------- */
  function sideTools() { return '<ul class="card first">' + TOOLS.map(function (t) { return '<li><a class="go" href="#' + t.r + '">' + ico(t) + '<div><b>' + t.n + '</b><small>' + t.s + '</small></div>' + I(P.ch, 'ch') + '</a></li>'; }).join('') + '</ul>'; }
  var BODY = {
    'care-upkeep': function () { return '<p class="ld">' + E(K.lead.upkeep) + '</p><div class="sheet">' + K.upkeep.map(function (g) { return '<section><h2>' + E(g[0]) + '<small>' + E(g[1]) + '</small></h2><ul class="jobs">' + g[2].map(function (j) { return '<li>' + j[0] + '<span>' + E(j[1]) + (j[2] ? ' ' + SMP : '') + '</span></li>'; }).join('') + '</ul></section>'; }).join('') + '</div>'; },
    'care-aging': function () { return '<p class="ld">' + E(K.lead.aging) + '</p><p class="key" aria-hidden="true"><span><i class="k"></i>Age now</span><span><i></i>When it’s often replaced</span></p><div class="gs">' + K.aging.map(function (a) { var s = Paper.scale(a), right = s.b > 62; return '<section class="sec"><h2>' + a.svg + E(a.n) + '</h2><div class="ag">' + (a.sub ? '<p class="su">' + E(a.sub) + '</p>' : '') + '<div class="tl" aria-hidden="true"><i class="rl"></i><i class="lf" style="left:' + s.l + '%;width:' + (s.h - s.l) + '%"></i><i class="nw" style="left:' + s.a + '%;width:' + (s.b - s.a) + '%"></i><span class="a" style="' + (right ? 'right:' + (100 - s.b) : 'left:' + s.a) + '%">' + s.now + '</span><span class="b" style="left:0;transform:none">New</span><span class="b" style="left:' + s.l + '%">' + a.life[0] + ' years</span><span class="b" style="left:' + s.h + '%">' + a.life[1] + ' years</span></div><dl>' + a.w.map(function (w) { return '<div><dt>' + E(w[0]) + '</dt><dd>' + E(w[1].charAt(0).toUpperCase() + w[1].slice(1)) + '</dd></div>'; }).join('') + '</dl></div></section>'; }).join('') + '</div>'; },
    'care-facts': function () { return '<p class="ld">' + E(K.lead.facts) + '</p><div class="gd2">' + K.facts.map(function (g) { return '<section class="sec"><h2>' + g[1] + E(g[0]) + '</h2><dl class="fx">' + g[2].map(function (r) { return '<div><dt>' + E(r[0]) + '</dt><dd>' + E(r[1]) + '</dd></div>'; }).join('') + '</dl></section>'; }).join('') + '</div>'; },
    'care-equipment': function () { return '<p class="ld">The manuals rarely get left with a house, so here they are.</p><div class="gs">' + K.equip.map(function (q, i) { return '<section class="sec"><h2>' + E(q.n) + '</h2><div class="eq"><button type="button" class="lp" data-eq="' + i + '" aria-label="Enlarge photo: ' + E(q.p[1]) + '"><img src="' + D.img[q.p[0]][0] + '" alt="' + E(q.p[1]) + '" loading="lazy"></button><div><p class="su">' + E(q.sub) + '</p><dl class="ms"><div><dt>Model</dt><dd>' + num(q, 'model') + '</dd></div><div><dt>Serial</dt><dd>' + num(q, 'serial') + '</dd></div></dl></div></div><dl class="e4">' + q.fx.map(function (f) { return '<div><dt>' + E(f[0]) + '</dt><dd>' + E(f[1]) + '</dd></div>'; }).join('') + '</dl><div class="mu">' + link(q) + '</div><p class="en">' + E(q.link) + '. ' + E(q.note) + '</p></section>'; }).join('') + '</div><p class="nt">' + E(K.lead.note) + '</p><p class="sr" id="cps" role="status"></p>'; }
  };
  /* a number and its copy icon. The icon holds on to the last few letters, so it never lands on a line of its own */
  function num(q, w) { var v = q[w] || ''; return !/\d/.test(v) ? E(v || 'Not recorded') : E(v.slice(0, -4)) + '<span class="nw">' + E(v.slice(-4)) + '<button type="button" class="cpn" data-cp="' + E(v) + '" data-w="' + w + '" aria-label="Copy ' + w + ' number, ' + E(q.n) + '">' + I(P.copy) + '</button></span>'; }
  function link(q) { var u = q.url; return '<a href="' + E(u) + '" target="_blank" rel="noopener"><span class="bt p">Manual' + I(P.out) + '</span><span class="ua">' + E(u).replace(/([^:\/])([\/-])/g, '$1$2<wbr>') + '</span><span class="sr">, ' + (q.direct ? 'opens the maker’s manual' : 'opens the maker’s manual search') + ' in a new tab</span></a>'; }

  /* ---------- in the report. In Handoff Lists a list opens under its own row, the way a finding's card does ---------- */
  function sheet(k) { return '<div data-l="' + k + '">' + BODY[k]() + '</div>'; }
  function inRow(k, n, t, s) { return '<li data-l="' + k + '"><button type="button" class="go" aria-expanded="false"><span class="n">' + n + '</span><div><b>' + E(t) + '</b><small>' + E(s) + '</small></div>' + I(P.ch, 'ch') + '</button><div class="lb" hidden></div></li>'; }
  function inLists() { return '<p class="ld">' + cur.t.s + '.</p><ul class="own" id="new">' + inRow('new', I(P.plus), 'Make your own list', 'For a realtor or a general contractor') + '</ul><div id="made" hidden><h2 class="lbl">Lists you made</h2><ul class="card"></ul></div><h2 class="lbl">Ready to use, one for each trade</h2><ul class="card">' + L.map(function (t) { return inRow(t.k, '', t.n, t.d); }).join('') + '</ul>'; }
  /* the lists people made, each on a row. The one being made has its place in the first row until that's closed */
  function made() {
    var u = $('#made ul'), now = $('#new li'); if (!u) return; now = now.dataset.l;
    var W = mine().filter(function (o) { return 'own-' + o.id !== now; }).map(function (o) { return 'own-' + o.id; });
    $$('li[data-l]', u).forEach(function (l) { if (l.parentNode === u && W.indexOf(l.dataset.l) < 0) u.removeChild(l); });
    W.forEach(function (k) { if (!$('[data-l="' + k + '"]', u)) u.insertAdjacentHTML('beforeend', inRow(k, '', '', '')); }); $('#made').hidden = !u.children.length;
  }
  function fold(on) { var b = $('.fo'); if (b) { b.setAttribute('aria-expanded', on); $('#tbd').hidden = !on; $('.hf').classList.toggle('on', on); b = $('.hf .pr'); if (b) b.hidden = !on; } }
  function flip(li, on) {
    var b = $('.go', li), p = $('.lb', li), k = li.dataset.l, first = li.parentNode.id === 'new'; if ((b.getAttribute('aria-expanded') === 'true') === on) return;
    if (first && on) { k = li.dataset.l = blank(); }
    if (on && !p.innerHTML) p.innerHTML = /^own-/.test(k) ? detOwn(k) : detList(k);
    if (first && !on) { p.innerHTML = ''; li.dataset.l = 'new'; made(); }
    b.setAttribute('aria-expanded', on); p.hidden = !on; li.classList.toggle('on', on); counts();
  }

  /* ---------- drawing a place, and keeping its counts right ---------- */
  function draw(focus) {
    var w = where(), t = w.t, old = cur, at = function (c) { return (c.t ? c.t.r : '') + '/' + (c.d || ''); }, key = at(w), li = !!t && t.k === 'lists', lv = !t ? 'start' : !li ? 'sheet' : w.d ? 'det' : 'home';
    if (old) ys[at(old)] = scrollY;
    cur = w; openMenu(false); document.documentElement.dataset.lv = lv; $('#side').hidden = lv === 'sheet'; $('#det').hidden = !t;
    $('#band').innerHTML = (t ? back('tools', GROUP) + ico(t) : HOME_) + '<div><div class="hl"><h1 tabindex="-1">' + (t ? t.n : GROUP) + '</h1>' + (t && !li ? pb('print', t.k, 'Print', t.n) : '') + '</div>' + (li ? '<p>' + t.s + '.</p>' : t ? '' : '<p>Made from your inspection report.</p>') + '</div>';
    $('#side').innerHTML = !t ? sideTools() : li ? sideLists() : '';
    var k = shown(); if (!old || old.t !== w.t || $('#det').dataset.l !== k) { $('#det').dataset.l = k || ''; $('#det').innerHTML = !t ? '' : !li ? BODY[k]() : /^own-/.test(k) ? detOwn(k) : detList(k); }
    counts(); document.title = !t ? GROUP : name() + ' | ' + (w.d ? t.n : GROUP);
    $$('.tg .wmb').forEach(function (b) { if (t && b.dataset.t === t.r) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $('#wyf').innerHTML = '<b>' + E(name()) + '</b><span>' + E(R.address) + '</span>';
    document.documentElement.style.setProperty('--bnh', $('#band').offsetHeight + 'px');
    if (wide()) { if (old && old.t !== w.t) scrollTo(0, 0); else if (old && old.d !== w.d) { var y = $('#det').getBoundingClientRect().top + scrollY - 90; if (scrollY > y) scrollTo(0, y); } } else scrollTo(0, moved && !w.d ? ys[key] || 0 : 0);
    if (focus) { var h = w.d || li && wide() ? $('#det h1') : $('#band h1'); if (h) h.focus({ preventScroll: true }); } moved = false; strip();
  }
  function counts() {
    $$('.go[data-k]').forEach(function (g) { if (g.dataset.k === shown()) g.setAttribute('aria-current', 'true'); else g.removeAttribute('aria-current'); });
    $$('[data-l]').forEach(function (b) { if (b.dataset.l && b.dataset.l !== 'new') count(b, b.dataset.l); });
    watch();
  }
  function count(box, k) {
    var c = $('.ct', box), n, all, r = INS && $('.go', box);
    if (care(k)) return;
    if (r && box.parentNode.id !== 'new') { var o = /^own-/.test(k) && own(k.slice(4)), t = trade(k), q = has(k).length; $('.n', r).textContent = q; $('b', r).textContent = o ? oname(o) : t.n; $('small', r).textContent = o ? from(o) || 'Nothing picked' : q === t.f.length ? t.d : q + ' of ' + t.f.length + ' included'; }
    if (!c) return;
    n = has(k).length; all = /^own-/.test(k) ? null : trade(k).f.length;
    c.innerHTML = all === null ? '<b>' + n_(n, 'finding') + '</b><i> picked</i>' : n === all ? '<b>' + n_(n, 'finding') + '</b><i> on this list</i>' : '<b>' + n + ' of ' + n_(all, 'finding') + '</b><i> on this list</i>';
    $$('.pr button', box).forEach(function (b) { b.disabled = !n; });
    var ca = $('[data-a=all]', box); if (ca) ca.hidden = n === all;
    $$('.fc', box).forEach(function (l) { var on = isOn(k, l.dataset.n); l.classList.toggle('off', !on && all !== null); $('.ck input', l).checked = on; });
    $$('.gr>li', box).forEach(function (l) { var g = GR.filter(function (q) { return q.k === l.dataset.g; })[0], m = g.f.filter(function (x) { return isOn(k, x); }).length, i = $('.gh input', l); i.checked = m === g.f.length; i.indeterminate = m > 0 && m < g.f.length; $('.gh small', l).textContent = m ? m + ' of ' + g.f.length : g.f.length; });
    $$('[data-q]', box).forEach(function (b) { var q = QK.filter(function (z) { return z[0] === b.dataset.q; })[0][2]; b.setAttribute('aria-pressed', q.length === n && q.every(function (x) { return isOn(k, x); })); });
  }
  function side() { if (lists()) { $('#side').innerHTML = sideLists(); counts(); } }
  function strip() { if (!INS) bar.classList.toggle('wy', scrollY > (cur.d ? 90 : 70) && menu.hidden); }
  if (!INS) addEventListener('scroll', strip, { passive: true });
  if (!INS) addEventListener('popstate', function () { moved = true; }); if (!INS) addEventListener('hashchange', function () { draw(true); });

  /* ---------- Send, Save, Print ---------- */
  function docs(k) {
    if (/^care-/.test(k)) { var c = tool('k', k); return { d: [Paper[c.p]()], n: c.n }; }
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
  function out(k, o) {
    var t = document.title, n = fname(o.n).replace(/\.pdf$/, ''), ok = false; if (opt.print) return opt.print(Paper.svg(o.d), n);
    $('#prt').innerHTML = Paper.svg(o.d); document.documentElement.classList.add('prt'); document.title = n;
    addEventListener('beforeprint', function () { ok = true; var d = $('#pages'); if (d.open) d.close(); }, { once: true });
    try { window.print(); } catch (x) {}
    setTimeout(function () { document.title = t; if (!ok) pages(k, 'This browser didn’t open its print window, so here are the pages. Save PDF gives you the same ones as a file you can print.'); }, 1500);
  }
  /* Phones want the print window asked for inside the tap itself. So a sheet's letters and photos are fetched when its button first shows, and again when it's touched, and nothing is left to wait for at the tap */
  function print(k) {
    if (Paper.up()) { try { var o = docs(k); if (Paper.have(o.d)) return Promise.resolve(out(k, o)); } catch (x) { fail(); return Promise.resolve(); } }
    return make(k).then(function (o) { return Paper.pics(o.d).then(function () { return out(k, o); }); }).catch(fail);
  }
  function early(k) { Paper.load().then(function () { if (care(k) || has(k).length) return Paper.pics(docs(k).d); }).catch(function () {}); }
  var eye = 'IntersectionObserver' in window ? new IntersectionObserver(function (L) { L.forEach(function (x) { if (x.isIntersecting) { eye.unobserve(x.target); early(x.target.dataset.for); } }); }) : null;
  function watch(b) { if (eye) (b ? [b] : $$('.pb[data-a=print]')).forEach(function (q) { if (!q._w) { q._w = 1; eye.observe(q); } }); }
  ['pointerdown', 'focusin'].forEach(function (e) { ROOT.addEventListener(e, function (x) { var b = x.target.closest && x.target.closest('.pb[data-a=print]'); if (b) early(b.dataset.for); }); });
  /* Cmd+P or Ctrl+P prints the list or part that's open. The sheets stay in place until the next tap, since some phones print them late */
  function unprt() { document.documentElement.classList.remove('prt'); }
  if (!INS) addEventListener('pointerdown', unprt, true);
  if (!INS) addEventListener('keydown', function (x) { if ((x.metaKey || x.ctrlKey) && !x.altKey && !x.shiftKey && x.key.toLowerCase() === 'p') { var k = shown(); if (!k) return; x.preventDefault(); if (/^care-/.test(k) || has(k).length) print(k); } else unprt(); }, true);
  function lock(o) { if (INS) document.documentElement.style.overflow = o ? 'hidden' : ''; else document.documentElement.classList.toggle('lock', o); }
  function dlg(id, h) { var d = $(id); d.innerHTML = h; if (!d.open) d.showModal(); lock(true); return d; }
  $$('dialog').forEach(function (d) { d.addEventListener('close', function () { lock($$('dialog').some(function (q) { return q.open; }) || !INS && !menu.hidden); if (d.id !== 'photo') d.innerHTML = ''; }); d.addEventListener('click', function (x) { if (x.target === d && d.id === 'send' || x.target.closest('[data-x]')) d.close(); }); });
  function pages(k, say) { return make(k).then(function (o) { var d = dlg('#pages', '<p class="st">' + (say || '') + '</p><div class="vw" tabindex="0">' + Paper.svg(o.d) + '</div><div class="fb"><button type="button" data-a="save" data-for="' + k + '">' + I(P.save) + 'Save PDF</button><span class="sp"></span><button type="button" data-x="1">' + I(P.x) + 'Close</button></div>'); $('.vw', d).focus(); }).catch(fail); }
  /* Send never sends anything by itself. It makes the PDF and the words, then hands them to the phone's own share panel */
  function words(k, o) { return 'Handoff list: ' + o.n + ', ' + R.address + ', ' + R.city + '. ' + (o.c === 1 ? 'This is ' : 'These are ') + Paper.count(o.c) + ' from the home inspection on ' + R.date + ', not the full report.'; }
  function plain(k) { var p = paperOf(k), i = 0; return p.f.map(function (n) { var x = F[n]; return ++i + '. ' + x.h + (x.m ? ' (Sample)' : '') + (p.own ? '\nTrade: ' + x.w : '') + '\nWhere: ' + x.l + '\n' + LB.map(function (l, j) { return l + ': ' + x.b[j]; }).join('\n'); }).join('\n\n'); }
  function send(k) { return make(k).then(function (o) {
      var W = words(k, o), pg = o.d.reduce(function (s, d) { return s + d.pages.length; }, 0), name = fname(o.n), file = null, d = dlg('#send', '<div class="in"><h2 id="sendh" tabindex="-1">Send this list</h2><button type="button" class="x" data-x="1" aria-label="Close">' + I(P.x) + '</button><div class="att">' + I(P.save) + '<div><b>' + E(name) + '</b><small>' + n_(pg, 'page') + ', with the photos</small></div></div><p class="msg">' + E(W) + '</p><div class="b"><button type="button" class="bt p" id="shr" disabled></button><button type="button" class="bt" id="cpw">' + I(P.copy) + 'Copy as text</button></div><p class="st" role="status"></p></div>'), st = $('.st', d), sh = $('#shr', d), can = !!navigator.share;
      function say(t) { sh.innerHTML = can ? I(P.share) + 'Share' : I(P.save) + 'Save PDF'; st.textContent = t; }
      say(can ? 'Share opens your phone’s own panel, where you pick who gets it. Nothing goes out before that.' : 'Save the PDF and attach it to an email, or copy it as text. Nothing goes out from here.');
      $('#sendh').focus();
      $('#cpw', d).onclick = function () { copy(W + '\n\n' + plain(k)).then(function (y) { st.textContent = y ? 'Copied. Paste it into a text or an email.' : 'It couldn’t be copied here.'; }); };
      Paper.pdf(o.d, name).then(function (b) { try { file = new File([b], name, { type: 'application/pdf' }); } catch (x) {} sh.disabled = false; }, function () { st.textContent = 'The PDF couldn’t be made just now. Copy as text still works.'; });
      sh.onclick = function () { if (!can) return save(k, sh); var no = function (x) { if (x && x.name === 'AbortError') return; can = false; say('The share panel can’t open here. Save the PDF and attach it to an email, or copy it as text.'); }, q = { text: W, title: o.n }; if (file && navigator.canShare && navigator.canShare({ files: [file] })) q.files = [file]; try { navigator.share(q).then(function () { d.close(); }, no); } catch (x) { no(x); } };
    }).catch(fail); }
  function copy(t) { function old() { var a = document.createElement('textarea'), y = false; a.value = t; a.style.cssText = 'position:fixed;opacity:0'; ($('dialog[open]') || LAY).appendChild(a); a.select(); try { y = document.execCommand('copy'); } catch (x) {} a.remove(); return y; } return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(function () { return true; }, old) : Promise.resolve(old()); }

  /* ---------- photos ---------- */
  function photo(L2, i) { function show() { var p = L2[i], c = p[2]; dlg('#photo', '<div class="vw"><img src="' + D.img[p[0]][0] + '" alt="' + E(p[1]) + '"><p>' + E(p[1]) + (c ? '<small>“<a href="' + E(c.url) + '" target="_blank" rel="noopener">' + E(c.title) + '</a>” by ' + E(c.by) + ', <a href="' + E(c.license_url) + '" target="_blank" rel="noopener">' + E(c.license) + '</a></small>' : '') + '</p></div><div class="fb">' + (L2.length > 1 ? '<button type="button" data-st="-1" aria-label="Previous photo">' + I('<path d="M15.5 4.500L8 12l7.5 7.5"/>') + '</button>' : '') + '<button type="button" data-x="1">' + I(P.x) + 'Close</button>' + (L2.length > 1 ? '<button type="button" data-st="1" aria-label="Next photo">' + I(P.ch) + '</button>' : '') + '</div>'); } $('#photo').onclick = function (x) { var b = x.target.closest('[data-st]'); if (b) { i = (i + +b.dataset.st + L2.length) % L2.length; show(); } }; $('#photo').onkeydown = function (x) { var s = { ArrowLeft: -1, ArrowRight: 1 }[x.key]; if (s && L2.length > 1) { i = (i + s + L2.length) % L2.length; show(); } }; show(); }
  var tT; function toast(t) { var o = $('#toast'), d = $('dialog[open]'); (d || LAY).appendChild(o); o.textContent = t; o.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { o.classList.remove('on'); LAY.appendChild(o); }, 3200); }

  function mark(b, y) { var s = $('#cps'); b.innerHTML = I(y ? P.ok : P.copy); b.classList.toggle('ok', y); if (s) s.textContent = y ? (b.dataset.w === 'model' ? 'Model' : 'Serial') + ' number copied' : ''; }
  /* ---------- taps ---------- */
  ROOT.addEventListener('click', function (x) {
    var b = x.target.closest('button,a'), k, v; if (!b) return; k = of(b);
    if (b.matches('.fo')) return fold(b.getAttribute('aria-expanded') !== 'true');
    if (INS && b.matches('.go')) return flip(b.parentNode, b.getAttribute('aria-expanded') !== 'true');
    if (b.matches('.tg .wmb') && b.getAttribute('href') === location.hash) { openMenu(false); scrollTo(0, 0); return; }
    if (b.matches('.rw')) { var li = b.closest('.fc'), bd = $('.bd', li), o = bd.hidden; if (o && !bd.innerHTML) bd.innerHTML = body(li.dataset.n); bd.hidden = !o; li.classList.toggle('op', o); b.setAttribute('aria-expanded', o); return; }
    if (b.closest('.gh')) { var g = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', g); $('.fcs', b.closest('li')).hidden = !g; b.closest('li').classList.toggle('o', g); return; }
    if ((v = b.dataset.ph)) { v = v.split('|'); return photo(F[v[0]].p, +v[1]); }
    if (b.dataset.eq) return photo([K.equip[+b.dataset.eq].p], 0);
    if (b.dataset.cp) return copy(b.dataset.cp).then(function (y) { b.focus({ preventScroll: true }); if (!y) return toast('It couldn’t be copied here.'); mark(b, true); clearTimeout(b._t); b._t = setTimeout(function () { mark(b, false); }, 1500); });
    if (b.dataset.q) { var on = b.getAttribute('aria-pressed') === 'true', q = QK.filter(function (z) { return z[0] === b.dataset.q; })[0][2]; ALL.forEach(function (n) { put(k, n, !on && q.indexOf(n) > -1); }); keep(); counts(); if (wide()) side(); return; }
    v = b.dataset.a; if (!v) return; var f = b.dataset.for;
    if (v === 'new') location.hash = blank();
    else if (v === 'drop') { S.own = S.own.filter(function (o) { return 'own-' + o.id !== k; }); keep(); if (!INS) location.hash = 'handoff-lists'; else { v = b.closest('li[data-l]'); if (v.parentNode.id === 'new') flip(v, false); else made(); $('#new .go').focus({ preventScroll: true }); } }
    else if (v === 'all') { trade(k).f.forEach(function (n) { put(k, n, true); }); keep(); counts(); if (wide()) side(); }
    else if (v === 'send') send(f); else if (v === 'save') save(f, b); else if (v === 'print') print(f);
  });
  ROOT.addEventListener('change', function (x) { var t = x.target, k = of(t); if (t.dataset.n) put(k, t.dataset.n, t.checked); else if (t.dataset.g) { var g = GR.filter(function (q) { return q.k === t.dataset.g; })[0], full = g.f.every(function (n) { return isOn(k, n); }); g.f.forEach(function (n) { put(k, n, !full); }); } else return; keep(); counts(); if (wide()) side(); });
  ROOT.addEventListener('input', function (x) { if (!x.target.matches('.nm')) return; own(of(x.target).slice(4)).name = x.target.value; keep(); if (wide()) side(); if (INS) counts(); });
  ROOT.addEventListener('keydown', function (x) { if (x.key === 'Escape' && !INS && !menu.hidden && !$('dialog[open]')) { openMenu(false); mb.focus(); } });

  /* ---------- in the report: this tool alone, in its place on the long page. Nothing here moves the page ---------- */
  if (INS) {
    var T1 = tool('r', OLD[opt.tool] || opt.tool), BOX = $('#cn'); cur = { t: T1, d: null };
    BOX.innerHTML = (opt.folded ? '<div class="hf' + (lists() ? ' nb' : '') + '"><h2><button type="button" class="go fo" aria-expanded="false" aria-controls="tbd">' + ico(T1) + '<div><b>' + T1.n + '</b><small>' + T1.s + '</small></div>' + I(P.ch, 'ch') + '</button></h2>' + (lists() ? '' : acts(T1.k).replace('>', ' hidden>')) + '</div>' : opt.heading === false ? '' : '<header class="hd">' + ico(T1) + '<h2 tabindex="-1">' + T1.n + '</h2>' + (lists() ? '' : acts(T1.k)) + '</header>') + '<div id="tbd"' + (opt.folded ? ' hidden' : '') + '>' + (lists() ? inLists() : sheet(T1.k)) + '</div>';
    $$('.cn h2').forEach(function (h) { if (!h.closest('.hd,.hf')) h.setAttribute('aria-level', '3'); }); made(); counts();
    return {
      /* the part of this tool that an address names, opened if it's a list. Null when it isn't one of this tool's */
      show: function (k) { var w = place(k); if (w.t !== T1) return null; fold(true); var li = w.d && $('[data-l="' + w.d + '"]'); if (li) flip(li, true); return li || LAY; },
      print: function (k) { k = k && place(k).d || (lists() ? null : T1.k); return k && (care(k) || has(k).length) ? print(k) : Promise.resolve(); },
      /* for heading: false. A plain "Print" button to put after the report's own heading, in the report's own style. Handoff Lists has none, since each list has its own */
      button: function () { if (lists()) return null; var b = document.createElement('button'), k = T1.k; b.type = 'button'; b.className = 'tool-print'; b.dataset.for = k; b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P.print + '</svg>Print'; b.setAttribute('aria-label', 'Print ' + T1.n); b.onclick = function () { print(k); }; b.onpointerdown = b.onfocus = function () { early(k); }; watch(b); return b; }
    };
  }

  var wd = wide(); addEventListener('resize', function () { document.documentElement.style.setProperty('--bnh', $('#band').offsetHeight + 'px'); if (wide() !== wd) { wd = wide(); draw(); } });
  draw();
};
/* the pages of the four sheets and of every trade's list, for the report's Full Report. They come without the blue bar, the lines at the top and the foot, and the page numbers, so the report can put its own around them.
   base: as above. tall: how many points fit on a sheet when 522 points is the full width (699 when left out). heading: false leaves the name out, and top keeps that many points free on the first page for the report's own.
   Gives back a promise for [{k: 'key-facts', n: 'Key Facts', pages: ['<svg ...>', ...]}, ...] in the report's order, the lists last as list-<trade>, with every finding on them */
ReportTools.pages = function (o) {
  o = o || {}; if (o.base) Paper.base = o.base;
  return Paper.load().then(function () {
    var Q = [['key-facts', 'Key Facts', 'facts'], ['home-care', 'Home Care', 'upkeep'], ['service-life', 'Service Life', 'aging'], ['equipment-manuals', 'Owner’s Manuals', 'equipment']].map(function (t) { return { k: t[0], n: t[1], f: Paper[t[2]] }; })
      .concat(DATA.l.map(function (t) { return { k: 'list-' + t.k, n: t.n, f: function () { return Paper.list({ title: t.n, who: t.who, f: t.f }); } }; }));
    Q.forEach(function (q) { q.d = Paper.bare(o, q.f); });
    return Paper.pics(Q.map(function (q) { return q.d; })).then(function () { return Q.map(function (q) { return { k: q.k, n: q.n, pages: q.d.pages.map(function (p, i) { return Paper.strip(p, i ? 0 : o.top); }) }; }); });
  });
};
