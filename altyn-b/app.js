/* ALTYN SIAM. Catalogue logic: deep links, search, age question, films. */
(() => {
  const D = window.SHOP, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get: () => { try { return sessionStorage.as18 === '1' } catch { return window._18 } }, set: () => { window._18 = true; try { sessionStorage.as18 = '1' } catch { } } };
  const wa = p => 'https://wa.me/77015803827?text=' + encodeURIComponent('Здравствуйте. Хочу заказать: ' + p.name + (p.code ? ', код ' + p.code : ''));
  const img = (id, s = '') => `goods/${id}${s}.webp`;
  const M = window.SIZES;
  Silk.mount(document);

  /* 18+ */
  const open18 = () => {
    if (!store.get()) return;
    $$('template[data-18]').forEach(t => { const g = t.previousElementSibling; g.replaceWith(t.content.cloneNode(true)); t.remove(); });
    Silk.mount(document);
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-yes]')) { store.set(); const y = e.target.closest('section')?.id; open18(); if ($('#pv').open) show(cur); else if (y) document.getElementById(y).scrollIntoView(); }
  });
  open18();

  /* product */
  const pv = $('#pv'), pic = $('.pv img', pv), txt = $('.pt', pv), cv = $('canvas', pv); let cur = null, back = null;
  const show = id => {
    const p = D.items[id], d = D.depts.find(x => x.id === p.d); cur = id;
    const shut = p.d === 'allex' && !store.get();
    pic.hidden = shut; pic.src = shut ? '' : img(id); if (shut) pic.removeAttribute('src'); pic.alt = p.name; [pic.width, pic.height] = M[id];
    const near = d.items.filter(i => i !== id);
    txt.innerHTML = shut ? `<h2>Раздел для взрослых</h2><p class="sub">Эти формулы только для тех, кому исполнилось 18 лет.</p><button class="go" data-yes>Мне есть 18, показать</button>` :
      `<h2>${esc(p.name)}</h2><p class="sub">${esc(p.short)}</p>
      <div class="acts"><a class="go" href="${wa(p)}" target="_blank" rel="noopener">Заказать в WhatsApp</a>${p.kaspi ? `<a class="go two" href="${p.kaspi}" target="_blank" rel="noopener">Купить на Kaspi</a><a class="go two" href="${p.ozon}" target="_blank" rel="noopener">Купить на Ozon</a>` : ''}</div>
      ${p.kaspi ? '<h3>Состав</h3>' : ''}<p>${esc(p.desc)}</p>
      <h3>Как пользоваться</h3><p>${esc(p.use)}</p>
      <p class="q">${esc(p.note)}</p>${p.warn ? `<p class="q">Не является лекарственным средством.${p.kaspi ? ' 18+. Имеются противопоказания.' : ''}</p>` : ''}
      <dl>${p.code ? `<dt>Код</dt><dd>${p.code}</dd>` : ''}${p.sgr ? `<dt>СГР</dt><dd>${p.sgr}</dd><dt>Изготовитель</dt><dd>${esc(p.maker)}</dd>` : ''}</dl>
      <h3>${esc(d.name)}, ещё</h3><div class="near">${near.map(i => `<a href="#${i}" aria-label="${esc(D.items[i].name)}"><img src="${img(i, '-s')}" alt="" loading="lazy" width="98" height="98" style="object-fit:contain"></a>`).join('')}</div>`;
    document.title = (shut ? 'Раздел для взрослых' : p.name) + ', ALTYN SIAM';
    if (!pv.open) { back = document.activeElement; pv.showModal(); }
    pv.scrollTop = 0; Silk.set(cv, p.d);
  };
  const title = document.title;
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    if (D.items[h]) { if (fd.open) fd.close(); show(h); }
    else { if (pv.open) pv.close(); if (h === 'all') find(); else if (fd.open) fd.close(); }
  };
  const leave = () => { const d = D.items[cur]?.d; document.title = title; if (D.items[location.hash.slice(1)] || location.hash === '#all') history.replaceState(null, '', location.pathname + location.search + (deep ? '#' + d : '')); if (deep) { deep = false; document.getElementById(d)?.scrollIntoView(); } };
  pv.addEventListener('close', () => { leave(); pic.removeAttribute('src'); });
  $$('dialog .x').forEach(b => b.onclick = () => b.closest('dialog').close());
  addEventListener('keydown', e => {
    if (!pv.open || !/Arrow(Left|Right)/.test(e.key)) return; const L = D.depts.flatMap(d => d.items), n = L[(L.indexOf(cur) + (e.key === 'ArrowRight' ? 1 : L.length - 1)) % L.length]; location.replace('#' + n);
  });

  /* find */
  const fd = $('#fd'), q = $('input', fd), fr = $('.fr', fd);
  const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9%]+/g, ' ');
  const hay = Object.fromEntries(Object.values(D.items).map(p => [p.id, norm([p.name, p.t, p.s, p.short, p.code || '', D.depts.find(d => d.id === p.d).name, p.desc].join(' '))]));
  const list = () => {
    const w = norm(q.value).trim().split(' ').filter(Boolean).map(x => x.length > 5 ? x.slice(0, -2) : x.length > 4 ? x.slice(0, -1) : x);
    let n = 0;
    fr.innerHTML = D.depts.map(d => {
      const it = d.items.filter(i => w.every(x => hay[i].includes(x))); if (!it.length) return ''; n += it.length;
      return `<section><h3>${esc(d.name)}</h3>${it.map(i => { const p = D.items[i], a = p.d === 'allex' && !store.get(); return `<a href="#${i}">${a ? '' : `<img src="${img(i, '-s')}" alt="" loading="lazy" width="48" height="48">`}<span><b>${esc(p.t)}</b><small>${esc(p.s)}</small></span></a>` }).join('')}</section>`;
    }).join('') || `<p class="none">Такого в каталоге нет. Спросите в <a href="https://wa.me/77015803827?text=${encodeURIComponent('Здравствуйте. Ищу: ' + q.value)}" target="_blank" rel="noopener">WhatsApp</a>, в магазине товаров больше.</p>`;
    fr.dataset.n = n;
  };
  const find = () => { q.value = ''; list(); if (!fd.open) fd.showModal(); fd.scrollTop = 0; if (matchMedia('(hover:hover)').matches) q.focus(); };
  q.addEventListener('input', list);
  $('form', fd).addEventListener('submit', e => { e.preventDefault(); const a = $('a[href^="#"]', fr); if (a) location.hash = a.getAttribute('href'); });
  fd.addEventListener('close', () => { if (location.hash === '#all') history.replaceState(null, '', location.pathname + location.search); });

  let deep = !!D.items[location.hash.slice(1).toLowerCase()];
  addEventListener('hashchange', route); route();

  /* where am I */
  const nav = $$('.selv a[data-d]');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; nav.forEach(a => { const on = a.dataset.d === e.target.id; a.classList.toggle('on', on); if (on) { a.setAttribute('aria-current', 'true'); const s = a.parentElement; if (s.scrollWidth > s.clientWidth) s.scrollTo({ left: a.offsetLeft - 130, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current'); });
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section.dept').forEach(s => io.observe(s));
})();
