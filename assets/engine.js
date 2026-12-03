{
const C = window.COURSE, app = document.getElementById('app');
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
const LED = {up: 'var(--up)', down: 'var(--down)', stp: 'var(--stp)'};
let uid = 0;

// Port belgisi Packet Tracer’dagidek: yashil ▲, qizil ▼, sariq ●, konsol kabelida qora ●
const mark = (v, x, y) => v === 'up' || v === 'down'
  ? '<path class="mk" d="M0,-7L7,6H-7Z" transform="translate(' + x + ',' + y + ')' + (v === 'down' ? 'rotate(180)' : '') + '" fill="' + LED[v] + '"/>'
  : '<circle class="mk" r="6" cx="' + x + '" cy="' + y + '" fill="' + (LED[v] || 'var(--ink)') + '"/>';

// ---------- Qurilma ikonkalari (o‘zimiz chizgan, markaz 0,0) ----------
function arrow(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 4.5;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/><path d="M' + x2 + ',' + y2 + 'L' + (x2 - h * Math.cos(a - .6)) + ',' + (y2 - h * Math.sin(a - .6)) + 'L' + (x2 - h * Math.cos(a + .6)) + ',' + (y2 - h * Math.sin(a + .6)) + 'Z"/>';
}
function icon(t, s) {
  if (t === 'router') {
    const rx = s * .5, ry = s * .17, y0 = -s * .14, y1 = s * .2;
    return '<ellipse class="sh" cx="0" cy="' + (y1 + ry) + '" rx="' + rx + '" ry="' + ry * .55 + '"/>' +
      '<path class="da" d="M' + (-rx) + ',' + y0 + 'V' + y1 + 'A' + rx + ',' + ry + ' 0 0 0 ' + rx + ',' + y1 + 'V' + y0 + 'Z"/>' +
      '<ellipse class="db" cx="0" cy="' + y0 + '" rx="' + rx + '" ry="' + ry + '"/>' +
      '<g class="dw">' + arrow(-rx * .85, y0, -rx * .22, y0) + arrow(rx * .85, y0, rx * .22, y0) + arrow(-rx * .1, y0 - ry * .2, -rx * .45, y0 - ry * .8) + arrow(rx * .1, y0 + ry * .2, rx * .45, y0 + ry * .8) + '</g>';
  }
  if (t === 'cloud') {
    const r = s * .2;
    return '<ellipse class="sh" cx="0" cy="' + s * .32 + '" rx="' + s * .5 + '" ry="' + s * .05 + '"/>' +
      '<path class="db" d="M' + (-s * .5) + ',' + s * .2 + 'a' + r + ',' + r + ' 0 0 1 ' + s * .1 + ',' + (-s * .36) + 'a' + s * .24 + ',' + s * .24 + ' 0 0 1 ' + s * .42 + ',' + (-s * .1) + 'a' + r + ',' + r + ' 0 0 1 ' + s * .38 + ',' + s * .16 + 'a' + s * .16 + ',' + s * .16 + ' 0 0 1 ' + (-s * .1) + ',' + s * .3 + 'Z"/>';
  }
  if (t === 'printer') {
    return '<ellipse class="sh" cx="0" cy="' + s * .32 + '" rx="' + s * .38 + '" ry="' + s * .05 + '"/>' +
      '<rect class="sc" x="' + (-s * .22) + '" y="' + (-s * .36) + '" width="' + s * .44 + '" height="' + s * .3 + '"/>' +
      '<rect class="da" x="' + (-s * .4) + '" y="' + (-s * .12) + '" width="' + s * .8 + '" height="' + s * .32 + '" rx="4"/>' +
      '<rect class="sc" x="' + (-s * .24) + '" y="' + s * .08 + '" width="' + s * .48 + '" height="' + s * .2 + '"/>' +
      '<circle cx="' + s * .3 + '" cy="' + (-s * .03) + '" r="2.5" fill="var(--up)"/>';
  }
  if (t === 'switch') {
    const w = s * 1.05, h = s * .36, d = s * .15, x = -w / 2, y = -h / 2 + d / 2;
    return '<ellipse class="sh" cx="0" cy="' + (y + h + 3) + '" rx="' + w * .5 + '" ry="' + s * .06 + '"/>' +
      '<path class="db" d="M' + x + ',' + y + 'l' + d + ',' + (-d) + 'h' + (w - d) + 'l' + (-d) + ',' + d + 'Z"/>' +
      '<path class="da2" d="M' + (x + w - d) + ',' + y + 'l' + d + ',' + (-d) + 'v' + h + 'l' + (-d) + ',' + d + 'Z"/>' +
      '<rect class="da" x="' + x + '" y="' + y + '" width="' + (w - d) + '" height="' + h + '"/>' +
      '<g class="dw">' + arrow(x + w * .12, y + h * .32, x + w * .7, y + h * .32) + arrow(x + w * .7, y + h * .7, x + w * .12, y + h * .7) + '</g>';
  }
  if (t === 'pc') {
    return '<ellipse class="sh" cx="0" cy="' + s * .33 + '" rx="' + s * .3 + '" ry="' + s * .05 + '"/>' +
      '<rect class="da" x="' + (-s * .38) + '" y="' + (-s * .36) + '" width="' + s * .76 + '" height="' + s * .52 + '" rx="3"/>' +
      '<rect class="sc" x="' + (-s * .31) + '" y="' + (-s * .29) + '" width="' + s * .62 + '" height="' + s * .38 + '" rx="1"/>' +
      '<rect class="da" x="' + (-s * .05) + '" y="' + s * .16 + '" width="' + s * .1 + '" height="' + s * .1 + '"/>' +
      '<rect class="da2" x="' + (-s * .21) + '" y="' + s * .25 + '" width="' + s * .42 + '" height="' + s * .06 + '" rx="2"/>';
  }
  return '<ellipse class="sh" cx="0" cy="' + s * .34 + '" rx="' + s * .26 + '" ry="' + s * .05 + '"/>' +
    '<rect class="da" x="' + (-s * .22) + '" y="' + (-s * .38) + '" width="' + s * .44 + '" height="' + s * .7 + '" rx="3"/>' +
    [0, 1, 2].map(i => '<rect class="sc" x="' + (-s * .15) + '" y="' + (-s * .3 + i * s * .14) + '" width="' + s * .3 + '" height="' + s * .07 + '"/>').join('') +
    '<circle cx="' + s * .1 + '" cy="' + s * .2 + '" r="2.5" fill="var(--up)"/>';
}

// ---------- Animatsion sahna: topologiya + qadamlar ----------
function Scene(host, sc, opt) {
  opt = opt || {};
  const D = {}, steps = sc.steps, n = steps.length;
  sc.devs.forEach(d => D[d.id] = d);
  host.innerHTML = '<div class="fig"><svg aria-hidden="true"></svg><div class="bub"></div></div>' + (opt.loop ? '' :
    '<div class="cap"><b class="cnt"></b><p class="txt" aria-live="polite"></p></div>' +
    '<div class="ctl"><button type="button" data-a="reset">⟲ Boshidan</button><button type="button" data-a="prev">◀ Orqaga</button><button type="button" class="pri" data-a="next">Keyingi ▶</button><button type="button" data-a="auto">Avto ▶▶</button></div>' +
    '<div class="legend"><span><b style="color:var(--up)">▲</b>aloqa bor</span><span><b style="color:var(--stp)">●</b>port tayyorlanmoqda</span><span><b style="color:var(--down)">▼</b>aloqa yo‘q</span><span><i style="background:#ffd45a"></i>so‘rov</span><span><i style="background:#8de0a8"></i>javob</span></div>');
  const fig = $('.fig', host), svg = $('svg', fig), bub = $('.bub', fig);
  let S, k = 0, tok = 0, W = 0, H = 0, nar = false, s = 48, auto = false;
  const fresh = {};

  function init() {
    const show = {};
    sc.devs.concat(sc.links, sc.zones || []).forEach(o => { if (!o.hid) show[o.id] = 1 });
    const led = {}, tag = {};
    sc.links.forEach(l => led[l.id] = {a: l.a[2] || 'up', b: l.b[2] || 'up'});
    sc.devs.forEach(d => tag[d.id] = Object.assign({}, d.tag || {}));
    return {show, led, tag, hi: {}, say: {}, x: {}};
  }
  const P = id => {
    const d = D[id];
    return nar ? {x: 20 + d.y * (W - 40), y: 30 + d.x * (H - 90)} : {x: d.x * W, y: d.y * H};
  };
  const lab = (x, y, t, c) => {
    const hw = t.length * 3.6 + 6;
    return '<text class="' + c + '" x="' + Math.min(Math.max(x, hw), W - hw) + '" y="' + y + '">' + esc(t) + '</text>';
  };

  function draw() {
    W = fig.clientWidth;
    if (!W) return;
    nar = W < 560;
    H = nar ? (sc.mh || 620) : (sc.hh || 380);
    fig.style.height = H + 'px';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    s = nar ? 40 : Math.max(40, Math.min(58, W * .055));
    const on = id => S.show[id], nw = id => fresh[id] ? ' new' : '';
    let o = '';
    (sc.zones || []).forEach(z => {
      if (!on(z.id)) return;
      const r = nar ? {x: 20 + z.y * (W - 40), y: 30 + z.x * (H - 90), w: z.h * (W - 40), h: z.w * (H - 90)} : {x: z.x * W, y: z.y * H, w: z.w * W, h: z.h * H};
      o += '<g class="zone z-' + (z.c || 'a') + nw(z.id) + '"><rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="14"/><text x="' + (r.x + 12) + '" y="' + (r.y + 22) + '">' + esc(z.n) + '</text></g>';
    });
    sc.links.forEach(l => {
      if (!on(l.id) || !on(l.a[0]) || !on(l.b[0])) return;
      const A = P(l.a[0]), B = P(l.b[0]), len = Math.hypot(B.x - A.x, B.y - A.y) || 1, ux = (B.x - A.x) / len, uy = (B.y - A.y) / len, r = s * .66,
        sd = nar && (uy > 0) === (A.x + B.x >= W - 1) ? -18 : 13; // telefonda port nomi kabelning tashqi tomonida
      o += '<g class="link' + (l.k ? ' k-' + l.k : '') + nw(l.id) + '"><line pathLength="1" x1="' + A.x + '" y1="' + A.y + '" x2="' + B.x + '" y2="' + B.y + '"/>';
      [[A, 'a', 1, l.a[1]], [B, 'b', -1, l.b[1]]].forEach(e => {
        const E = e[0], g = e[2];
        o += mark(S.led[l.id][e[1]], E.x + ux * r * g, E.y + uy * r * g);
        // port nomi qurilma ostidagi yozuvlar ustiga tushsa, chizilmaydi
        const dn = D[e[0] === A ? l.a[0] : l.b[0]];
        if (e[3] && len > s * 3.2 && !(uy * g > .45 && !(dn.up && !nar))) o += '<text class="pt" x="' + (E.x + ux * (r + 24) * g - uy * sd) + '" y="' + (E.y + uy * (r + 24) * g + ux * sd + 4) + '">' + esc(e[3]) + '</text>';
      });
      o += '</g>';
    });
    sc.devs.forEach(d => {
      if (!on(d.id)) return;
      const p = P(d.id), hi = S.hi[d.id];
      o += '<g class="dev' + nw(d.id) + '" transform="translate(' + p.x + ',' + p.y + ')">' + (hi ? '<circle class="ring" r="' + s * .78 + '"/>' : '') + icon(d.t, s) + '</g>';
      const upw = d.up && !nar, tags = Object.keys(S.tag[d.id]).map(k => S.tag[d.id][k]).filter(Boolean).map(t => [t, 'tg']);
      const lines = [[d.n || d.id, 'nm']].concat(upw ? tags.reverse() : tags);
      lines.forEach((ln, i) => { o += lab(p.x, upw ? p.y - s * .5 - 8 - i * 16 : p.y + s * .5 + 14 + i * 16, ln[0], ln[1]) });
      if (S.x[d.id]) o += '<g class="xm"><line x1="' + (p.x - 14) + '" y1="' + (p.y - 14) + '" x2="' + (p.x + 14) + '" y2="' + (p.y + 14) + '"/><line x1="' + (p.x + 14) + '" y1="' + (p.y - 14) + '" x2="' + (p.x - 14) + '" y2="' + (p.y + 14) + '"/></g>';
    });
    svg.innerHTML = o;
    // tor ekranda boshqa yozuv ustiga tushgan port nomi olib tashlanadi
    if (nar) $$('.pt', svg).forEach(e => {
      const q = e.getBoundingClientRect();
      if ($$('text', svg).some(x => { const b = x.getBoundingClientRect(); return x !== e && q.left < b.right && b.left < q.right && q.top + 4 < b.bottom && b.top + 4 < q.bottom })) e.remove();
    });
    Object.keys(fresh).forEach(k => delete fresh[k]);
    bubbles();
  }
  function bubbles() {
    if (!W) return;
    bub.innerHTML = Object.keys(S.say).map(id => {
      if (!S.show[id]) return '';
      const p = P(id), v = S.say[id], below = p.y - s * .6 < 70;
      const top = below ? p.y + s * .5 + 14 + 16 * (1 + Object.keys(S.tag[id]).filter(k => S.tag[id][k]).length) : p.y - s * .6;
      return '<div class="say' + (below ? ' below' : '') + (v[1] ? ' ' + v[1] : '') + '" style="left:' + Math.min(Math.max(p.x, 118), W - 118) + 'px;top:' + top + 'px">' + esc(v[0]) + '</div>';
    }).join('');
  }
  function tween(t, ms, fn) {
    return new Promise(res => {
      if (RM) { fn(1); return res() }
      const t0 = performance.now();
      const f = now => {
        if (t !== tok) return res();
        const q = Math.min(1, (now - t0) / ms);
        fn(q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2);
        q < 1 ? requestAnimationFrame(f) : res();
      };
      requestAnimationFrame(f);
    });
  }
  async function packet(a, t) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'pkt' + (a.c ? ' ' + a.c : ''));
    g.innerHTML = '<rect x="-12" y="-8.5" width="24" height="17" rx="2"/><path d="M-12,-8.5L0,1L12,-8.5"/>' + (a.l ? '<text y="-15">' + esc(a.l) + '</text>' : '');
    svg.appendChild(g);
    const run = async path => {
      for (let i = 0; i < path.length - 1; i++) {
        if (t !== tok) return;
        const A = P(path[i]), B = P(path[i + 1]);
        await tween(t, 750, f => g.setAttribute('transform', 'translate(' + (A.x + (B.x - A.x) * f) + ',' + (A.y + (B.y - A.y) * f) + ')'));
      }
    };
    const p0 = P(a.p[0]);
    g.setAttribute('transform', 'translate(' + p0.x + ',' + p0.y + ')');
    await run(a.p);
    if (a.back && t === tok) {
      g.setAttribute('class', 'pkt rep');
      const tx = g.querySelector('text');
      if (tx) tx.textContent = a.bl || 'javob';
      await run(a.p.slice().reverse());
    }
    if (a.p.length === 1) await sleep(500);
    g.remove();
  }
  async function act(a, anim, t) {
    const ids = v => [].concat(v);
    if (a.add) { ids(a.add).forEach(i => { S.show[i] = 1; if (anim) fresh[i] = 1 }); draw(); if (anim) await sleep(550) }
    else if (a.del) { ids(a.del).forEach(i => delete S.show[i]); draw() }
    else if (a.led) { S.led[a.led[0]][a.led[1]] = a.led[2]; draw(); if (anim) await sleep(400) }
    else if (a.tag) { const v = a.tag.length === 2 ? [a.tag[0], '_', a.tag[1]] : a.tag; S.tag[v[0]][v[1]] = v[2]; draw(); if (anim) await sleep(350) }
    else if (a.hi) { ids(a.hi).forEach(i => S.hi[i] = 1); draw() }
    else if (a.say) { S.say[a.say[0]] = [a.say[1], a.say[2]]; bubbles(); if (anim) await sleep(400) }
    else if (a.x) { S.x[a.x] = 1; draw() }
    else if (a.pkt) {
      if (anim) await packet(a.pkt, t);
      if (t !== tok) return;
      if (a.pkt.fail) { S.x[a.pkt.p[a.pkt.p.length - 1]] = 1; draw() }
    }
    else if (a.wait && anim) await sleep(a.wait);
  }
  const clearT = () => { S.hi = {}; S.say = {}; S.x = {} };
  async function go(i, anim) {
    const t = ++tok;
    k = Math.max(0, Math.min(i, n - 1));
    S = init();
    for (let j = 0; j < k; j++) { clearT(); for (const a of steps[j].a || []) await act(a, false, t) }
    clearT();
    if (!opt.loop) {
      $('.cnt', host).textContent = (k + 1) + ' / ' + n;
      $('.txt', host).innerHTML = steps[k].t || '';
      $('[data-a=prev]', host).disabled = k === 0;
      $('[data-a=next]', host).disabled = k === n - 1;
    }
    draw();
    for (const a of steps[k].a || []) { if (t !== tok) return false; await act(a, anim, t) }
    return t === tok;
  }
  function setAuto(v) {
    auto = v;
    if (!opt.loop) $('[data-a=auto]', host).textContent = v ? '❚❚ To‘xtatish' : 'Avto ▶▶';
  }
  async function play() {
    setAuto(true);
    let first = true;
    while (auto && host.isConnected) {
      const ok = await go(first && k === 0 ? 0 : (k >= n - 1 ? 0 : k + 1), true);
      first = false;
      if (!ok || !auto) break;
      if (k === n - 1) { setAuto(false); break }
      await sleep(1700);
    }
  }
  if (!opt.loop) host.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'auto') { if (auto) { setAuto(false); tok++ } else play(); return }
    setAuto(false);
    go(a === 'reset' ? 0 : a === 'prev' ? k - 1 : k + 1, a !== 'prev');
  });
  const ro = new ResizeObserver(() => { if (fig.clientWidth !== W) draw() });
  ro.observe(fig);
  if (opt.loop) {
    if (RM) go(n - 1, false);
    else (async () => { while (host.isConnected) for (let i = 0; i < n && host.isConnected; i++) await go(i, true) })();
  } else go(0, false);
  return {play};
}

