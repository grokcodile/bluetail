/* ---------- the paper. One layout for what's shown on the screen, what's printed and what's saved as a PDF, so the three always match ----------
   Each document is laid out as pages of simple pieces (words, boxes, photos). svg() draws them on the screen and for the printer, pdf() puts them in a file. Sizes are in points: a letter page is 612 by 792 */
var Paper = (function () {
  var W = 612, H = 792, M = 45, CW = W - 2 * M, FOOT = 744, DT = DATA, R = DT.rep, IMG = DT.img;
  var C = { brand: '#315470', dark: '#19384F', light: '#86A5B8', sand: '#FAF9F7', line: '#DDDAD0', text: '#1D272F', soft: '#526A7C', smp: '#7A4700', white: '#FFFFFF' };
  var FN = { r: ['sans', 'normal', '400', "'Source Sans 3'"], s: ['semi', 'normal', '600', "'Source Sans 3'"], b: ['sans', 'bold', '700', "'Source Sans 3'"], f: ['serif', 'normal', '600', "'Source Serif 4'"] };
  var FILES = [['sans-400.ttf', 'sans', 'normal'], ['sans-600.ttf', 'semi', 'normal'], ['sans-700.ttf', 'sans', 'bold'], ['serif-600.ttf', 'serif', 'normal']];
  var ready = null, fonts = {}, ruler = null;
  function b64(buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i += 32768) s += String.fromCharCode.apply(null, a.subarray(i, i + 32768)); return btoa(s); }
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.arrayBuffer(); }); }
  function make() { var d = new jspdf.jsPDF({ unit: 'pt', format: 'letter', compress: true }); FILES.forEach(function (f) { d.addFileToVFS(f[0], fonts[f[0]]); d.addFont(f[0], f[1], f[2]); }); return d; }
  /* where lib/ and fonts/ are, when it isn't beside this page */
  var me_ = { base: '' };
  /* the PDF library, when the page didn't bring it */
  function lib() { return window.jspdf ? Promise.resolve() : new Promise(function (y, n) { var s = document.createElement('script'); s.src = me_.base + 'lib/jspdf.umd.min.js'; s.onload = function () { window.jspdf ? y() : n(new Error('jspdf')); }; s.onerror = n; document.head.appendChild(s); }); }
  function load() { return ready || (ready = Promise.all([lib()].concat(FILES.map(function (f) { return get(me_.base + 'fonts/' + f[0]).then(function (b) { fonts[f[0]] = b64(b); }); }))).then(function () { ruler = make(); }).catch(function (e) { ready = null; throw e; })); }
  function wid(t, f, s) { ruler.setFont(FN[f][0], FN[f][1]); ruler.setFontSize(s); return ruler.getTextWidth(t); }
  function wrap(t, f, s, w) { var L = [], l = ''; t.split(/\s+/).forEach(function (q) { while (wid(q, f, s) > w && q.length > 4) { var k = q.length; while (wid(q.slice(0, k), f, s) > w) k--; if (l) { L.push(l); l = ''; } L.push(q.slice(0, k)); q = q.slice(k); } var n = l ? l + ' ' + q : q; if (wid(n, f, s) > w && l) { L.push(l); l = q; } else l = n; }); if (l) L.push(l); return L; }

  /* set while the pages are laid out for the report's own sheets: no blue bar, no line at the top or the foot, no page numbers */
  var BARE = null;
  function bare(o, f) { var was = FOOT; BARE = o; FOOT = M + (o.tall || 699); try { return f(); } finally { BARE = null; FOOT = was; } }
  /* one page as a drawing of just what's on it, 522 points wide */
  function strip(p, top) { var b = p.reduce(function (a, o) { return Math.max(a, o.y + (o.k === 't' ? o.s * .3 : o.k === 'c' ? o.r : o.h)); }, M) + 1, s = M + (top || 0); return svg([p]).replace('viewBox="0 0 612 792"', 'viewBox="' + M + ' ' + s + ' ' + CW + ' ' + (b - s).toFixed(1) + '"'); }
  /* a document being laid out. y is where the next piece goes */
  function Doc(o) {
    var P = [], y = 0, me = { o: o };
    function put(x) { P[P.length - 1].push(x); return x; }
    function text(t, x, yy, f, s, c, al) { put({ k: 't', t: t, x: x, y: yy, f: f, s: s, c: c || C.text, al: al }); }
    function page() { P.push([]); y = M; if (BARE) { if (P.length === 1) y += BARE.top || 0; return; } if (P.length > 1) { text(o.title, M, y + 8, 's', 9.5, C.dark); text(R.address, W - M, y + 8, 'r', 9.5, C.soft, 'end'); put({ k: 'r', x: M, y: y + 15, w: CW, h: .7, c: C.line }); y += 30; } }
    me.put = put; me.text = text; me.page = page;
    me.room = function (h) { if (y + h > FOOT) page(); return y; };
    me.y = function (v) { if (v !== undefined) y = v; return y; };
    me.par = function (t, x, w, f, s, lh, c) { wrap(t, f, s, w).forEach(function (l) { me.room(lh); text(l, x, y + lh * .76, f, s, c); y += lh; }); };
    me.pages = P;
    page();
    if (BARE) { if (BARE.heading !== false) { text(o.title, M, y + 15, 'f', 21, C.dark); y += 25; } if (o.who) { wrap(o.who, 'r', 10, CW).forEach(function (l) { text(l, M, y + 7, 'r', 10, C.soft); y += 13; }); } y += o.who || BARE.heading !== false ? 6 : 0; return me; }
    put({ k: 'r', x: M, y: y, w: CW, h: 40, c: C.brand, r: 6 }); put({ k: 'i', src: me_.base + 'lib/logo.png', x: M + 13, y: y + 11.5, w: 137.5, h: 17 }); text('919-909-4826', W - M - 13, y + 17.5, 'r', 9.5, C.white, 'end'); text('www.bluetail.pro', W - M - 13, y + 30, 'r', 9.5, C.white, 'end'); y += 58;
    wrap(o.title, 'f', 21, CW).forEach(function (l) { text(l, M, y + 14, 'f', 21, C.dark); y += 25; });
    var a = R.address + ', ' + R.city; text(a, M, y + 6, 's', 11, C.dark); text('Inspected ' + R.date, M + wid(a, 's', 11) + 11, y + 6, 'r', 11, C.soft); y += 14;
    if (o.who) wrap(o.who, 'r', 10, CW).forEach(function (l) { text(l, M, y + 7, 'r', 10, C.soft); y += 13; });
    if (o.note) { var L = wrap(o.note, 's', 10.5, CW - 24); y += 7; put({ k: 'r', x: M, y: y, w: CW, h: 12 + L.length * 14, c: C.sand, st: C.line, r: 5 }); L.forEach(function (l, i) { text(l, M + 12, y + 16.5 + i * 14, 's', 10.5, C.dark); }); y += 12 + L.length * 14; }
    y += 12; return me;
  }
  /* the line at the bottom of every page, once it's known how many there are */
  function foot(d) { if (BARE) return d; d.pages.forEach(function (p, i) { function t(s, x, yy, f, al) { p.push({ k: 't', t: s, x: x, y: yy, f: f, s: 8.5, c: C.soft, al: al }); } p.push({ k: 'r', x: M, y: FOOT + 7, w: CW, h: .7, c: C.line }); t(d.o.foot, M, FOOT + 19, 's'); t(R.notice, M, FOOT + 30, 'r'); t('Page ' + (i + 1) + ' of ' + d.pages.length, W - M, FOOT + 19, 'r', 'end'); }); return d; }
  function sample(d, x, y) { var w = wid('Sample', 's', 8.5) + 9; d.put({ k: 'r', x: x, y: y, w: w, h: 12.5, st: '#9A5B00', r: 2.5, da: 1 }); d.text('Sample', x + 4.5, y + 9, 's', 8.5, C.smp); }

  /* a finding: its number on the list, name and place, then the photos beside the report's three parts. It's kept together on a page */
  var LB = ['What was seen', 'Why it matters', 'What to do'], TYPE = ['', 'Attention', 'Immediate Attention'];
  function item(d, n, i, own, hd) {
    var x = DT.f[n], P = x.p, ph = 116, rs = 0, tx = M + 27, TW, L, h, th, y, top, CR = credit(P);
    P.forEach(function (p) { rs += IMG[p[0]][1]; }); if (P.length) { ph = Math.min(116, (190 - 6 * (P.length - 1)) / rs); if (P.length === 1 && rs > 1) ph = Math.min(116, 176 / rs); }
    var pw = P.length ? rs * ph + 6 * (P.length - 1) : 0; TW = CW - 27 - (pw ? pw + 14 : 0); L = x.b.map(function (t) { return wrap(t, 'r', 10.5, TW); });
    var TL = wrap(x.h, 'b', 13, CW - 27 - (x.m ? 50 : 0)); th = TL.length * 16; h = th + 17 + L.reduce(function (a, l) { return a + 13 + l.length * 13.6 + 4; }, 0); h = Math.max(h, th + 17 + (pw ? ph + 4 : 0)) + 14 + CR.length * 10;
    y = d.room(h + (hd ? 24 : 0)); if (hd) { d.text(hd, M, y + 11, 'f', 14.5, C.brand); y += 24; } top = y; d.put({ k: 'c', x: M + 9.5, y: y + 8, r: 9.5, c: C.brand }); d.text(String(i), M + 9.5, y + 11.7, 'b', 10.5, C.white, 'middle');
    TL.forEach(function (l, j) { d.text(l, tx, y + 12 + j * 16, 'b', 13, C.dark); }); if (x.m) sample(d, tx + wid(TL[TL.length - 1], 'b', 13) + 7, y + (TL.length - 1) * 16 + 2); y += th;
    d.text([x.a, x.l].concat(own ? [x.t, TYPE[x.f], x.s ? 'Safety' : ''] : []).filter(Boolean).join('  ·  '), tx, y + 9, 'r', 10, C.soft); y += 17;
    var px = tx; P.forEach(function (p) { var w = IMG[p[0]][1] * ph; d.put({ k: 'i', src: IMG[p[0]][0], x: px, y: y + 1, w: w, h: ph, r: 3 }); px += w + 6; }); var bx = pw ? tx + pw + 14 : tx;
    L.forEach(function (l, j) { d.text(LB[j], bx, y + 9, 's', 9.5, C.brand); y += 13; l.forEach(function (q) { d.text(q, bx, y + 9.5, 'r', 10.5); y += 13.6; }); y += 4; });
    CR.forEach(function (l, j) { d.text(l, tx, top + h - 14 - (CR.length - 1 - j) * 10, 'r', 8, C.soft); });
    d.put({ k: 'r', x: M, y: top + h - 7, w: CW, h: .7, c: C.line }); d.y(top + h + 4);
  }
  /* who took a stand-in photo, at the foot of the finding it's in */
  function credit(P) { return P.reduce(function (a, p) { var c = p[2]; return c ? a.concat(wrap(p[1] + ': "' + c.title + '" by ' + c.by + ', ' + c.license + '.', 'r', 8, CW - 27)) : a; }, []); }
  function count(n) { return n === 1 ? 'one selected finding' : n + ' selected findings'; }
  /* L: {title, who, f: numbers, own}. A list somebody made is grouped by trade */
  function list(L) {
    var n = L.f.length, d = Doc({ title: L.title, who: L.who, note: (n === 1 ? 'This is ' : 'These are ') + count(n) + ' from the home inspection report, not the full report.', foot: 'Selected findings from the inspection of ' + R.address + ' on ' + R.date + '. Not the full report.' }), i = 0;
    if (!L.own) L.f.forEach(function (q) { item(d, q, ++i); });
    else L.groups.forEach(function (g) { g.f.forEach(function (q, j) { item(d, q, ++i, true, j ? '' : g.n); }); d.y(d.y() + 5); });
    return foot(d);
  }

  var HF = 'From the home inspection of ' + R.address + ' on ' + R.date + '.', K = DT.care;
  function head(d, t, r) { d.room(46); var y = d.y() + 3; d.text(t, M, y + 11, 'f', 14, C.brand); if (r) d.text(r, W - M, y + 11, 'r', 10, C.soft, 'end'); d.put({ k: 'r', x: M, y: y + 17, w: CW, h: 1, c: C.light }); d.y(y + 23); }
  function upkeep() { var d = Doc({ title: 'Home Care', foot: HF }); d.par(K.lead.upkeep, M, CW, 'r', 10.5, 14); d.y(d.y() + 4); K.upkeep.forEach(function (g) { head(d, g[0], g[1]); g[2].forEach(function (j) { var L = wrap(j[1], 'r', 10, CW - 16 - (j[2] ? 44 : 0)), y = d.room(L.length * 12.5 + 2.6); d.put({ k: 'c', x: M + 4, y: y + 6.5, r: 1.7, c: C.brand }); L.forEach(function (l, i) { d.text(l, M + 14, y + 9.5 + i * 12.5, 'r', 10); }); if (j[2]) sample(d, M + 14 + wid(L[L.length - 1], 'r', 10) + 6, y + (L.length - 1) * 12.5); d.y(y + L.length * 12.5 + 2.6); }); d.y(d.y() + 1.5); }); return foot(d); }
  function aging() { var d = Doc({ title: 'Service Life', foot: HF }); d.par(K.lead.aging, M, CW, 'r', 10.5, 14); d.y(d.y() + 8); K.aging.forEach(function (a) { var y = d.room(116); d.text(a.n, M, y + 12, 'f', 14.5, C.brand); if (a.sub) d.text(a.sub, M + wid(a.n, 'f', 14.5) + 9, y + 12, 'r', 10.5, C.soft); y += 26;
      var S = scale(a), u = CW / 100; d.text(S.now, Math.max(M, Math.min(M + S.a * u, W - M - wid(S.now, 's', 9.5))), y + 6, 's', 9.5, C.dark); d.put({ k: 'r', x: M, y: y + 14, w: CW, h: 8, c: C.line, r: 4 }); d.put({ k: 'r', x: M + S.l * u, y: y + 14, w: (S.h - S.l) * u, h: 8, c: C.light }); d.put({ k: 'r', x: M + S.a * u, y: y + 10.5, w: Math.max(4, (S.b - S.a) * u), h: 15, c: C.dark, r: 2 }); d.text('New', M, y + 35, 'r', 9, C.soft); d.text(a.life[0] + ' years', M + S.l * u, y + 35, 'r', 9, C.soft, 'middle'); d.text(a.life[1] + ' years', M + S.h * u, y + 35, 'r', 9, C.soft, 'middle'); y += 44;
      d.y(y); a.w.forEach(function (w) { var L = wrap(cap(w[1]), w[0] === 'May need replacing' ? 's' : 'r', 10.5, CW - 118), yy = d.y(); d.text(w[0], M, yy + 10, 'r', 10, C.soft); L.forEach(function (l, i) { d.text(l, M + 118, yy + 10 + i * 13.6, w[0] === 'May need replacing' ? 's' : 'r', 10.5); }); d.y(yy + L.length * 13.6 + 3); }); d.y(d.y() + 11); }); return foot(d); }
  function facts() { var d = Doc({ title: 'Key Facts', foot: HF }), cw = (CW - 26) / 2, x = M, top; d.par(K.lead.facts, M, CW, 'r', 10.5, 14); d.y(d.y() + 6); top = d.y(); var y = top, first = 1, end = FOOT, HT = K.facts.map(function (g) { return 38 + g[2].reduce(function (a, r) { return a + wrap(r[1], 's', 10, cw - 114).length * 12.6 + 5; }, 0); }); K.facts.forEach(function (g, gi) { var R2 = g[2].map(function (r) { return wrap(r[1], 's', 10, cw - 114); }), h = 26 + R2.reduce(function (a, l) { return a + l.length * 12.6 + 5; }, 0) + 10; if (y + h > (first ? end : FOOT)) { if (first) { first = 0; x = M + cw + 26; y = top; } else { d.page(); first = 1; x = M; top = y = d.y(); var rest = HT.slice(gi).reduce(function (a, v) { return a + v; }, 0); end = Math.min(FOOT, top + rest / 2 + 60); } }
      d.text(g[0], x, y + 12, 'f', 13.5, C.brand); d.put({ k: 'r', x: x, y: y + 18, w: cw, h: 1, c: C.light }); y += 24; g[2].forEach(function (r, i) { d.text(r[0], x, y + 9.5, 'r', 10, C.soft); R2[i].forEach(function (l, j) { d.text(l, x + 114, y + 9.5 + j * 12.6, 's', 10); }); y += R2[i].length * 12.6 + 5; }); y += 12; }); return foot(d); }
  function equip() { var d = Doc({ title: 'Owner’s Manuals', foot: HF }); K.equip.forEach(function (q) { var y = d.room(170), r = IMG[q.p[0]][1], h = Math.min(132, 150 / r), w = r * h, x = M + 164; d.text(q.n, M, y + 12, 'f', 15, C.brand); d.text(q.sub, M + wid(q.n, 'f', 15) + 9, y + 12, 'r', 10.5, C.soft); y += 22; d.put({ k: 'i', src: IMG[q.p[0]][0], x: M, y: y, w: w, h: h, r: 3 });
      var yy = y; [['Model', q.model], ['Serial', q.serial]].concat(q.fx).forEach(function (f, i) { d.text(f[0], x, yy + 10, 'r', 10, C.soft); d.text(f[1], x + 78, yy + 10, i < 2 ? 'b' : 'r', i < 2 ? 11 : 10.5, i < 2 ? C.dark : C.text); yy += 15.5; }); yy += 4; d.text('Manual', x, yy + 10, 'r', 10, C.soft); wrap(q.link + '. ' + q.note, 'r', 10.5, CW - 242).forEach(function (l) { d.text(l, x + 78, yy + 10, 'r', 10.5); yy += 13.6; }); wrapU(q.url, CW - 242).forEach(function (l) { d.text(l, x + 78, yy + 9.5, 'r', 9, C.brand); d.put({ k: 'u', x: x + 78, y: yy, w: CW - 242, h: 12, url: q.url }); yy += 11.5; }); d.y(Math.max(yy, y + h) + 14); d.put({ k: 'r', x: M, y: d.y() - 6, w: CW, h: .7, c: C.line }); d.y(d.y() + 6); }); d.par(K.lead.note, M, CW, 'r', 9.5, 12.5, C.soft); return foot(d); }
  /* a web address breaks after a slash or a dash */
  function wrapU(u, w) { var L = [], l = ''; u.match(/[^\/-]*[\/-]?/g).filter(Boolean).forEach(function (q) { if (l && wid(l + q, 'r', 9) > w) { L.push(l); l = q; } else l += q; }); L.push(l); return L; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  /* where things sit on an aging bar, in percent of its length */
  function scale(a) { var mx = Math.max(a.age[1], a.life[1]) * 1.14, r = a.age[0] !== a.age[1]; return { l: a.life[0] / mx * 100, h: a.life[1] / mx * 100, a: a.age[0] / mx * 100 - (r ? 0 : .6), b: a.age[1] / mx * 100 + (r ? 0 : .6), now: 'Now, about ' + (r ? a.age.join(' to ') : a.age[0]) + ' years' }; }

  /* ---------- drawing the pieces ---------- */
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function svg(pages) { var id = 0; return pages.map(function (p, n) { return '<svg class="pg" viewBox="0 0 612 792" role="img" aria-label="Page ' + (n + 1) + '"><rect width="612" height="792" fill="#fff"/>' + p.map(function (o) {
      if (o.k === 't') return '<text x="' + o.x.toFixed(2) + '" y="' + o.y.toFixed(2) + '" font-family="' + FN[o.f][3] + '" font-weight="' + FN[o.f][2] + '" font-size="' + o.s + '" fill="' + o.c + '"' + (o.al ? ' text-anchor="' + o.al + '"' : '') + '>' + E(o.t) + '</text>';
      if (o.k === 'r') return '<rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '"' + (o.r ? ' rx="' + o.r + '"' : '') + ' fill="' + (o.c || 'none') + '"' + (o.st ? ' stroke="' + o.st + '" stroke-width=".8"' + (o.da ? ' stroke-dasharray="2 1.5"' : '') : '') + '/>';
      if (o.k === 'c') return '<circle cx="' + o.x + '" cy="' + o.y + '" r="' + o.r + '" fill="' + o.c + '"/>';
      if (o.k === 'i') return '<image href="' + o.src + '" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '"' + (o.r ? ' preserveAspectRatio="xMidYMid slice" style="clip-path:inset(0 round ' + o.r + 'px)"' : '') + '/>';
      if (o.k === 'u') return '<a href="' + E(o.url) + '" target="_blank" rel="noopener"><rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" fill="none" pointer-events="all"/></a>';
      return ''; }).join('') + '</svg>'; }).join(''); }
  function pdf(docs, title) { var src = {}; docs.forEach(function (d) { d.pages.forEach(function (p) { p.forEach(function (o) { if (o.k === 'i') src[o.src] = 1; }); }); });
    return Promise.all(Object.keys(src).map(function (u) { return get(u).then(function (b) { src[u] = new Uint8Array(b); }); })).then(function () {
      var d = make(), first = true; d.setProperties({ title: title, author: 'Bluetail Home Inspections' });
      docs.forEach(function (q) { q.pages.forEach(function (p) { if (!first) d.addPage(); first = false; p.forEach(function (o) {
        if (o.k === 't') { d.setFont(FN[o.f][0], FN[o.f][1]); d.setFontSize(o.s); d.setTextColor(o.c); d.text(o.t, o.x, o.y, o.al ? { align: o.al === 'end' ? 'right' : 'center' } : undefined); }
        else if (o.k === 'r') { var m = o.c ? (o.st ? 'FD' : 'F') : 'S'; if (o.c) d.setFillColor(o.c); if (o.st) { d.setDrawColor(o.st); d.setLineWidth(.8); d.setLineDashPattern(o.da ? [2, 1.5] : [], 0); } if (o.r) d.roundedRect(o.x, o.y, o.w, o.h, o.r, o.r, m); else d.rect(o.x, o.y, o.w, o.h, m); }
        else if (o.k === 'c') { d.setFillColor(o.c); d.circle(o.x, o.y, o.r, 'F'); }
        else if (o.k === 'i') d.addImage(src[o.src], /png$/.test(o.src) ? 'PNG' : 'JPEG', o.x, o.y, o.w, o.h, o.src, 'NONE');
        else if (o.k === 'u') d.link(o.x, o.y, o.w, o.h, { url: o.url }); }); }); });
      return d.output('blob'); }); }
  var seen = {};
  function srcs(docs) { var s = {}; docs.forEach(function (d) { d.pages.forEach(function (p) { p.forEach(function (o) { if (o.k === 'i') s[o.src] = 1; }); }); }); return Object.keys(s); }
  /* fetches the photos the pages show, and keeps them at hand. have() says whether they're all here */
  function pics(docs) { return Promise.all(srcs(docs).map(function (u) { return seen[u] || new Promise(function (r) { var i = new Image(); i.onload = i.onerror = function () { seen[u] = i; r(); }; i.src = u; }); })); }
  function have(docs) { return srcs(docs).every(function (u) { return seen[u]; }); }
  var out = { load: load, list: list, upkeep: upkeep, aging: aging, facts: facts, equipment: equip, svg: function (docs) { return docs.map(function (d) { return svg(d.pages); }).join(''); }, pdf: pdf, pics: pics, have: have, bare: bare, strip: strip, up: function () { return !!ruler; }, scale: scale, count: count }; Object.keys(out).forEach(function (k) { me_[k] = out[k]; }); return me_;
})();
