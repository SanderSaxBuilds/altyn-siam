const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], B = document.body;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem = { get: k => { try { return sessionStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { sessionStorage.setItem(k, v) } catch {} } };

/* age gate */
const gate = $('#gate');
if (mem.get('ax18') !== '1') gate.showModal();
gate.addEventListener('cancel', e => e.preventDefault());
$('[data-yes]').onclick = () => { mem.set('ax18', '1'); gate.close() };
const ask = v => { $('.ask', gate).hidden = !v; $('.stp', gate).hidden = v };
$('[data-no]').onclick = () => ask(false); $('[data-back]').onclick = () => ask(true);

/* dialogs */
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-buy]')) return $('#buy').showModal();
  if (t.closest('[data-menu]')) return $('#menu').showModal();
  if (t.closest('[data-x]')) return t.closest('dialog').close();
  if (t.closest('#menu a')) $('#menu').close();
  if (t.matches('dialog.sh,dialog.yt')) t.close();
  const v = t.closest('[data-yt]');
  if (v && !e.ctrlKey && !e.metaKey) {
    e.preventDefault(); const y = $('#yt'), s = v.href.includes('/shorts/');
    y.style.setProperty('--r', s ? .5625 : 1.778);
    $('div', y).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen title="Видео"></iframe>`; y.showModal();
  }
});
$('#yt').addEventListener('close', () => $('#yt div').innerHTML = '');

/* stage: the pressed formula floods the screen from its tab */
const st = $('.stage');
if (st) {
  const ks = $$('.sc', st).map(s => s.dataset.k); let busy = false, next = null;
  const set = k => { st.dataset.k = k; B.dataset.k = k; $$('[role=tab]', st).forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1 }) };
  const go = async (k, x, y) => {
    if (busy) { next = [k, x, y]; return }
    const a = $('.sc.on', st), b = $(`.sc[data-k=${k}]`, st); if (a === b) return;
    const im = $('.pk', b); im.loading = 'eager'; busy = true; try { await im.decode() } catch {}
    const r = st.getBoundingClientRect(), R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    a.classList.replace('on', 'out'); a.inert = true; b.classList.add('on'); b.inert = false; set(k);
    if (!calm) {
      const o = { duration: 620, easing: 'cubic-bezier(.6,0,.2,1)' };
      const an = b.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], o);
      im.animate([{ translate: '7% 0' }, { translate: '0 0' }], { ...o, duration: 760, easing: 'cubic-bezier(.15,.7,.2,1)' });
      await an.finished;
    }
    a.classList.remove('out'); busy = false; if (next) { const n = next; next = null; go(...n) }
  };
  const from = b => { const r = b.getBoundingClientRect(), s = st.getBoundingClientRect(); return [r.x + r.width / 2 - s.x, r.y + r.height / 2 - s.y] };
  set(ks[0]);
  $$('[role=tab]', st).forEach(b => { b.onclick = () => go(b.dataset.k, ...from(b)) });
  const step = (d, foc) => { const k = ks[(ks.indexOf(st.dataset.k) + d + ks.length) % ks.length], b = $(`[role=tab][data-k=${k}]`, st); go(k, ...from(b)); if (foc) b.focus() };
  $('.tabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); step(d, true) } };
  let tx = 0, ty = 0; st.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY }, { passive: true });
  st.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1) }, { passive: true });
}
const head = st || $('.ph');
if (head) new IntersectionObserver(([x]) => B.classList.toggle('day', !x.isIntersecting), { rootMargin: '-76px 0px 0px' }).observe(head);

/* goal picker */
$$('.gb button').forEach(b => b.onclick = () => { $$('.gb button').forEach(x => x.setAttribute('aria-checked', x === b)); $$('.gp').forEach(p => p.hidden = p.dataset.g !== b.dataset.g) });

/* search on documents and questions */
const q = $('#q');
if (q) {
  const docs = $$('.dg li'), qa = $$('.vq details'); let f = '';
  const cut = w => w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w, norm = s => s.toLowerCase().replace(/ё/g, 'е');
  const all = (docs.length ? docs : qa).map(n => [n, norm(docs.length ? n.dataset.s : n.textContent)]);
  const run = () => {
    const ws = norm(q.value).split(/\s+/).filter(Boolean).map(cut); let n = 0;
    all.forEach(([x, s]) => { const ok = ws.every(w => s.includes(w)) && (!f || x.dataset.p?.split(' ').includes(f)); x.hidden = !ok; n += ok; if (qa.length) x.open = ok && ws.length > 0 && n < 4 });
    $$('.dg,.vq section').forEach(s => s.hidden = !s.querySelector('li:not([hidden]),details:not([hidden])')); $('.none').hidden = n > 0;
  };
  q.oninput = run;
  $$('[data-f]').forEach(b => b.onclick = () => { f = b.dataset.f; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); run() });
  $$('[data-q]').forEach(b => b.onclick = () => { q.value = q.value === b.dataset.q ? '' : b.dataset.q; run() });
  const u = new URLSearchParams(location.search).get('q'); if (u) { q.value = u; run() }
}