// ---------- CLI terminal: namoyish va o‘zi yozish ----------
const tks = s => s.toLowerCase().trim().split(/\s+/).reduce((r, w) => {
  const m = w.match(/^([a-z-]+)(\d[\d/.:]*)$/);
  return r.concat(m ? [m[1], m[2]] : [w]);
}, []);
function match(v, l, exact) {
  const a = tks(v);
  return [l.c].concat(l.alt || []).some(c => {
    const b = tks(c);
    return a.length === b.length && a.every((w, j) => w === b[j] || (!exact && /^[a-z]/.test(b[j]) && b[j].indexOf(w) === 0 && (j > 0 || w.length >= 2)));
  });
}
function Term(host, t) {
  const L = t.lines;
  host.innerHTML = '<div class="tw"><div class="term"><div class="tbar"><span>' + esc(t.dev) + '</span><i>' + (t.pc ? 'Command Prompt' : 'CLI') + '</i></div><pre class="scr" tabindex="0" aria-live="polite"></pre>' +
    '<form class="inp" hidden><span class="pr"></span><input type="text" id="cli-' + (++uid) + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Buyruqni yozing"></form></div>' +
    '<ol class="cmds">' + L.map(l => '<li><code>' + esc(l.c) + '</code>' + (l.n ? '<span>' + l.n + '</span>' : '') + '</li>').join('') + '</ol></div>' +
    '<div class="ctl"><button type="button" class="pri" data-a="demo">▶ Ko‘rsatish</button><button type="button" data-a="try">Men yozaman</button><button type="button" data-a="hint">Maslahat</button><button type="button" data-a="clr">Tozalash</button></div>';
  const scr = $('.scr', host), form = $('form', host), pr = $('.pr', host), inp = $('input', host), lis = $$('.cmds li', host);
  let tk = 0, i = 0, bad = 0;
  const out = (s, c) => { const sp = document.createElement('span'); if (c) sp.className = c; sp.textContent = s; scr.appendChild(sp); scr.scrollTop = scr.scrollHeight; return sp };
  const mark = j => lis.forEach((li, x) => { li.classList.toggle('on', x === j); li.classList.toggle('ok', x < j) });
  const start = () => { tk++; scr.textContent = ''; i = 0; bad = 0; mark(-1); form.hidden = true };
  const welcome = () => { start(); out(t.dev + ' ga ulandingiz.\n«Ko‘rsatish» — buyruqlar o‘zi yoziladi.\n«Men yozaman» — o‘zingiz yozasiz.\n\n', 'hint'); out(L[0].p) };
  async function demo() {
    start();
    const t0 = tk;
    for (let j = 0; j < L.length; j++) {
      const l = L[j];
      mark(j);
      out(l.p);
      const sp = out('', 'cmd');
      for (const ch of l.c) { if (t0 !== tk) return; sp.textContent += ch; scr.scrollTop = scr.scrollHeight; await sleep(38) }
      out('\n');
      await sleep(250);
      if (t0 !== tk) return;
      if (l.o) out(l.o + '\n', 'o');
      await sleep(500);
    }
    if (t0 === tk) { mark(L.length); out(t.end || '') }
  }
  function tryIt() {
    start();
    form.hidden = false;
    out('Buyruqlarni tartib bilan yozing va Enter bosing.\n\n', 'hint');
    pr.textContent = L[0].p;
    mark(0);
    inp.value = '';
    inp.focus({preventScroll: true});
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (i >= L.length) return;
    const v = inp.value, l = L[i];
    inp.value = '';
    out(l.p);
    out(v + '\n', 'cmd');
    if (!v.trim()) return;
    if (v.trim() === '?') { out('Kutilayotgan buyruq: ' + l.c + '\n', 'hint'); return }
    if (match(v, l, t.pc)) {
      if (l.o) out(l.o + '\n', 'o');
      i++; bad = 0; mark(i);
      if (i >= L.length) { out('\n✓ Barakalla! Barcha buyruqlar to‘g‘ri.\n\n', 'good'); out(t.end || ''); form.hidden = true }
      else pr.textContent = L[i].p;
    } else {
      bad++;
      out('✗ Bu buyruq hozir kutilmagan (yoki xato yozilgan).\n', 'err');
      out(bad >= 2 ? 'Maslahat: hozir «' + l.c + '» kerak.\n' : 'Maslahat: «?» yozsangiz, kutilayotgan buyruq ko‘rinadi.\n', 'hint');
    }
  });
  host.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'demo') demo();
    else if (a === 'try') tryIt();
    else if (a === 'clr') welcome();
    else if (form.hidden) out('\nAvval «Men yozaman» tugmasini bosing.\n', 'hint');
    else { out('\nKutilayotgan buyruq: ' + L[i].c + (L[i].n ? '  — ' + L[i].n.replace(/<[^>]+>/g, '') : '') + '\n', 'hint'); inp.focus() }
  });
  welcome();
  return {demo};
}

