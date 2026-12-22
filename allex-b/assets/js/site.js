const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- the X: two arms of three slats, drawn as in the mark, with a crossing point that can be moved ---- */
const NS = 'http://www.w3.org/2000/svg';
function arm(x0, x1, cx, cy, y0, y1, dx, w) { // S-curve from (x0,y0) through (cx,cy) to (x1,y1), slat of width w shifted by dx
  const seg = (ax, ay, bx, by, first) => { const mx = bx - ax, my = by - ay; return first ? [ax + mx * .42, ay + my * .38, ax + mx * .72, ay + my * .72] : [ax + mx * .28, ay + my * .28, ax + mx * .58, ay + my * .62]; };
  const p = o => { const a = x0 + o, c = cx + o, b = x1 + o, s1 = seg(a, y0, c, cy, 1), s2 = seg(c, cy, b, y1, 0); return { a, c, b, s1, s2 }; }, L = p(dx), Q = p(dx + w), f = v => v.toFixed(1);
  return { down: `M${f(L.a)} ${y0}C${L.s1.map(f)} ${f(L.c)} ${f(cy)}C${L.s2.map(f)} ${f(L.b)} ${y1}`, full: `M${f(L.a)} ${y0}C${L.s1.map(f)} ${f(L.c)} ${f(cy)}C${L.s2.map(f)} ${f(L.b)} ${y1}H${f(Q.b)}C${f(Q.s2[2])} ${f(Q.s2[3])} ${f(Q.s2[0])} ${f(Q.s2[1])} ${f(Q.c)} ${f(cy)}C${f(Q.s1[2])} ${f(Q.s1[3])} ${f(Q.s1[0])} ${f(Q.s1[1])} ${f(Q.a)} ${y0}Z`, half: `M${f(L.a)} ${y0}C${L.s1.map(f)} ${f(L.c)} ${f(cy)}H${f(Q.c)}C${f(Q.s1[2])} ${f(Q.s1[3])} ${f(Q.s1[0])} ${f(Q.s1[1])} ${f(Q.a)} ${y0}Z`, to: `C${L.s1.map(f)} ${f(L.c)} ${f(cy)}`, L };
}
const stage = $('.xs');
if (stage) {
  const svg = $('svg', stage), mk = (fill, c) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', fill); if (c) p.setAttribute('class', c); svg.append(p); return p; };
  const F = { i: mk('#090C10'), f: mk('#29AEFF'), p: mk('#D9EFFC') };
  // gold foil: two lights along the two arms, and a true weave, each slat passes over one and under the next
  const N = (n, at, to) => { const e = document.createElementNS(NS, n); Object.entries(at).forEach(([q, v]) => e.setAttribute(q, v)); to.append(e); return e; }, defs = N('defs', {}, svg);
  const foil = (id, st) => { const g = N('linearGradient', { id, gradientUnits: 'userSpaceOnUse' }, defs); st.forEach(([o, c]) => N('stop', { offset: o, 'stop-color': c }, g)); return g; };
  const G = [foil('fa', [[0, '#F6DDA6'], [.16, '#DDAA4F'], [.34, '#F2D191'], [.5, '#CF9638'], [.66, '#EFCB86'], [.84, '#D39C40'], [1, '#F6DDA6']]), foil('fb', [[0, '#C98F33'], [.2, '#EDC67E'], [.42, '#D8A348'], [.58, '#F8E2B2'], [.78, '#D29A3D'], [1, '#EBC57C']])];
  const blue = foil('fc', [[0, '#19A2FA'], [.5, '#0085DE'], [1, '#0070C4']]), cut = [], S = [], over = [], shades = [];
  for (let j = 0; j < 3; j++) { const cp = N('clipPath', { id: 'cb' + j }, defs); cut.push(N('path', {}, cp)); }
  const cpA = N('clipPath', { id: 'ca' }, defs), cutA = [0, 1, 2].map(() => N('path', {}, cpA)), slat = (to, f) => N('path', { fill: `url(#${f})` }, to), shade = to => [[16, .07], [9, .1], [4, .14]].map(([w, o]) => N('path', { fill: 'none', stroke: '#3b2200', 'stroke-width': w, 'stroke-opacity': o }, to));
  for (let i = 0; i < 3; i++) S.push(slat(svg, 'fa')); const inlay = slat(svg, 'fc'), top1 = N('rect', { x: -999, y: -9, width: 9999 }, N('clipPath', { id: 'cc' }, defs)), under = N('g', { 'clip-path': 'url(#ca)' }, svg);
  inlay.setAttribute('clip-path', 'url(#cc)'); for (let j = 0; j < 3; j++) shades.push(shade(under)); for (let j = 0; j < 3; j++) S.push(slat(svg, 'fb'));
  for (let j = 0; j < 3; j++) { const g = N('g', { 'clip-path': `url(#cb${j})` }, svg); for (let i = 0; i < 3; i++) if ((i + j) % 2 === 0) { over.push([i, shade(g), slat(g, 'fa')]); } }
  const links = { i: $('.xf.i'), f: $('.xf.f'), p: $('.xf.p') };
  let W, H, L, small, c = { x: 0, y: 0 }, t = { x: 0, y: 0 }, cur = null, run = false, k = calm ? 1 : 0, last = 0;
  const homeP = () => small ? { x: .3, y: .46 } : { x: .5, y: .49 };
  const POS = () => small ? { i: { x: .42, y: .62 }, f: { x: .12, y: .5 }, p: { x: .4, y: .3 } } : { i: { x: .5, y: .64 }, f: { x: .33, y: .5 }, p: { x: .52, y: .33 } };
  const size = () => { const r = svg.getBoundingClientRect(); W = r.width; H = r.height; small = innerWidth <= 760; L = small ? -W * .06 : W * .345; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); aim(cur); Object.assign(c, t); draw(); };
  const aim = n => { cur = n; const q = n ? POS()[n] : homeP(), w = W - L; t.x = L + w * q.x; t.y = H * q.y; Object.entries(links).forEach(([a, e]) => e.classList.toggle('on', a === n)); if (!run) { run = true; last = performance.now(); requestAnimationFrame(loop); } };
  function draw() {
    const R = small ? W * 1.06 : W + W * .02, w = R - L, u = small ? w * .036 : w * .034, g = u * 1.57, tot = g * 2 + u, e = 1 - (1 - k) ** 3, off = (1 - e) * H;
    const A = [0, 1, 2].map(i => arm(L + i * g - off * .4 * (i + 1), R - tot + i * g - off * .4 * (i + 1), c.x - tot / 2 + i * g - off * .4 * (i + 1), c.y, 0, H, 0, u)), B = [0, 1, 2].map(i => arm(R - tot + i * g + off * .4 * (3 - i), L + i * g + off * .4 * (3 - i), c.x - tot / 2 + i * g + off * .4 * (3 - i), c.y, 0, H, 0, u));
    A.forEach((a, i) => S[i].setAttribute('d', a.full)); B.forEach((b, i) => { S[i + 3].setAttribute('d', b.full); cut[i].setAttribute('d', b.full); cutA[i].setAttribute('d', A[i].full); shades[i].forEach(q => q.setAttribute('d', b.full)); }); inlay.setAttribute('d', A[1].half);
    over.forEach(([i, sh, p]) => { const d = A[i].full; p.setAttribute('d', d); sh.forEach(q => q.setAttribute('d', d)); });
    top1.setAttribute('height', Math.max(9, 9 + c.y - g * c.y / (A[1].L.c - A[1].L.a + B[0].L.a - B[0].L.c))); // the blue ends out of sight, under the first crossing
    const mv = (c.x - L) / w; [[G[0], L, 0, R, H], [G[1], R, 0, L, H], [blue, L, 0, c.x, c.y]].forEach(([g, x1, y1, x2, y2], n) => { const s = n < 2 ? (mv - .5) * w * .9 : 0; g.setAttribute('x1', x1 + s); g.setAttribute('y1', y1); g.setAttribute('x2', x2 + s); g.setAttribute('y2', y2); });
    // fields run along the middle slats, the arms cover the seam
    const f = v => v.toFixed(1), a = arm(L + g, R - tot + g, c.x - u / 2, c.y, 0, H, 0, u).L, b = arm(R - tot + g, L + g, c.x - u / 2, c.y, 0, H, 0, u).L, h = u / 2, sx = v => v.map((n, i) => i % 2 ? f(n) : f(n + h)).join(' ');
    const rev = s => [s[2], s[3], s[0], s[1]];
    F.i.setAttribute('d', `M${f(a.a + h)} 0C${sx(a.s1)} ${f(c.x)} ${f(c.y)}C${sx(rev(b.s1))} ${f(b.a + h)} 0Z`);
    F.f.setAttribute('d', `M${f(b.a + h)} 0C${sx(b.s1)} ${f(c.x)} ${f(c.y)}C${sx(a.s2)} ${f(a.b + h)} ${f(H)}H${f(W + 9)}V0Z`);
    F.p.setAttribute('d', `M${f(a.b + h)} ${f(H)}C${sx(rev(a.s2))} ${f(c.x)} ${f(c.y)}C${sx(b.s2)} ${f(b.b + h)} ${f(H)}Z`);
    const y0 = small ? stage.clientHeight - H : 0, put = (e, x, y, w1, ax, ay) => { e.style.setProperty('--w', '300px'); const s = w1 / 300, hh = e.offsetHeight; e.style.transform = `translate(${f(x - ax * w1)}px,${f(y0 + y - ay * hh * s)}px) scale(${s.toFixed(4)})`; };
    const topH = c.y, botH = H - c.y, rW = W - c.x; Object.values(links).forEach(e => { e.style.opacity = k > .8 ? 1 : 0; });
    put(links.i, c.x + (small ? w * .06 : 0), topH * (small ? .06 : .055), Math.min(w * (small ? .43 : .33), topH * (small ? .62 : .78)), .5, 0);
    put(links.f, small ? W - 12 : W - Math.max(20, W * .018), c.y, Math.min(rW * (small ? .62 : .54), H * .44), 1, .5);
    put(links.p, c.x + (small ? w * .06 : 0), H - (small ? 14 : 22), Math.min(w * (small ? .42 : .3), botH * (small ? .6 : .62)), .5, 1);
  }
  function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (k < 1) k = Math.min(1, k + dt / .8); const m = calm ? 1 : 1 - Math.exp(-6.5 * dt); c.x += (t.x - c.x) * m; c.y += (t.y - c.y) * m; draw(); if (k < 1 || Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > .3) requestAnimationFrame(loop); else { Object.assign(c, t); draw(); run = false; } }
  Object.entries(links).forEach(([n, e]) => { e.addEventListener('focus', () => aim(n)); e.addEventListener('blur', () => aim(null)); });
  Object.entries(F).forEach(([n, p]) => { p.style.cursor = 'pointer'; p.addEventListener('click', () => links[n].click()); });
  if (matchMedia('(hover:hover)').matches) { stage.addEventListener('pointermove', e => { const l = e.target.closest('.xf'), n = Object.keys(links).find(q => links[q] === l || F[q] === e.target) || (e.target.closest('.xh') || e.target === svg || e.target === stage ? null : cur); if (n !== cur) aim(n); }); stage.addEventListener('pointerleave', () => aim(null)); }
  else if (!calm) { let q = ''; addEventListener('scroll', () => { const r = svg.getBoundingClientRect(), v = (innerHeight * .62 - r.top) / r.height, n = v < .52 || v > 1.7 ? null : v < .78 ? 'i' : v < 1.06 ? 'f' : 'p'; if (n !== q) { q = n; aim(n); } }, { passive: true }); }
  size(); addEventListener('resize', size); $$('img', stage).forEach(im => { if (!im.complete) im.onload = draw; }); document.fonts && document.fonts.ready.then(draw);
}

