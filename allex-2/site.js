const DOCS={"forte-sheet-2026":["Презентация Форте","Сила Императора Форте, издание 24.10.2026","О формуле, состав, применение и где купить.","4 стр., PDF, 2.3 МБ"],"impegra-sheet-2026":["Презентация Impegra","Impegra, издание 24.10.2026","О формуле, состав, применение и где купить.","4 стр., PDF, 2.4 МБ"],"prostate-complex-sheet-2026":["Презентация Prostate Complex","Impegra Prostate Complex, издание 24.10.2026","О формуле, состав, применение и где купить.","4 стр., PDF, 2.4 МБ"],"double-impact-sheet-2026":["Двойной удар, Double Impact","Форте или Impegra вместе с Prostate Complex, издание 24.10.2026","Два сочетания, вопросы перед применением и официальные карточки.","4 стр., PDF, 4.0 МБ"],"forte-registration-scans":["Свидетельство о государственной регистрации","Форте, KZ.16.01.98.003.R.000208.05.23, 12.05.2023","Свидетельство и приложение с составом.","2 стр., PDF, 7.9 МБ"],"impegra-registration-scans":["Свидетельство о государственной регистрации","Impegra, KZ.16.01.98.003.R.000355.06.23, 16.06.2023","Свидетельство и приложение с составом.","2 стр., PDF, 7.9 МБ"],"prostate-complex-registration-scans":["Свидетельство о государственной регистрации","Prostate Complex, KZ.16.01.98.003.R.000166.04.23, 13.04.2023","Свидетельство и приложение с составом.","2 стр., PDF, 8.1 МБ"],"sila-trademark-full":["Товарный знак SILA IMPERATORA","SILA IMPERATORA, №56945, регистрация 31.08.2017","Полный комплект сканов. Продлён до 23.12.2036.","3 стр., PDF, 5.1 МБ"],"31f42c_91aa0fdc9e034c43841796fbd8a74e4d":["Выписка о товарном знаке «Сила Императора»","Сила Императора, №48144","Реестровая выписка по обозначению.","2 стр., PDF, 1.1 МБ"],"31f42c_4239b6d209744f05b7346f800a88673d":["Свидетельство на товарный знак №48144","Сила Императора, №48144","Первоначальное свидетельство. Читайте вместе с продлением.","1 стр., PDF, 0.5 МБ"],"31f42c_635dd0f39156415e99ca64851a96546e":["Продление товарного знака №48144","Сила Императора, №48144, до 12.05.2034","Права на обозначение продлены.","1 стр., PDF, 0.5 МБ"],"impegra-trademark-full":["Товарный знак IMPEGRA","IMPEGRA, №59139, до 06.04.2027","Полный комплект сканов. Правообладатель ТОО «Allex Respect Asia».","3 стр., PDF, 6.2 МБ"],"impegra-trademark-extract":["Выписка о товарном знаке IMPEGRA","IMPEGRA, №59139","Ранее опубликованная страница выписки.","1 стр., PDF, 1.5 МБ"],"authenticity-guide-2026":["Упаковка и оригинальность","Проверка покупки","Маркировка капсулы, проверка документов и происхождения покупки.","6 стр., PDF, 4.1 МБ"],"31f42c_568658d397b946a6a2dd91b743247ed5":["Материал правообладателя, упаковка №8","Сила Императора, упаковка №8","Исходное сообщение и сравнение конкретной упаковки.","4 стр., PDF, 6.1 МБ"],"31f42c_212e4429ff744d1aafce8f354d7fca4c":["Материал правообладателя, упаковка №10","Сила Императора, упаковка №10","Исходное сообщение и сравнение конкретной упаковки.","2 стр., PDF, 2.5 МБ"],"production-and-documents-2026":["Изготовитель и путь документов","Изготовитель","Изготовитель, регистрация, CCPIT и сведения на упаковке.","5 стр., PDF, 3.4 МБ"],"forte-ccpit-2023":["Лист CCPIT к Certificate of Free Sale","Форте, 16.02.2023","Удостоверение подлинности печати на приложенном Certificate of Free Sale.","1 стр., PDF, 1.6 МБ"],"impegra-ccpit-2022":["Лист CCPIT к Certificate of Free Sale","Impegra и Prostate Complex, 21.07.2022","Удостоверение подлинности печати на приложенном Certificate of Free Sale.","1 стр., PDF, 1.6 МБ"],"allex-respect-asia-registration":["Справка о государственной перерегистрации","ТОО «Allex Respect Asia», БИН 140540027582, 21.06.2024","Первичная регистрация 30.05.2014. Справка от 13.07.2026.","2 стр., PDF, 0.2 МБ"]},DOCURL="https://temirkhanclub.com/documents/";
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)], R = document.body.dataset.r || '';
document.documentElement.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// header wordmark shows once the big one on the home page has left
const big = $('#biglogo');
if (big) new IntersectionObserver(([x]) => document.body.classList.toggle('past', !x.isIntersecting), { rootMargin: '-70px 0px 0px' }).observe(big);

