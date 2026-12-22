const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

/* age gate */
const gate = $('.gate');
if (gate && store.get('allex18') !== '1') {
  gate.showModal(); gate.addEventListener('cancel', e => e.preventDefault());
  $('.yes', gate).onclick = () => { store.set('allex18', '1'); gate.close(); };
  $('.no', gate).onclick = () => { $('.ask', gate).hidden = true; $('.stopm', gate).hidden = false; $('.back', gate).focus(); };
  $('.back', gate).onclick = () => { $('.ask', gate).hidden = false; $('.stopm', gate).hidden = true; $('.yes', gate).focus(); };
}

/* menu */
const menu = $('.menu');
$$('[data-menu]').forEach(b => { b.onclick = () => menu.showModal(); });
$('.x', menu).onclick = () => menu.close();
menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a')) menu.close(); });
$('.mot').onclick = () => { store.set('allexStill', root.classList.contains('flat') ? '0' : '1'); location.reload(); };
if (root.classList.contains('flat')) $('.mot').textContent = 'Включить движение';

/* header gets its own ground once text runs under it */
const top_ = $('.top'), solidFrom = $('.s-drift') || $('.lead'), foot = $('.foot:not(.flat)');
// words belong to their stop: they come in when the camera has arrived and go as it leaves
const moving = !root.classList.contains('flat') && $('#cosmos'), holds = moving ? $$('.stop .hold') : [], under = moving ? $$('.foot:not(.flat) > div > *') : [];
const buyRow = moving && $('.end-buy .row');
const lim = v => Math.max(0, Math.min(1, v));
const onScroll = () => { const vh = innerHeight;
  for (const e of holds) { const r = e.parentElement.getBoundingClientRect(); e.style.opacity = r.top > 0 ? lim(1.25 - r.top / (vh * .34)) : r.bottom < vh ? lim(1 - (vh - r.bottom) / (vh * .1)) : 1; }
  if (buyRow) { const r = buyRow.parentElement.getBoundingClientRect(); buyRow.style.opacity = lim((r.bottom - vh * .66) / (vh * .18)); }
  for (const e of under) e.style.opacity = lim((e.getBoundingClientRect().top - 14) / 58);
  const s = solidFrom ? solidFrom.getBoundingClientRect() : { top: 0, bottom: 0 }; const inLead = solidFrom && solidFrom.classList.contains('lead'); top_.classList.toggle('solid', inLead ? s.bottom < 140 : s.top < 70 && !(foot && foot.getBoundingClientRect().top < 40)); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* the universe loads after the page is readable */
const cv = $('#cosmos');
if (cv && !root.classList.contains('flat')) {
  // until the engine is ready the still picture follows the stops, so words and picture never disagree
  const pic = $('.sky picture');
  const follow = () => {
    if (root.classList.contains('gl')) { removeEventListener('scroll', follow); return; }
    const s = $$('[data-stop]').find(x => { const b = x.getBoundingClientRect(); return b.top < innerHeight * .6 && b.bottom > innerHeight * .4; }), n = s && $('.still img', s);
    if (n && $('img', pic).src !== n.src) { $('source', pic).srcset = $('source', s).srcset; $('img', pic).src = n.src; }
  };
  addEventListener('scroll', follow, { passive: true });
  const go = () => import(cv.dataset.src).catch(() => root.classList.add('flat'));
  const soon = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 900 }) : setTimeout(go, 200));
  if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
}
const route = $$('.route a'), rail = $('.route');
addEventListener('cosmos:at', e => { if (rail) rail.classList.toggle('off', e.detail === 'drift' || e.detail === 'end'); route.forEach(a => { if (a.dataset.at === e.detail) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); });

/* choice and pairs */
const goals = $$('.goals button');
const pick = b => { goals.forEach(x => x.setAttribute('aria-pressed', x === b)); $('.answer p').textContent = b.dataset.t; $$('.answer a').forEach(a => { a.hidden = !b.dataset.k.split(' ').includes(a.dataset.k); }); dispatchEvent(new CustomEvent('cosmos:pick', { detail: b.dataset.e.split(' ') })); };
goals.forEach(b => { b.onclick = () => pick(b); });
const pairs = $$('.pairs button');
pairs.forEach((b, i) => { b.onclick = () => { pairs.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.pair').forEach((p, j) => { p.hidden = j !== i; }); dispatchEvent(new CustomEvent('cosmos:pair', { detail: b.dataset.e.split(' ') })); }; });
if (goals[0]) { const f = () => { if (scrollY > innerHeight * 2) { pick($('.goals [aria-pressed=true]') || goals[0]); removeEventListener('scroll', f); } }; addEventListener('scroll', f, { passive: true }); }

/* composition wheel */
$$('.orb').forEach(o => {
  const bs = $$('button', o), ds = $$('.det [data-i]'), n = bs.length; let turn = 0, cur = 0;
  const rad = () => o.style.setProperty('--rad', $('.turn', o).offsetWidth / 2 + 'px'); rad(); addEventListener('resize', rad);
  bs.forEach((b, i) => { b.onclick = () => { let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n; turn -= d * 360 / n; cur = i; o.style.setProperty('--r', turn + 'deg'); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); ds.forEach((x, j) => { x.hidden = j !== i; }); }; });
});

/* video on request only */
$$('.vid[data-yt]').forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.button) return; e.preventDefault(); const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.title = a.dataset.t; const d = document.createElement('div'); d.className = a.className; d.append(f); a.replaceWith(d); f.focus(); }));