// variantlar har safar aralashtiriladi, qiymat — asl indeks
const mix = n => { const r = Array.from({length: n}, (_, j) => j); for (let j = n - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)); [r[j], r[k]] = [r[k], r[j]] } return r };

// ---------- Qadam oxiridagi nazorat savoli: javob darhol tekshiriladi ----------
function Ask(host, q) {
  host.innerHTML = '<p class="q"><b>O‘zingizni tekshiring.</b> ' + q.q + '</p><div class="opts">' + mix(q.a.length).map(j => '<button type="button" data-v="' + j + '">' + q.a[j] + '</button>').join('') + '</div><p class="why" aria-live="polite"></p>';
  host.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    const ok = +b.dataset.v === q.c;
    if (ok) $$('button', host).forEach(x => x.className = '');
    b.className = ok ? 'right' : 'wrong';
    $('.why', host).innerHTML = ok ? '✓ To‘g‘ri. ' + q.w : '✗ Hali to‘g‘ri emas. Yuqoridagi tushuntirishga qarab, yana bir bor tanlang.';
  });
}

// ---------- Test ----------
function Quiz(host, qs) {
  const id = ++uid;
  host.innerHTML = '<ol class="quiz">' + qs.map((q, i) => '<li><p class="q">' + q.q + '</p><div class="opts">' + mix(q.a.length).map(j => '<label><input type="radio" name="q' + id + '-' + i + '" value="' + j + '"><span>' + q.a[j] + '</span></label>').join('') + '</div><p class="why" hidden></p></li>').join('') + '</ol>' +
    '<div class="ctl"><button type="button" class="pri" data-a="check">Tekshirish</button><button type="button" data-a="again">Qaytadan</button><span class="score" aria-live="polite"></span></div><p class="redo ctl"></p>';
  const items = $$('.quiz>li', host);
  host.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]');
    if (!b) return;
    if (b.dataset.a === 'again') {
      $$('input', host).forEach(r => r.checked = false);
      $$('label', host).forEach(l => l.className = '');
      $$('.why', host).forEach(w => w.hidden = true);
      $('.score', host).textContent = $('.redo', host).textContent = '';
      items[0].scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'center'});
      return;
    }
    let ok = 0, empty = 0;
    const again = {};
    qs.forEach((q, i) => {
      const sel = $('input:checked', items[i]), labs = $$('label', items[i]), why = $('.why', items[i]);
      labs.forEach(l => { const j = +$('input', l).value; l.className = j === q.c ? 'right' : (sel && +sel.value === j ? 'wrong' : '') });
      if (!sel) empty++;
      if (sel && +sel.value === q.c) ok++; else again[q.s] = 1;
      why.innerHTML = (sel && +sel.value === q.c ? '✓ To‘g‘ri. ' : '✗ To‘g‘ri javob: ' + q.a[q.c] + '. ') + q.w;
      why.hidden = false;
    });
    const p = ok / qs.length;
    $('.score', host).textContent = ok + ' / ' + qs.length + ' — ' + (p >= .9 ? 'a’lo (5)' : p >= .7 ? 'yaxshi (4)' : p >= .5 ? 'qoniqarli (3)' : 'hali yetarli emas') + (empty ? ' · ' + empty + ' ta savol javobsiz' : '');
    const st = Object.keys(again);
    $('.redo', host).innerHTML = st.length ? 'Qayta ko‘rib chiqing: ' + st.map(x => '<button type="button" data-go="q' + x + '">' + x + '-qadam</button>').join(' ') : '';
  });
}