// dialogs
const open = id => { const d = $('#' + id); if (!d.open) d.showModal(); d.focus(); document.documentElement.classList.add('lock'); return d };
$$('dialog').forEach(d => {
  d.addEventListener('close', () => { document.documentElement.classList.remove('lock'); if (d.id === 'player') { $('.vb', d).textContent = ''; d.classList.remove('pic') } });
  d.addEventListener('click', ev => { if (ev.target === d || ev.target.closest('[data-close]') || (d.id === 'menu' && ev.target.closest('a'))) d.close() });
});

// mega menu
const mb = $('[data-mega]'), mg = $('#mega');
const mega = v => { mg.hidden = !v; mb.setAttribute('aria-expanded', v) };
mb.addEventListener('click', () => mega(mg.hidden));
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !mg.hidden) { mega(false); mb.focus() } });
document.addEventListener('click', ev => { if (!mg.hidden && !ev.target.closest('.hd')) mega(false) });
mg.addEventListener('click', ev => { if (ev.target.closest('a')) mega(false) });

function doc(src, file, title, meta, note, pages) {
  const d = $('#docbox'); $('img', d).src = src; $('h2', d).textContent = title; $('.lb-m', d).textContent = meta; $('.lb-n', d).textContent = note; $('.lb-p', d).textContent = pages; $('a', d).href = file; open('docbox');
}
document.addEventListener('click', ev => {
  const o = ev.target.closest('[data-open]'); if (o) { open(o.dataset.open); if (o.dataset.open === 'search') find(); return }
  const d = ev.target.closest('[data-doc]'); if (d) { const x = d.dataset; return doc(x.doc, x.file, x.title, x.meta, x.note, x.pages) }
  const k = ev.target.closest('[data-docref]')?.dataset.docref; if (k) return doc(R + 'doc/' + k + '.webp', DOCURL + k + '.pdf', ...DOCS[k]);
  const v = ev.target.closest('[data-yt]'); if (v) {
    const f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0&playsinline=1'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.title = v.getAttribute('aria-label');
    const d = open('player'); d.classList.toggle('wide', v.classList.contains('wide')); $('.vb', d).replaceChildren(f); return;
  }
  const z = ev.target.closest('[data-zoom]'); if (z) { const i = new Image(); i.src = z.dataset.zoom; i.alt = $('img', z).alt; const d = open('player'); d.classList.add('pic'); $('.vb', d).replaceChildren(i) }
});