/* age gate */
const gate = $('.gate');
if (gate && store.get('allex18') !== '1') {
  gate.showModal(); gate.addEventListener('cancel', e => e.preventDefault());
  $('.yes', gate).onclick = () => { store.set('allex18', '1'); gate.close(); };
  $('.no', gate).onclick = () => { $('.ask', gate).hidden = true; $('.stopm', gate).hidden = false; $('.back', gate).focus(); };
  $('.back', gate).onclick = () => { $('.ask', gate).hidden = false; $('.stopm', gate).hidden = true; $('.yes', gate).focus(); };
}
/* menu */
const menu = $('.menu'); $$('[data-menu]').forEach(b => { b.onclick = () => menu.showModal(); }); $('.x', menu).onclick = () => menu.close(); menu.addEventListener('click', e => { if (e.target.closest('a')) menu.close(); });

/* double */
const sw = $$('.sw button'); sw.forEach((b, i) => { b.onclick = () => { sw.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.pairx').forEach((p, j) => { p.hidden = j !== i; }); }; });

/* video on request only */
$$('.vid[data-yt]').forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.button) return; e.preventDefault(); const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.title = a.dataset.t; const d = document.createElement('div'); d.className = a.className + ' live'; d.append(f); a.replaceWith(d); f.focus(); }));

