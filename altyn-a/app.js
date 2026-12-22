/* ALTYN SIAM, the walk. Rendered frames follow the scroll, stops hold the goods, the list and the sheet work without the walk. */
(() => {
  const D = window.SHOP, W = window.WALK, M = window.SIZES, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const adult = { get: () => { try { return sessionStorage.as18 === '1' } catch { return window._18 } }, set: () => { window._18 = true; try { sessionStorage.as18 = '1' } catch { } } };
  const wa = p => 'https://wa.me/77015803827?text=' + encodeURIComponent('Здравствуйте. Хочу заказать: ' + p.name + (p.code ? ', код ' + p.code : ''));

  /* ---- the walk ---- */
  const track = $('#walk'), stage = $('.stage'), cv = $('.stage canvas'), g = cv.getContext('2d', { alpha: false }), stops = $$('.stop');
  const HOLD = .3, DOOR = .22, lite = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '');
  let asp, F, hi, dir, sh, sw, seg, cur = -1, want = -1, face = 1, avif = true, moving = null, shown = null, awake = false, last = 0;
  const N = W.intro + 6 * W.step, fr = u => u < 0 ? (u + 1) * W.intro : W.intro + u * W.step;
  const end = () => adult.get() ? 7 : 6.5;
  const uAt = t => { t = Math.max(0, Math.min(end(), t)); const k = Math.floor(t), f = Math.min(1, (t - k) / (1 - HOLD)); if (t >= 7) return 6; if (k === 6 && !adult.get()) return 5 + DOOR * Math.min(1, (t - 6) / .35); return k - 1 + f };
  const tOf = k => k === 6 && !adult.get() ? 6.45 : k + 1 - HOLD * .5;
  const y0 = () => track.getBoundingClientRect().top + scrollY - head;
  let head = 0;

  const pick = () => {
    const a = stage.clientWidth / stage.clientHeight > 1.02 ? 'land' : 'port'; if (a === asp) return false;
    asp = a; dir = `walk/${a}/`; F = Array.from({ length: N + 1 }, () => ({ s: 0 })); hi = Array.from({ length: 7 }, () => ({ s: 0 })); stage.dataset.a = a; queue = null; return true;
  };
  const size = () => {
    head = $('.top').offsetHeight; document.documentElement.style.setProperty('--head', head + 'px');
    sw = stage.clientWidth; sh = stage.clientHeight; seg = sh * 1.1; track.style.height = seg * end() + sh + 'px';
    const fresh = pick(), k = Math.min(devicePixelRatio || 1, asp === 'port' ? 2.5 : 2); cv.width = Math.round(sw * k); cv.height = Math.round(sh * k); place(); if (fresh) { fetchHi(-1); boot && pump() } wake();
  };
  /* cover fit, one transform for the picture and for the buttons over the goods */
  const fit = () => { const [w, h] = W[asp].size, k = Math.max(sw / w, sh / h), fx = asp === 'land' ? .5 : .5, fy = asp === 'land' ? .62 : .5; return [(sw - w * k) * fx, (sh - h * k) * fy, w * k, h * k] };
  const place = () => {
    const [x, y, w, h] = fit(); stops.forEach(s => $$('.hot', s).forEach(a => { const b = W[asp].box[a.dataset.i]; if (!b) return; Object.assign(a.style, { left: x + b[0] * w + 'px', top: y + b[1] * h + 'px', width: b[2] * w + 'px', height: b[3] * h + 'px', zIndex: Math.round((b[1] + b[3]) * 100) }) }));
  };
  const get = async (o, url) => { if (o.s) return; o.s = 1; try { const r = await fetch(url); if (!r.ok) throw 0; o.b = await r.blob(); o.s = 2 } catch { o.s = 0; o.f = (o.f || 0) + 1; if (o.f > 2) o.s = -1 } wake() };
  const fetchHi = k => { if (k < 0) return; if (k === 6 && !adult.get()) return; if (hi[k]) get(hi[k], `${dir}stop${k}.${avif ? 'avif' : 'webp'}`) };
  /* every eighth frame for the whole way, all frames only around the visitor */
  let queue, busy = 0, boot = false;
  const pump = () => {
    if (still || lite || !avif) return;
    if (!queue) { queue = []; const seen = new Set(), lim = adult.get() ? N : Math.ceil(fr(5 + DOOR)); for (const s of [8, 4, 2, 1]) for (let i = 0; i <= lim; i += s) if (!seen.has(i)) { seen.add(i); queue.push([i, s]) } }
    while (busy < 6 && queue.length) {
      const c = fr(want), far = asp === 'port' ? 32 : 58; let b = -1, bs = 1e9; for (let j = 0; j < queue.length; j++) { const [i, s] = queue[j], d = (i - c) * face; if (s < 8 && Math.abs(d) > far) continue; const v = (d < -2 ? 40 - d : d)  + (s === 8 ? -30 : s === 4 ? -8 : 0); if (v < bs) { bs = v; b = j } }
      if (b < 0) return;
      const [i] = queue.splice(b, 1)[0]; busy++; get(F[i], `${dir}${String(i).padStart(3, '0')}.avif`).then(() => { busy--; pump() });
    }
  };
  /* decode near the camera only, drop the rest */
  let dec = 0; const KEEP = 11;
  const decode = (o) => { if (o.s !== 2 || o.d || o.m || dec > 3) return; o.d = 1; dec++; const src = o; createImageBitmap(o.b).then(m => { dec--; src.d = 0; src.m = m; wake() }, () => { dec--; src.d = 0; src.s = -1 }) };
  const tidy = c => { F.forEach((o, i) => { if (o.m && Math.abs(i - c) > KEEP + 3) { o.m.close(); o.m = null } }); hi.forEach((o, i) => { if (o.m && Math.abs(i - cur) > 1.2) { o.m.close(); o.m = null } }) };
  let drawn = '';
  const draw = () => {
    const c = fr(cur), n = Math.round(c), k = Math.round(cur); tidy(n); cv.classList.toggle('on', cur > -.995 && !!drawn);
    for (let d = 0; d <= KEEP; d++) { if (F[n + d * face]) decode(F[n + d * face]); if (d < 5 && F[n - d * face]) decode(F[n - d * face]) }
    if (k >= 0) { fetchHi(k); if (hi[k]) decode(hi[k]); if (hi[k + 1] && Math.abs(cur - k) < .01) fetchHi(k + 1) }
    let m = null, id = '';
    if (k >= 0 && Math.abs(cur - k) < .012 && hi[k]?.m) { m = hi[k].m; id = 'h' + k }
    else {
      let b = -1; for (let d = 0; d < 40; d++) { if (F[n - d]?.m) { b = n - d; break } if (F[n + d]?.m) { b = n + d; break } }
      const lone = still || lite || !avif || F.every(o => !o.m); if (b >= 0 && !(lone)) { m = F[b].m; id = 'f' + b } else { const j = hi.findIndex((o, i) => o.m && Math.abs(i - cur) < 1.01 && Math.abs(i - cur) <= .5); if (j >= 0) { m = hi[j].m; id = 'h' + j } }
    }
    if (!m || (id + cv.width + asp) === drawn) return; drawn = id + cv.width + asp; const k2 = cv.width / sw, [x, y, w, h] = fit(); g.imageSmoothingQuality = 'high'; g.drawImage(m, x * k2, y * k2, w * k2, h * k2); if (cur > -.995) cv.classList.add('on');
  };
  const label = () => {
    const door = !adult.get() && cur > 5 + DOOR * .9, k = door ? 6 : Math.round(cur), on = cur < -.86 ? -1 : door || (k >= 0 && Math.abs(cur - k) < .03) ? k : null; if (on === shown) return; shown = on;
    stops.forEach(s => { const v = +s.dataset.k === on; s.classList.toggle('on', v); s.inert = !v }); mark();
  };
  const idx = $$('.dep a[data-k]');
  const mark = () => { const inWalk = scrollY < y0() + seg * end() + sh * .5, k = inWalk && cur > -.5 ? (!adult.get() && cur > 5.1 ? 6 : Math.round(cur)) : -1; idx.forEach(a => { const on = +a.dataset.k === k; if (on === a.classList.contains('on')) return; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) { const s = a.parentElement; if (s.scrollWidth > s.clientWidth + 2) s.scrollTo({ left: a.offsetLeft - 40, behavior: still ? 'auto' : 'smooth' }) } }) };
  const tick = t => {
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    if (moving) { const q = Math.min(1, (t - moving.t) / moving.d), e = .5 - Math.cos(Math.PI * q) / 2; scrollTo(0, moving.a + (moving.b - moving.a) * e); if (q >= 1) { const f = moving.f; moving = null; f && f() } }
    want = uAt((scrollY - y0()) / seg); if (still || lite || !avif) want = !adult.get() && want > 5.05 ? 5 + DOOR : Math.round(want);
    if (want !== cur) { face = want > cur ? 1 : -1; boot && pump() }
    if (still || lite || !avif) cur = want; else { cur += (want - cur) * (1 - Math.exp(-dt * 11)); if (Math.abs(want - cur) < .0012) cur = want }
    draw(); label();
    if (cur !== want || moving || dec) requestAnimationFrame(tick); else awake = false;
  };
  const wake = () => { if (awake) return; awake = true; last = performance.now(); requestAnimationFrame(tick) };
  const stop = () => { moving = null };
  const go = (k, quick) => {
    const b = y0() + (k < 0 ? 0 : tOf(k)) * seg, rooms = Math.abs(k - cur), a0 = Math.max(0, Math.round(Math.min(fr(cur), fr(k)))), a1 = Math.round(Math.max(fr(cur), fr(k))); let ok = 0; for (let i = a0; i <= a1; i++) if (F[i]?.s === 2) ok++;
    const near = scrollY < y0() + seg * end() + sh * .6;
    if (still || lite || quick || !avif || !near || ok < (a1 - a0) * .4) { stop(); scrollTo({ top: b, behavior: 'instant' }); cur = want = k === 6 && !adult.get() ? 5 + DOOR : k; drawn = ''; fetchHi(k); wake() }
    else { moving = { t: performance.now(), a: scrollY, b, d: k === 6 && cur < 5.4 && cur > 5.1 ? 3000 : Math.min(4200, 700 + rooms * 950) }; wake() }
  };
  /* left between two rooms, the camera walks on to the next one by itself */
  let touch = false; for (const [e, v] of [['touchstart', true], ['touchend', false], ['touchcancel', false]]) addEventListener(e, () => { touch = v; if (!v) rest() }, { passive: true });
  let idle, opening = false; const rest = () => { clearTimeout(idle); if (still || lite || moving || opening) return; idle = setTimeout(() => { if (moving || touch || $('dialog[open]')) return; const t = (scrollY - y0()) / seg; if (t <= .04 || t >= end() - .02) return; const k = Math.floor(t), f = t - k; if (k > 5 && !adult.get()) return; if (f >= 1 - HOLD || f < .03) return; const to = face > 0 ? k + 1 - HOLD * .7 : Math.max(0, k - HOLD * .3); moving = { t: performance.now(), a: scrollY, b: y0() + to * seg, d: 500 + Math.abs(to - t) * 1300 }; wake() }, 420) };
  addEventListener('scroll', () => { wake(); mark(); rest() }, { passive: true });
  for (const e of ['wheel', 'touchstart', 'pointerdown']) addEventListener(e, stop, { passive: true });
  let rs, rw = innerWidth; const fine = matchMedia('(hover:hover)').matches;
  addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (innerWidth === rw && !fine) return; rw = innerWidth; const k = shown, near = scrollY < y0() + seg * end() + sh * .5; size(); if (near && k !== null) go(k, true) }, 120) });
  document.addEventListener('click', e => { const a = e.target.closest('[data-k]'); if (a && a.matches('a,button')) { e.preventDefault(); const k = +a.dataset.k; history.replaceState(null, '', k < 0 ? location.pathname + location.search : '#' + D.depts[k].id); go(k) } });
  addEventListener('keydown', e => { if ($('dialog[open]') || e.target.matches('input')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const c = cur > 5.1 && !adult.get() ? 6 : Math.round(cur), k = Math.max(-1, Math.min(6, c + (e.key === 'ArrowRight' ? 1 : -1))); go(k) } });
  /* pointing at a jar lights its name and the other way round */
  for (const [ev, on] of [['pointerover', 1], ['pointerout', 0], ['focusin', 1], ['focusout', 0]]) stage.addEventListener(ev, e => { const a = e.target.closest('[data-i]'); if (a) $$(`[data-i="${a.dataset.i}"]`, stage).forEach(x => x.classList.toggle('lit', !!on)) });

  /* ---- 18+ ---- */
  const open18 = () => { if (!adult.get()) return; document.documentElement.classList.add('adult'); $$('template[data-18]').forEach(t => { t.previousElementSibling.replaceWith(t.content.cloneNode(true)); t.remove() }); queue = null; if (sh) { track.style.height = seg * end() + sh + 'px'; shown = ''; place(); pump(); wake() } };
  document.addEventListener('click', e => { const b = e.target.closest('[data-yes]'); if (!b) return; const inStage = b.closest('.stage'), sec = b.closest('section[id]')?.id; adult.set(); open18(); list(); if (pv.open) show(id); else if (inStage) { opening = true; scrollTo({ top: y0() + (6 + DOOR * (1 - HOLD)) * seg, behavior: 'instant' }); cur = 5 + DOOR; fetchHi(6); const t0 = performance.now(), a = Math.floor(fr(5 + DOOR)), wait = () => { let n = 0; for (let i = a; i <= N; i++) if (F[i].s === 2) n++; n > (N - a) * .7 || still || lite || !avif || performance.now() - t0 > 3500 ? (opening = false, go(6)) : setTimeout(wait, 60) }; want = 5 + DOOR; pump(); wait() } else if (sec) document.getElementById(sec).scrollIntoView() });

  /* ---- sheet ---- */
  const pv = $('#pv'), pic = $('.pic img', pv), txt = $('.pt', pv); let id = null, deep = false;
  const show = i => {
    const p = D.items[i], d = D.depts.find(x => x.id === p.d), shut = p.d === 'allex' && !adult.get(); id = i;
    pic.hidden = shut; shut ? pic.removeAttribute('src') : pic.src = `goods/${i}.webp`; pic.alt = p.name;[pic.width, pic.height] = M[i]; $('.pic', pv).style.backgroundImage = `url(walk/plate-${p.d}.webp)`;
    const L = d.items, at = L.indexOf(i), pr = D.items[L[(at + L.length - 1) % L.length]], nx = D.items[L[(at + 1) % L.length]];
    txt.innerHTML = shut ? `<h2>Раздел для взрослых</h2><p class="sub">Эти формулы только для тех, кому исполнилось 18 лет.</p><button class="go" data-yes>Мне есть 18, показать</button>` :
      `<h2>${esc(p.name)}</h2><p class="sub">${esc(p.short)}</p>
      <div class="acts"><a class="go" href="${wa(p)}" target="_blank" rel="noopener">Заказать в WhatsApp</a>${p.kaspi ? `<a class="go two" href="${p.kaspi}" target="_blank" rel="noopener">Купить на Kaspi</a><a class="go two" href="${p.ozon}" target="_blank" rel="noopener">Купить на Ozon</a>` : ''}</div>${p.kaspi ? '<h3>Состав</h3>' : ''}<p>${esc(p.desc)}</p>
      <h3>Как пользоваться</h3><p>${esc(p.use)}</p><p class="q">${esc(p.note)}</p>${p.warn ? `<p class="q">Не является лекарственным средством.${p.kaspi ? ' 18+. Имеются противопоказания.' : ''}</p>` : ''}
      ${p.code || p.sgr ? `<dl>${p.code ? `<dt>Код</dt><dd>${p.code}</dd>` : ''}${p.sgr ? `<dt>СГР</dt><dd>${p.sgr}</dd><dt>Изготовитель</dt><dd>${esc(p.maker)}</dd>` : ''}</dl>` : ''}
      ${L.length > 1 ? `<nav class="pn" aria-label="Соседние товары"><a href="#${pr.id}"><small>Предыдущий товар</small>${esc(pr.t)}</a><a href="#${nx.id}"><small>Следующий товар</small>${esc(nx.t)}</a></nav>` : ''}`;
    document.title = (shut ? 'Раздел для взрослых' : p.name) + ', ALTYN SIAM'; if (!pv.open) pv.showModal(); $('.sheet', pv).scrollTop = 0; pv.scrollTop = 0;
  };
  const title = document.title;
  const route = first => {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase(), k = D.depts.findIndex(d => d.id === h);
    if (D.items[h]) { if (first) { deep = true; const r = D.depts.findIndex(d => d.id === D.items[h].d); go(r, true) } show(h); return }
    if (pv.open) { quiet = true; pv.close() }
    if (k >= 0) go(k, first); else if (h === 'top') go(-1, true); else if (h) { stop(); document.getElementById(h)?.scrollIntoView({ behavior: 'instant' }) }
  };
  let quiet = false;
  pv.addEventListener('close', () => { document.title = title; if (!quiet && D.items[location.hash.slice(1).toLowerCase()]) history.replaceState(null, '', location.pathname + location.search + (deep ? '#' + D.items[id].d : '')); quiet = deep = false });
  $('.x', pv).onclick = () => pv.close(); pv.addEventListener('click', e => { if (e.target === pv) pv.close() });
  addEventListener('keydown', e => { if (!pv.open || !/Arrow(Left|Right)/.test(e.key)) return; const L = D.depts.flatMap(d => d.items), n = L[(L.indexOf(id) + (e.key === 'ArrowRight' ? 1 : L.length - 1)) % L.length]; location.replace('#' + n) });

  /* ---- the list ---- */
  const q = $('#q'), rows = $$('#all .row'), none = $('#all .none'), eye = $('.eye img'), eyeN = $('.eye p');
  const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9%]+/g, ' ');
  const hay = Object.fromEntries(Object.values(D.items).map(p => [p.id, norm([p.name, p.t, p.s, p.short, p.code || '', D.depts.find(d => d.id === p.d).name, p.desc].join(' '))]));
  const list = () => {
    const w = norm(q.value).trim().split(' ').filter(Boolean).map(x => x.length > 5 ? x.slice(0, -2) : x.length > 4 ? x.slice(0, -1) : x); let n = 0;
    rows.forEach(r => { const i = r.dataset.p, ok = w.every(x => hay[i].includes(x)); r.hidden = !ok; if (ok) n++; const im = $('img', r); if (im && im.dataset.s && adult.get()) { im.src = im.dataset.s; delete im.dataset.s } });
    $$('#all .grp').forEach(s => s.hidden = !$('.row:not([hidden])', s)); none.hidden = n > 0; if (!n) $('a', none).href = 'https://wa.me/77015803827?text=' + encodeURIComponent('Здравствуйте. Ищу: ' + q.value);
  };
  q.addEventListener('input', () => { list(); const y = $('#all').offsetTop - head; if (scrollY > y + 10) scrollTo({ top: y, behavior: 'instant' }) });
  $('#all form').addEventListener('submit', e => { e.preventDefault(); const r = rows.find(r => !r.hidden); if (r) location.hash = r.dataset.p });
  const look = r => { const i = r.dataset.p; if (D.items[i].d === 'allex' && !adult.get()) return; eye.src = `goods/${i}.webp`;[eye.width, eye.height] = M[i]; eyeN.textContent = D.items[i].short; eye.parentElement.style.backgroundImage = `url(walk/plate-${D.items[i].d}.webp)` };
  if (matchMedia('(hover:hover) and (min-width:1000px)').matches) { rows.forEach(r => { r.addEventListener('pointerenter', () => look(r)); r.addEventListener('focus', () => look(r)) }); new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); if (!eye.getAttribute('src')) look(rows[0]) } }, { rootMargin: '300px' }).observe($('#all')) }

  /* ---- start ---- */
  const probe = () => new Promise(r => { const i = new Image; i.onload = () => r(i.width > 0); i.onerror = () => r(false); i.src = 'data:image/avif;base64,' + W.probe });
  if ('scrollRestoration' in history && location.hash) history.scrollRestoration = 'manual';
  size(); open18(); if (adult.get()) list();
  probe().then(ok => { avif = ok; hi.forEach(o => { if (o.s < 0) o.s = 0 }); wake(); const begin = () => setTimeout(() => { boot = true; pump() }, 300); if (document.readyState === 'complete') begin(); else addEventListener('load', begin) });
  addEventListener('hashchange', () => route(false)); if (location.hash) route(true);
  document.fonts?.ready.then(() => { const h = $('.top').offsetHeight; if (h !== head) size() });
  window._walk = { go, state: () => ({ cur, want, loaded: F.filter(o => o.s === 2).length, n: N + 1, asp, drawn }) };
})();