// ---------- Sahifalar ----------
function home() {
  document.title = 'Tarmoq administratorligi';
  app.innerHTML = '<header class="hero band"><div><h1>Tarmoq administratorligi</h1><p>9-sinf · «Kompyuter tizimlari va tarmoqlari» · Cisco Packet Tracer bilan amaliy kurs</p><div class="heroFig"></div></div></header>' +
    '<main class="band"><div class="qs">' + C.quarters.map(q => '<section class="q"><h2>' + q.n + '</h2><ol>' + q.t.map(x => {
      const r = C.lessons[x[0]];
      return '<li class="' + (r ? 'rd' : '') + '">' + (r ? '<a href="#dars-' + x[0] + '">' : '<div>') + '<b>' + x[0] + '</b><span>' + esc(x[1]) + '</span><em>' + (r ? 'Darsni ochish →' : 'Tez orada') + '</em>' + (r ? '</a>' : '</div>') + '</li>';
    }).join('') + '</ol></section>').join('') + '</div>' +
    '<h2 style="margin-top:40px">Darsni qanday o‘tish kerak</h2><ol><li><b>O‘rganamiz</b>: qadamlarni tartib bilan o‘ting va har birining oxiridagi savolga javob bering.</li><li><b>Amaliy topshiriq</b>: Packet Tracer’ni oching va qadamlarni o‘zingiz bajaring. Javobni faqat urinib ko‘rgandan keyin oching.</li><li><b>Test</b>: 10 tadan kamida 7 ta to‘g‘ri javob bo‘lsa, keyingi darsga o‘ting.</li></ol>' +
    '<p class="note">Ro‘yxatdan o‘tish kerak emas. Kurs internetsiz ham ishlaydi: papkani kompyuterga yoki fleshkaga nusxalab, <code>index.html</code> faylini brauzerda oching. Raqamlar o‘quv rejadagi dars soatiga mos.</p></main>';
  Scene($('.heroFig'), C.hero, {loop: true});
}