/* dossier: the picture follows the facts */
const views = $$('.stage .v');
if (views.length) {
  const th = $$('.th button'), show = i => { views.forEach((v, j) => { v.classList.toggle('on', i === j); v.tabIndex = i === j ? 0 : -1; }); th.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
  th.forEach((b, i) => { b.onclick = () => show(i); }); show(0);
  if (innerWidth > 760) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(+e.target.dataset.view); }), { rootMargin: '-45% 0px -50% 0px' }); $$('[data-view]').forEach(s => io.observe(s)); }
  const zoom = $('.zoom'), im = $('img', zoom); let at = 0; const z = i => { at = (i + views.length) % views.length; const s = $('img', views[at]); im.src = s.currentSrc || s.src; im.alt = s.alt; };
  views.forEach((v, i) => { v.onclick = () => { z(i); zoom.showModal(); }; }); $('.z1', zoom).onclick = () => zoom.close(); $('.z2', zoom).onclick = () => z(at - 1); $('.z3', zoom).onclick = () => z(at + 1);
  zoom.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') z(at - 1); if (e.key === 'ArrowRight') z(at + 1); });
}

/* questions */
const q = $('#q'), norm = s => s.toLowerCase().replace(/ё/g, 'е');
if (q) {
  const items = $$('.fq details'), cnt = $('.count');
  const run = () => { const w = norm(q.value.trim()).split(/\s+/).filter(Boolean); let n = 0; items.forEach(d => { const ok = w.every(x => norm(d.textContent).includes(x)); d.hidden = !ok; if (ok && ++n === 1 && w.length) d.open = true; }); $$('.fq').forEach(s => { s.hidden = !$('details:not([hidden])', s); }); $('.none').hidden = n > 0; cnt.textContent = w.length ? `Найдено: ${n}` : `Вопросов: ${items.length}`; $$('.tags button').forEach(b => b.setAttribute('aria-pressed', norm(b.textContent) === norm(q.value))); };
  q.oninput = run; $$('.tags button').forEach(b => { b.onclick = () => { q.value = q.value === b.textContent ? '' : b.textContent; run(); }; }); $('.reset').onclick = () => { q.value = ''; run(); q.focus(); };
}
/* library */
const lib = $$('.dl a[data-p]');
if (lib.length) {
  const pv = $('.pv img'), f = $('#dq'), bs = $$('[data-f]'); let k = 'all'; const see = a => { lib.forEach(x => x.classList.toggle('on', x === a)); pv.src = a.dataset.img; pv.alt = 'Первая страница, ' + $('b', a).textContent; };
  lib.forEach(a => { a.addEventListener('pointerenter', () => see(a)); a.addEventListener('focus', () => see(a)); }); see(lib[0]);
  const run = () => { let n = 0; lib.forEach(a => { const ok = (k === 'all' || a.dataset.p.split(' ').includes(k)) && norm(a.textContent).includes(norm(f.value.trim())); a.parentElement.hidden = !ok; if (ok && ++n === 1) see(a); }); $$('.gd').forEach(g => { g.hidden = !$('li:not([hidden])', g); }); $('.count').textContent = n ? `Документов: ${n}` : 'Ничего не найдено. Попробуйте другое название или выберите все формулы.'; };
  bs.forEach(b => { b.onclick = () => { k = b.dataset.f; bs.forEach(x => x.setAttribute('aria-pressed', x === b)); run(); }; }); f.oninput = run;
}
/* comparison on a phone */
const sel = $$('.pks select');
if (sel.length) {
  const run = c => { if (sel[0].value === sel[1].value) { const o = sel[c ? 0 : 1]; o.selectedIndex = [0, 1, 2].find(i => o.options[i].value !== sel[c].value); } const v = sel.map(s => s.value); $$('.cmp td').forEach(td => { td.classList.toggle('on', v.includes(td.dataset.k)); td.style.order = v.indexOf(td.dataset.k); }); $$('.pks img').forEach((im, i) => { im.src = im.dataset.src.replace('*', v[i]); im.alt = sel[i].selectedOptions[0].text; }); };
  sel.forEach((s, i) => { s.onchange = () => run(i); }); run(1);
}