/* gallery zoom */
const zoom = $('.zoom');
if (zoom) {
  const g = $$('.gal button'), im = $('img', zoom); let at = 0; const show = i => { at = (i + g.length) % g.length; im.src = $('img', g[at]).src; im.alt = $('img', g[at]).alt; };
  g.forEach((b, i) => { b.onclick = () => { show(i); zoom.showModal(); }; }); $('.x', zoom).onclick = () => zoom.close(); $('.pv', zoom).onclick = () => show(at - 1); $('.nx', zoom).onclick = () => show(at + 1);
  zoom.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
}

/* questions: search and quick words */
const q = $('#q');
if (q) {
  const items = $$('.faq details'), none = $('.none'), cnt = $('.count'), norm = s => s.toLowerCase().replace(/ё/g, 'е');
  const run = () => { const w = norm(q.value.trim()).split(/\s+/).filter(Boolean); let n = 0; items.forEach(d => { const ok = w.every(x => norm(d.textContent + ' ' + (d.dataset.s || '')).includes(x)); d.hidden = !ok; if (ok) n++; if (w.length && ok && n === 1) d.open = true; }); $$('.faq section').forEach(s => { s.hidden = !$('details:not([hidden])', s); }); none.hidden = n > 0; cnt.textContent = w.length ? `Найдено: ${n}` : `Вопросов: ${items.length}`; $$('.tags button').forEach(b => b.setAttribute('aria-pressed', norm(b.textContent) === norm(q.value))); };
  q.oninput = run; $$('.tags button').forEach(b => { b.onclick = () => { q.value = q.value === b.textContent ? '' : b.textContent; run(); }; }); $('.reset').onclick = () => { q.value = ''; run(); q.focus(); };
}

/* library filter */
const lib = $$('.lib .scan');
if (lib.length) {
  const f = $('#dq'), bs = $$('[data-f]'); let k = 'all'; const norm = s => s.toLowerCase();
  const run = () => { let n = 0; lib.forEach(a => { const ok = (k === 'all' || a.dataset.p.split(' ').includes(k)) && norm(a.textContent).includes(norm(f.value.trim())); a.hidden = !ok; if (ok) n++; }); $$('.g-doc').forEach(g => { g.hidden = !$('.scan:not([hidden])', g); }); $('.dcount').textContent = n ? `Документов: ${n}` : 'Ничего не найдено. Попробуйте другое название или выберите все формулы.'; };
  bs.forEach(b => { b.onclick = () => { k = b.dataset.f; bs.forEach(x => x.setAttribute('aria-pressed', x === b)); run(); }; }); f.oninput = run;
}

/* comparison on a phone: two columns at a time */
const sel = $$('.pickers select');
if (sel.length) {
  const run = c => { if (sel[0].value === sel[1].value) { const o = sel[c ? 0 : 1]; o.selectedIndex = [0, 1, 2].find(i => o.options[i].value !== sel[c].value); } const v = sel.map(s => s.value); $$('.cmp td').forEach(td => { td.classList.toggle('on', v.includes(td.dataset.k)); td.style.order = v.indexOf(td.dataset.k); }); $$('.pickers img').forEach((im, i) => { im.src = im.dataset.src.replace('*', v[i]); im.alt = sel[i].selectedOptions[0].text; }); };
  sel.forEach((s, i) => { s.onchange = () => run(i); }); run(1);
}