// tabs, the star behind turns one notch per choice
$$('[role=tablist]').forEach(l => {
  const b = $$('[role=tab]', l), st = l.closest('section').querySelector('.gl-star');
  const pick = (i, f) => { b.forEach((x, j) => { x.setAttribute('aria-selected', i === j); x.tabIndex = i === j ? 0 : -1; $('#' + x.getAttribute('aria-controls')).classList.toggle('on', i === j) }); if (st) st.style.transform = `rotate(${i * 12}deg)`; if (f) b[i].focus() };
  b.forEach((x, i) => { x.addEventListener('click', () => pick(i)); x.addEventListener('keydown', ev => { const s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key]; if (s) { ev.preventDefault(); pick((i + s + b.length) % b.length, 1) } }) });
});

// sideways rows on a phone: which card you are on, and two buttons that move by one card
$$('[data-row]').forEach(o => {
  const it = () => (o.children.length === 1 ? [...o.firstElementChild.children] : [...o.children]).filter(x => !x.hidden), c = document.createElement('div'), st = $('.gl-star', o.parentElement);
  c.className = 'rw'; c.hidden = true; c.innerHTML = '<span class="rw-n" aria-live="polite"></span><button aria-label="Предыдущая карточка"></button><button aria-label="Следующая карточка"></button>'; o.after(c);
  const [p, n] = $$('button', c), num = $('.rw-n', c); let cur = 0, q = 0;
  const edge = x => x.getBoundingClientRect().left - o.getBoundingClientRect().left - (parseFloat(getComputedStyle(o).scrollPaddingLeft) || 0);
  const run = () => { q = 0; const l = it(), wide = o.scrollWidth - o.clientWidth; c.hidden = wide < 8; if (c.hidden) { if (st && innerWidth < 861) st.style.transform = ''; return }
    cur = o.scrollLeft > wide - 6 ? l.length - 1 : l.reduce((a, x, i) => Math.abs(edge(x)) < Math.abs(edge(l[a])) ? i : a, 0);
    num.innerHTML = `<b>${cur + 1}</b> из ${l.length}`; p.disabled = cur === 0; n.disabled = cur === l.length - 1; if (st) st.style.transform = `rotate(${cur * 12}deg)` };
  const go = d => { const x = it()[cur + d]; if (x) o.scrollBy({ left: edge(x), behavior: calm ? 'auto' : 'smooth' }) };
  p.onclick = () => go(-1); n.onclick = () => go(1);
  o.addEventListener('scroll', () => { q ||= requestAnimationFrame(run) }, { passive: true }); new ResizeObserver(run).observe(o); run();
});

// plants of a formula open on tap on a phone
$$('.sq-x').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.closest('li').classList.toggle('op'))));

// gallery
const gs = $('.ga-s');
if (gs) {
  const th = $$('.ga-t button'), fg = $$('figure', gs), go = i => gs.scrollTo({ left: fg[i].offsetLeft - gs.offsetLeft, behavior: calm ? 'auto' : 'smooth' });
  let cur = 0; const mark = i => { cur = i; th.forEach((x, j) => j === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')) };
  th.forEach((x, i) => x.addEventListener('click', () => go(i)));
  gs.addEventListener('scroll', () => mark(Math.round(gs.scrollLeft / gs.clientWidth)), { passive: true });
  gs.addEventListener('keydown', ev => { const s = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (s) { ev.preventDefault(); go(Math.max(0, Math.min(fg.length - 1, cur + s))) } });
}

// blister of ten: press a cell, the count goes down
const fo = $('.foil');
if (fo) fo.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  const n = $$('[aria-pressed=false]', fo).length, w = n === 1 ? 'капсула осталась' : (n > 1 && n < 5 ? 'капсулы' : 'капсул') + ' осталось';
  $('.bl-n b').textContent = n; $('.bl-n span').textContent = n === 10 ? 'капсул в блистере. Нажмите на ячейку, чтобы достать капсулу.' : n ? w + '. Пустые ячейки показывают, где вы сейчас.' : 'Блистер закончился. Нажмите на ячейку ещё раз, чтобы вернуть капсулу.';
});

