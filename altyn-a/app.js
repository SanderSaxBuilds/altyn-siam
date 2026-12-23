/* ALTYN SIAM: counter, order, product sheet, search. No libraries, native scrolling only. */
(() => {
  const D = window.SHOP, I = D.items, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = (S, k) => { try { return S().getItem(k) } catch { return null } }, keep = (S, k, v) => { try { S().setItem(k, v) } catch { } };
  const L = () => localStorage, T = () => sessionStorage;
  const dep = id => D.depts.find(d => d.id === id), C = i => dep(I[i].d).c, WA = 'https://wa.me/77015803827', EXT = 'target="_blank" rel="noopener"';
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
  let adult = get(T, 'as18') === '1', cart = {}; try { cart = JSON.parse(get(L, 'as-cart') || '{}') } catch { }
  for (const k in cart) if (!I[k]) delete cart[k];

  /* order */
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const paint = () => {
    $$('[data-cart] b').forEach(b => b.textContent = count() || '');
    $$('[data-add]').forEach(b => { const n = cart[b.dataset.add] || 0; b.classList.toggle('on', n > 0); $('b', b).textContent = n || '' });
  };
  const put = (i, d) => { cart[i] = Math.max(0, (cart[i] || 0) + d); if (!cart[i]) delete cart[i]; keep(L, 'as-cart', JSON.stringify(cart)); paint() };
  const qty = i => `<div class="qty"><button data-q="-1" data-i="${i}" aria-label="Меньше">−</button><b>${cart[i] || 0}</b><button data-q="1" data-i="${i}" aria-label="Больше">+</button></div>`;
  const pic = i => `<i style="--c:${C(i)}"><img src="goods/${i}-s.webp" alt="" loading="lazy"></i>`;
  const X = '<div class="shut"><button class="x" data-x aria-label="Закрыть"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>';
  const ct = $('#ct'), pv = $('#pv'), fd = $('#fd'), yt = $('#yt');
  const drawCart = () => {
    const K = Object.keys(cart), t = 'Здравствуйте. Хочу заказать:\n' + K.map(i => `${cart[i]} шт. ${I[i].name}${I[i].code ? ', код ' + I[i].code : ''}`).join('\n');
    ct.innerHTML = X + `<div class="bd"><h2>${K.length ? 'Ваш заказ' : 'Пока пусто'}</h2>${K.length ? K.map(i => `<div class="line">${pic(i)}<span><b>${esc(I[i].t)}</b><small>${esc(I[i].s)}</small></span>${qty(i)}</div>`).join('') + '<p class="q">Цену и наличие подскажем в ответном сообщении.</p>' : '<p class="sub">Нажмите плюс у товара, и он появится здесь.</p>'}</div>` + (K.length ? `<div class="bar"><a class="btn" href="${WA}?text=${encodeURIComponent(t)}" ${EXT}>Отправить в WhatsApp</a></div>` : '');
  };

  /* product */
  let cur = null; const title = document.title;
  const bar = i => cart[i] ? `${qty(i)}<button class="btn" data-cart>Открыть заказ</button>` : `<button class="btn" data-put="${i}">Добавить в заказ</button>`;
  const show = i => {
    const p = I[i], d = dep(p.d), shut = p.d === 'allex' && !adult; cur = i; pv.style.setProperty('--c', d.c);
    pv.innerHTML = X + (shut ? `<div class="bd"><h2 style="padding-right:120px">Раздел для взрослых</h2><p class="sub">Эти формулы только для тех, кому исполнилось 18 лет.</p><p><button class="btn" data-yes>Мне есть 18, показать</button></p></div>` :
      `<div class="pic"><img src="goods/${i}.webp" width="${p.w}" height="${p.h}" alt="${esc(p.name)}"></div><div class="bd"><h2>${esc(p.name)}</h2><p class="sub">${esc(p.short)}</p>
      ${p.kaspi ? `<div class="buyx"><a class="btn ln" href="${p.kaspi}" ${EXT}>Купить на Kaspi</a><a class="btn ln" href="${p.ozon}" ${EXT}>Купить на Ozon</a></div><h3>Состав</h3>` : ''}<p>${esc(p.desc)}</p><h3>Как пользоваться</h3><p>${esc(p.use)}</p><p class="q">${esc(p.note)}</p>${p.warn ? `<p class="q">Не является лекарственным средством.${p.kaspi ? ' 18+. Имеются противопоказания.' : ''}</p>` : ''}
      <dl>${p.code ? `<dt>Код</dt><dd>${p.code}</dd>` : ''}${p.sgr ? `<dt>СГР</dt><dd>${p.sgr}</dd><dt>Изготовитель</dt><dd>${esc(p.maker)}</dd>` : ''}</dl><h3>Рядом на полке</h3><div class="near">${d.items.filter(x => x !== i).map(x => `<a href="#${x}" aria-label="${esc(I[x].name)}"><img src="goods/${x}-s.webp" alt="" loading="lazy"></a>`).join('')}</div></div><div class="bar">${bar(i)}</div>`);
    document.title = (shut ? 'Раздел для взрослых' : p.name) + ', ALTYN SIAM'; if (!pv.open) pv.showModal(); pv.focus(); pv.scrollTop = 0;
  };
  const route = () => { const h = decodeURIComponent(location.hash.slice(1)).toLowerCase(); if (I[h]) { [ct, fd].forEach(x => x.open && x.close()); show(h) } else if (pv.open) pv.close() };
  pv.addEventListener('close', () => { document.title = title; if (I[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search) });
  addEventListener('hashchange', route);

  /* 18+ */
  const open18 = () => { adult = true; keep(T, 'as18', '1'); $$('template[data-18]').forEach(t => { t.previousElementSibling.remove(); t.replaceWith(t.content) }); paint() };

  /* search */
  const q = $('#q'), fr = $('.fr'), norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9%]+/g, ' ');
  const hay = {}; for (const i in I) hay[i] = norm([I[i].name, I[i].t, I[i].s, I[i].short, I[i].code || '', dep(I[i].d).name, I[i].desc].join(' '));
  const list = () => {
    const w = norm(q.value).trim().split(' ').filter(x => x.length > 1).map(x => x.length > 5 ? x.slice(0, -2) : x.length > 4 ? x.slice(0, -1) : x);
    const hit = i => w.filter(x => norm(I[i].t).includes(x)).length;
    const R = D.depts.flatMap(d => d.items).filter(i => (adult || I[i].d !== 'allex') && w.every(x => hay[i].includes(x))).sort((a, b) => hit(b) - hit(a));
    fr.innerHTML = R.map(i => `<a href="#${i}">${pic(i)}<span><b>${esc(I[i].t)}</b><small>${esc(I[i].s)}</small></span></a>`).join('') || `<p>Такого на полке нет. Спросите нас в <a href="${WA}" ${EXT}>WhatsApp</a> или <button type="button" data-all>посмотрите всё</button>.</p>`;
  };
  q.oninput = list; $('form', fd).onsubmit = e => { e.preventDefault(); q.blur() };

  /* clicks */
  document.addEventListener('click', e => {
    const t = e.target, b = s => t.closest(s); let x;
    if (x = b('[data-add]')) put(x.dataset.add, 1);
    else if (x = b('[data-put]')) { put(x.dataset.put, 1); $('.bar', pv).innerHTML = bar(cur) }
    else if (x = b('[data-q]')) { put(x.dataset.i, +x.dataset.q); if (ct.open) drawCart(); else $('.bar', pv).innerHTML = bar(cur) }
    else if (b('[data-cart]')) { if (pv.open) pv.close(); drawCart(); ct.showModal(); ct.focus() }
    else if (b('[data-find]')) { q.value = ''; list(); fd.showModal(); q.focus() }
    else if (b('[data-all]')) { q.value = ''; list(); q.focus() }
    else if (b('[data-yes]')) { open18(); if (pv.open) show(cur) }
    else if (x = b('[data-yt]')) { e.preventDefault(); $('div', yt).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${x.dataset.yt}?autoplay=1&rel=0&playsinline=1" allow="autoplay; fullscreen; encrypted-media" title="Фильм"></iframe>`; yt.showModal() }
    else if (b('[data-x]')) b('dialog').close();
    else if (t.nodeName === 'DIALOG') { const r = t.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close() }
  });
  yt.addEventListener('close', () => $('div', yt).innerHTML = '');

  /* counter: colour follows the goods in front of you */
  const sh = $('.shelf'), box = $('.counter'), chips = $$('[data-go]'), theme = $('meta[name=theme-color]'); let on = D.depts[0].id, tick = 0, hold = 0, marks = [];
  const set = id => {
    if (id === on) return; on = id; box.style.setProperty('--c', dep(id).c); theme.content = dep(id).c;
    chips.forEach(c => { if (c.dataset.go !== id) return c.removeAttribute('aria-current'); c.setAttribute('aria-current', 'true'); c.parentNode.scrollTo({ left: c.offsetLeft - 16, behavior: still }) });
  };
  const measure = () => { marks = D.depts.map(d => [d.id, $(`.shelf li[data-d=${d.id}]`).offsetLeft]) };
  const look = () => { tick = 0; if (performance.now() < hold) return; const x = sh.scrollLeft + sh.clientWidth * .3; let id = marks[0][0]; for (const m of marks) if (m[1] <= x) id = m[0]; set(sh.scrollLeft + sh.clientWidth > sh.scrollWidth - 4 ? 'allex' : id) };
  sh.addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(look) }, { passive: true });
  chips.forEach(c => c.onclick = () => { measure(); hold = performance.now() + 900; set(c.dataset.go); sh.scrollTo({ left: marks.find(m => m[0] === c.dataset.go)[1] - chips[0].offsetLeft, behavior: still }) });
  $$('[data-mv]').forEach(b => b.onclick = () => sh.scrollBy({ left: b.dataset.mv * sh.clientWidth * .7, behavior: still }));
  addEventListener('resize', measure); addEventListener('load', measure); measure();
  new IntersectionObserver(([x]) => document.documentElement.classList.toggle('scrolled', !x.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe(box);

  if (adult) open18(); paint(); route();
})();