function lesson(n) {
  const L = C.lessons[n], all = [];
  C.quarters.forEach(q => q.t.forEach(x => all.push({n: x[0], t: x[1], q: q.n})));
  const me = all.filter(x => x.n === n)[0], idx = all.indexOf(me), prev = all[idx - 1], next = all[idx + 1];
  document.title = me.t + ' · ' + n + '-dars';
  const secs = [['yol', 'O‘rganamiz'], ['xato', 'Xatolar'], ['amaliy', 'Amaliy topshiriq'], ['xulosa', 'Xulosa'], ['test', 'Test'], ['uy', 'Uyga vazifa']];
  // topshiriq qadamlari: [nima qilinadi, nima ko‘rinishi kerak]
  const todo = st => st ? '<h4>Bajarish tartibi</h4><p>Har bir qadamdan keyin natijani solishtiring. Natija mos kelmasa, keyingi qadamga o‘tmang.</p><ol class="lab">' + st.map(x => '<li><label><input type="checkbox"><span>' + x[0] + (x[1] ? '<span class="see">Natija: ' + x[1] + '</span>' : '') + '</span></label></li>').join('') + '</ol>' : '';
  const task = (T, k) => '<div class="task"><h3>' + T.title + '</h3>' + T.html + todo(T.steps) + '</div><button type="button" class="pri" data-rev="' + k + '" aria-expanded="false">Javobni ko‘rsatish</button><div class="sol" data-sol="' + k + '" hidden></div>';
  const link = (x, dir) => !x ? '<span></span>' : C.lessons[x.n] ? '<a href="#dars-' + x.n + '">' + dir + ' ' + x.n + '. ' + esc(x.t) + '</a>' : '<span class="note">' + dir + ' ' + x.n + '. ' + esc(x.t) + ' (tez orada)</span>';
  let first = true;
  const term = i => {
    const x = L.cli[i], hint = first ? '<p class="hintline">«Ko‘rsatish» — buyruqlar o‘zi yoziladi. «Men yozaman» — o‘zingiz yozasiz. Qiynalsangiz <code>?</code> yozing. Vaqt va MAC manzil sizda boshqacha bo‘ladi, ba’zi qatorlarning ko‘rinishi ham Packet Tracer versiyasiga qarab farq qilishi mumkin.</p>' : '';
    first = false;
    return '<div class="cli-block"><h4>' + x.title + '</h4>' + (x.p ? '<p>' + x.p + '</p>' : '') + hint + '<div data-term="' + i + '"></div></div>';
  };
  app.innerHTML =
    '<header class="lh band"><div><div class="top"><a class="back" href="#">← Barcha mavzular</a></div>' +
    '<div class="lhg"><div><p class="meta">' + me.q + ' · ' + n + '-dars</p><h1>' + esc(me.t) + '</h1><p class="lead">' + L.lead + '</p>' +
    (L.need ? '<p class="need"><b>Avval bilish kerak:</b> ' + L.need.map(x => '<a href="#dars-' + x[0] + '">' + x[0] + '-dars</a> — ' + x[1]).join('; ') + '</p>' : '') +
    '</div><div class="goals"><h2>Dars oxirida siz:</h2><ul>' + L.goals.map(g => '<li>' + g + '</li>').join('') + '</ul><p><b>Aniq natija:</b> ' + L.result + '</p></div></div></div></header>' +
    '<nav class="sec" aria-label="Dars bo‘limlari"><div class="scroll">' + secs.map((x, i) => '<button type="button" data-go="' + x[0] + '">' + (i + 1) + '. ' + x[1] + '</button>').join('') + '</div></nav>' +
    '<section class="band" id="s-yol"><div><h2>O‘rganamiz</h2><ol class="plan">' + L.steps.map((x, i) => '<li><button type="button" data-go="q' + (i + 1) + '">' + x.t + '</button></li>').join('') + '</ol>' +
    L.steps.map((x, i) => '<article class="st" id="s-q' + (i + 1) + '"><h3><b>' + (i + 1) + '</b>' + x.t + '</h3><div class="tx">' + x.h + '</div>' +
      (i ? '' : '<div class="ana"><b>' + L.analogy.t + '</b><p>' + L.analogy.p + '</p></div>') +
      (x.sc == null ? '' : '<div class="sc-block"><h4>Animatsiya: ' + L.scenes[x.sc].title + '</h4><div data-scene="' + x.sc + '"></div></div>') +
      (x.cli == null ? '' : [].concat(x.cli).map(term).join('')) +
      (x.k ? '<p class="key">' + x.k + '</p>' : '') + '<div class="ask" data-ask="' + i + '"></div></article>').join('') + '</div></section>' +
    '<section class="band alt" id="s-xato"><div><h2>Ko‘p uchraydigan xatolar</h2><div class="tbl"><table><thead><tr>' + (L.mhead || ['Nima ko‘rinadi', 'Sababi', 'Yechimi']).map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + L.mistakes.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></div></section>' +
    '<section class="band" id="s-amaliy"><div><h2>Amaliy topshiriq</h2>' + task(L.practice, 'p') + '</div></section>' +
    '<section class="band alt" id="s-xulosa"><div><h2>Xulosa</h2><div class="sumg"><div><h3>Eslab qoling</h3><ul>' + L.sum.map(x => '<li>' + x + '</li>').join('') + '</ul></div><div><h3>Atamalar</h3><dl>' + L.terms.map(x => '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>').join('') + '</dl></div></div></div></section>' +
    '<section class="band" id="s-test"><div><h2>Test</h2><p>' + L.quiz.length + ' ta savol. Javoblarni belgilab, «Tekshirish» tugmasini bosing. Xato qilsangiz, qaysi qadamni qayta ko‘rish kerakligi chiqadi. Natija faqat sizga ko‘rinadi.</p><div data-quiz></div></div></section>' +
    '<section class="band alt" id="s-uy"><div><h2>Uyga vazifa</h2>' + task(L.homework, 'h') + '</div></section>' +
    '<footer class="band foot"><div style="display:flex;flex-wrap:wrap;gap:12px 32px;justify-content:space-between;width:100%">' + link(prev, '←') + link(next, '→') + '</div></footer>';
  $$('[data-scene]').forEach(el => Scene(el, L.scenes[+el.dataset.scene]));
  $$('[data-term]').forEach(el => Term(el, L.cli[+el.dataset.term]));
  $$('[data-ask]').forEach(el => Ask(el, L.steps[+el.dataset.ask].q));
  Quiz($('[data-quiz]'), L.quiz);
  cur = L;
}
let cur = null;
app.addEventListener('click', e => {
  const L = cur;
  if (!L) return;
  {
    const go = e.target.closest('[data-go]'), rev = e.target.closest('[data-rev]');
    if (go) document.getElementById('s-' + go.dataset.go).scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
    if (rev) {
      const k = rev.dataset.rev, T = k === 'p' ? L.practice : L.homework, box = $('[data-sol=' + k + ']');
      const open = box.hidden;
      box.hidden = !open;
      rev.setAttribute('aria-expanded', open);
      rev.textContent = open ? 'Javobni yashirish' : 'Javobni ko‘rsatish';
      if (open && !box.childElementCount) {
        const S = T.sol;
        box.innerHTML = (S.html || '') + (S.scene ? '<h4>Yechim animatsiyasi</h4><div data-s></div>' : '') + (S.cli || []).map((x, i) => '<article class="cli-block"><h4>' + x.title + '</h4><div data-t="' + i + '"></div></article>').join('');
        if (S.scene) Scene($('[data-s]', box), S.scene).play();
        $$('[data-t]', box).forEach(el => Term(el, S.cli[+el.dataset.t]));
      }
    }
  }
});

function route() {
  const m = location.hash.match(/^#dars-(\d+)$/);
  cur = null;
  if (m && C.lessons[m[1]]) lesson(+m[1]); else home();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
}