// tab rows: a soft edge while there is more to the right
$$('.sub nav,.df-g div,.vn>div,.gl-r').forEach(o => { const f = () => o.classList.toggle('more', o.scrollWidth - o.clientWidth - o.scrollLeft > 6); o.addEventListener('scroll', f, { passive: true }); new ResizeObserver(f).observe(o); document.fonts.ready.then(f); f() });

// section menu of a product page
const sn = $$('.sub nav a');
if (sn.length) {
  const mark = id => sn.forEach(x => { const y = x.hash === '#' + id; if (y && x.getAttribute('aria-current')) return; y ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); if (y) x.parentElement.scrollTo({ left: x.offsetLeft - x.parentElement.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' }) });
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && mark(x.target.id)), { rootMargin: '-30% 0px -65%' });
  sn.forEach(x => { const s = $(x.hash); s && io.observe(s) });
}

// site search
let ready;
function find() {
  const q = $('#q'), o = $('#qr'); q.focus();
  ready ??= new Promise(r => { const s = document.createElement('script'); s.src = R + 'find.js'; s.onload = r; document.head.append(s) });
  const run = () => ready.then(() => {
    const w = q.value.toLowerCase().replaceAll('ё', 'е').split(/\s+/).filter(x => x.length > 1), L = window.FIND.l;
    const n = s => s.toLowerCase().replaceAll('ё', 'е');
    const hit = w.length ? L.map(x => [w.reduce((a, y) => { const z = y.length > 4 ? y.slice(0, -1) : y; return a && (n(x[0]).includes(z) ? a + 3 : n(x[1] + x[3]).includes(z) ? a + 1 : 0) }, 1), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 12).map(x => x[1]) : L.slice(0, 3);
    o.replaceChildren(...hit.map(x => { const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('span'), k = document.createElement('small'); a.href = R + x[2]; b.textContent = x[0]; s.textContent = x[1]; k.textContent = x[3]; a.append(k, b, s); return a }));
    if (!hit.length) o.textContent = 'Ничего не нашлось. Попробуйте название растения, документа или формулы.';
  });
  q.oninput = run; run();
}
$('#qr').addEventListener('click', ev => ev.target.closest('a') && $('#search').close());
$('.sr-h').addEventListener('submit', ev => { ev.preventDefault(); $('#qr a')?.click() });

// slow turn of the star for browsers without scroll timelines
if (!calm && !CSS.supports('animation-timeline:view()')) {
  const seen = new Set(), all = $$('.turn,.turn0'), io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target)), { rootMargin: '20%' });
  all.forEach(x => io.observe(x.parentElement)); let q = 0;
  const step = () => { q = 0; seen.forEach(p => $$(':scope > .turn, :scope > .turn0', p).forEach(x => { const b = p.getBoundingClientRect(); x.style.transform = `rotate(${x.classList.contains('turn0') ? scrollY / innerHeight * 14 : 9 - 18 * (b.bottom / (innerHeight + b.height))}deg)` })) };
  addEventListener('scroll', () => { q ||= requestAnimationFrame(step) }, { passive: true });
}

// compare on a phone: two formulas at a time
const cs = $('.cm-s');
if (cs) cs.addEventListener('click', ev => {
  const b = ev.target.closest('button'), w = $('.cw'); if (!b) return; const all = $$('button', cs), i = b.dataset.c, off = w.dataset.h;
  const hide = i === off ? all.find(x => x.dataset.c !== i && x !== cs.last)?.dataset.c : i; w.dataset.h = hide; cs.last = b;
  all.forEach(x => x.setAttribute('aria-pressed', x.dataset.c !== hide));
});

// menus that follow the page: documents and questions
const follow = (links, line) => { if (!links.length) return;
  const mark = id => links.forEach(x => { const y = x.hash === '#' + id; if (y === x.hasAttribute('aria-current')) return; y ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); if (y) x.parentElement.scrollTo({ left: x.offsetLeft - x.parentElement.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' }) });
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && mark(x.target.id)), { rootMargin: line }); links.forEach(x => { const s = $(x.hash); s && io.observe(s) }) };
follow($$('.df-g a'), '-30% 0px -65%'); follow($$('.vn a'), '-30% 0px -65%');
const flat = s => s.toLowerCase().replaceAll('ё', 'е').trim(), plural = (n, a, b, c) => n + ' ' + (n % 100 > 10 && n % 100 < 15 ? c : n % 10 === 1 ? a : n % 10 > 1 && n % 10 < 5 ? b : c);

// documents: formula and words
const dq = $('#dq');
if (dq) {
  const pb = $$('.df-p button'), li = $$('.dg li'), run = () => {
    const p = pb.find(x => x.getAttribute('aria-pressed') === 'true')?.dataset.p, w = flat(dq.value).split(/\s+/).filter(Boolean); let n = 0;
    li.forEach(x => { x.hidden = !((!p || x.dataset.p.split(' ').includes(p)) && w.every(y => x.dataset.s.includes(y.length > 5 ? y.slice(0, -1) : y))); n += !x.hidden });
    $$('.dg').forEach(s => s.hidden = !$$('li', s).some(x => !x.hidden)); $('#main').classList.toggle('filt', n < li.length);
    $('.df-n').textContent = plural(n, 'документ', 'документа', 'документов'); $('.de').hidden = n > 0;
  };
  dq.addEventListener('input', run);
  pb.forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') === 'true'; pb.forEach(x => x.setAttribute('aria-pressed', x === b && !on)); run() }));
  const clear = () => { dq.value = ''; pb.forEach(x => x.setAttribute('aria-pressed', false)); run() };
  $('.de button').addEventListener('click', clear);
  $$('.df-g a').forEach(x => x.addEventListener('click', clear));
  const p = new URLSearchParams(location.search).get('p'); pb.find(x => x.dataset.p === p)?.click();
}

// questions: words filter the list and open what is left
const vq = $('#vq');
if (vq) {
  const it = $$('.vg details').map(d => [d, flat(d.textContent)]), ch = $$('.vq-c button'), run = () => {
    const w = flat(vq.value).split(/\s+/).filter(x => x.length > 1).map(y => y.length > 5 ? y.slice(0, -2) : y); let n = 0;
    it.forEach(([d, s]) => { d.hidden = !w.every(y => s.includes(y)); n += !d.hidden; d.open = false });
    $$('.vg').forEach(g => g.hidden = !$$('details', g).some(d => !d.hidden)); if (w.length && n) it.find(([d]) => !d.hidden)[0].open = true;
    $('.vq-n').textContent = plural(n, 'ответ', 'ответа', 'ответов'); $('.ve').hidden = n > 0; ch.forEach(c => c.classList.toggle('on', flat(c.textContent) === flat(vq.value)));
  };
  vq.addEventListener('input', run); vq.addEventListener('keydown', ev => { if (ev.key === 'Enter') { vq.blur(); $('.vb-w').scrollIntoView() } });
  ch.forEach(c => c.addEventListener('click', () => { vq.value = c.classList.contains('on') ? '' : c.textContent; run() }));
  $$('.vn a').forEach(x => x.addEventListener('click', () => { vq.value = ''; run() }));
}

// copy and share links
if (navigator.share) $$('[data-share]').forEach(x => { x.hidden = false; x.addEventListener('click', () => navigator.share({ url: x.dataset.share, title: 'ALLEX' }).catch(() => 0)) });
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-copy]'); if (!b) return; const o = $('.toast'); let ok = true;
  try { await navigator.clipboard.writeText(b.dataset.copy) } catch { const i = document.createElement('textarea'); i.value = b.dataset.copy; document.body.append(i); i.select(); ok = document.execCommand('copy'); i.remove() }
  o.textContent = ok ? 'Ссылка скопирована' : b.dataset.copy; o.hidden = false; clearTimeout(o.t); o.t = setTimeout(() => o.hidden = true, 2200);
});
