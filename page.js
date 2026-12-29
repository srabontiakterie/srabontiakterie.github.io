// Everything on the page except the 3D world.
{
const $ = i => document.getElementById(i);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
$('portrait').src = PORTRAIT;

// Leadership chapters, built from leadership.js
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const all = [], rows = [];
function pic(p) {
  const b = el('button', 'pic'), im = new Image(), n = all.push(p) - 1;
  b.type = 'button'; im.alt = p.alt; im.loading = 'lazy'; im.width = p.w; im.height = p.h; im.src = p.file;
  b.onclick = () => show(n); b.append(im); return b;
}
function kind(g, headTag, itemTag) {
  const k = el('div', 'kind' + (g.items.length > 1 && g.items.every(i => i.photos.length < 2) ? ' pair' : ''));
  if (g.id) k.id = g.id;
  if (g.name) k.append(el(headTag, g.id ? 'subhead' : 'parthead', g.name));
  for (const i of g.items) {
    const item = el('article', 'item' + (i.photos.length ? '' : ' bare')), w = el('div', 'words');
    w.append(el(itemTag, 'name', i.title)); if (i.role) w.append(el('p', 'role', i.role)); if (i.text) w.append(el('p', 'about', i.text));
    item.append(w);
    if (i.photos.length) { const box = el('div', 'pics'); item.append(box); rows.push([box, i.photos, 0, i.photos.map(pic), i.size, i.center]); }
    k.append(item);
  }
  return k;
}
for (const box of document.querySelectorAll('[data-pics]')) { const ps = WORK[box.dataset.pics]; rows.push([box, ps, 0, ps.map(pic), +box.dataset.max || 300]); }
for (const c of LEADERSHIP) {
  const li = el('li'), link = (id, text) => { const a = el('a', '', text); a.href = '#' + id; return a; };
  li.append(link(c.id, c.title)); $('jump').append(li);
  const subs = c.groups.filter(g => g.id); if (subs.length) { const ul = el('ul'); for (const g of subs) { const s = el('li'); s.append(link(g.id, g.name)); ul.append(s); } li.append(ul); }
  const s = el('section', 'chapter ' + c.tone), wrap = el('div', 'wrap'), head = el('div', 'head'), t = el('div');
  s.id = c.id; if (c.portrait) head.append(pic(c.portrait));
  t.append(el('h2', '', c.title)); if (c.org) t.append(el('p', '', c.org)); if (c.when) t.append(el('p', '', c.when));
  head.append(t); wrap.append(head);
  for (const g of c.groups) {
    if (!g.parts) { wrap.append(kind(g, 'h3', 'h4')); continue; }
    const sub = el('div', 'sub'); sub.id = g.id; sub.append(el('h3', 'subhead', g.name));
    for (const part of g.parts) sub.append(kind(part, 'h4', 'h5'));
    wrap.append(sub);
  }
  s.append(wrap); $('chapters').append(s);
}
// Show each entry's photos small, at one height, in one row or at most two, without cropping them
function fit() {
  for (const r of rows) {
    const [box, ps] = r, W = Math.floor(box.clientWidth); if (!W || W === r[2]) continue; r[2] = W;
    const phone = W < 500, max = r[4] || (phone ? 150 : 200), enough = box.dataset.rows && innerWidth > 1000 ? (box.dataset.rows > 1 ? 999 : 0) : Math.min(phone ? 110 : 165, max * .9), ar = ps.map(p => p.w / p.h), n = ps.length;
    const height = (a, b) => Math.min(max, (W - 12 * (b - a - 1) - 1) / ar.slice(a, b).reduce((x, y) => x + y));
    let h = height(0, n), cut = n;
    if (h < enough) for (let i = 1; i < n; i++) { const t = Math.min(height(0, i), height(i, n)); if (t >= h) { h = t; cut = i; } }
    box.replaceChildren();
    for (const [a, b] of [[0, cut], [cut, n]]) if (b > a) {
      const row = el('div', n === 5 || r[5] ? 'row middle' : 'row');
      for (let i = a; i < b; i++) { r[3][i].style.width = h * ar[i] + 'px'; r[3][i].style.height = h + 'px'; row.append(r[3][i]); }
      box.append(row);
    }
  }
}
fit(); addEventListener('resize', fit); addEventListener('load', fit);

// Large photo viewer
const big = $('big'); let cur = 0;
function show(n) {
  cur = (n + all.length) % all.length; const p = all[cur];
  $('bigimg').src = p.file; $('bigimg').alt = p.alt; $('bigcap').textContent = p.alt; if (!big.open) big.showModal();
}
$('bprev').onclick = () => show(cur - 1); $('bnext').onclick = () => show(cur + 1); $('bclose').onclick = () => big.close();
big.onclick = e => { if (e.target === big) big.close(); };
big.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(cur + d); } };

// Project details window: one large picture, small ones to choose from, and the text beside them
const details = $('details'), views = WORK.details; let view = 0;
const thumbs = views.map((p, i) => {
  const b = el('button', 'thumb'), im = new Image(); b.type = 'button'; b.setAttribute('aria-label', p.alt); im.alt = ''; im.loading = 'lazy'; im.src = p.file;
  b.onclick = () => look(i); b.append(im); $('thumbs').append(b); return b;
});
function look(i) {
  view = (i + views.length) % views.length; $('dimg').src = views[view].file; $('dimg').alt = views[view].alt; $('dcap').textContent = views[view].alt;
  thumbs.forEach((b, k) => b.setAttribute('aria-pressed', k === view));
}
$('more').onclick = () => { look(0); details.showModal(); document.querySelector('.dtext').scrollTop = document.querySelector('.dbody').scrollTop = 0; };
$('dclose').onclick = () => details.close();
details.onclick = e => { if (e.target === details) details.close(); };
details.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); look(view + d); if (thumbs.includes(document.activeElement)) thumbs[view].focus(); } };

// Copy email
$('copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('srabontia47@gmail.com'); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select the address above to copy'; }
  setTimeout(() => b.textContent = 'Copy email', 2500);
};

// Call button: the number is not written on the page
$('call').onclick = () => { const a = el('a'); a.href = 'tel:' + ['+880', '1612', '596', '541'].join(''); a.click(); };

// Line balancing puzzle
const TASKS = [['Base frame', 22], ['Castors', 14], ['Column', 18], ['Shelf', 16], ['Drawer', 24], ['Screen arm', 20], ['Wiring', 26], ['Clean and test', 20]];
const START = [0, 0, 0, 0, 1, 1, 2, 3], BEST = [0, 1, 0, 2, 2, 3, 1, 3];
let at = [...START], picked = -1;
const line = $('line');
function draw(focus) {
  const load = [0, 0, 0, 0]; TASKS.forEach((t, i) => load[at[i]] += t[1]);
  const cycle = Math.max(...load), total = load.reduce((a, b) => a + b);
  line.innerHTML = load.map((l, s) => `<div class="st${l === cycle && cycle > 40 ? ' slow' : ''}"><button type="button" id="st${s}" data-s="${s}" aria-label="Station ${s + 1}, ${l} seconds${picked < 0 ? '' : ', move the task here'}"><span>${picked < 0 || at[picked] === s ? 'Station ' + (s + 1) : 'Move here'}</span><span>${l}s</span></button>${TASKS.map((t, i) => at[i] === s ? `<button type="button" class="task" id="tk${i}" data-t="${i}" aria-pressed="${picked === i}"><span>${t[0]}</span><span>${t[1]}</span></button>` : '').join('')}</div>`).join('');
  $('rate').textContent = Math.floor(3600 / cycle);
  $('eff').textContent = Math.round(total / (4 * cycle) * 100) + '%';
  $('say').textContent = picked >= 0 ? `${TASKS[picked][0]} picked. Now choose a station.`
    : cycle === 40 ? 'Perfectly balanced. Nobody waits, and nobody is rushed.'
    : `Station ${load.indexOf(cycle) + 1} is the bottleneck at ${cycle} seconds.`;
  dispatchEvent(new CustomEvent('lineload', { detail: load })); window.lineLoad = load;
  if (focus) $(focus)?.focus({ preventScroll: true });
}
line.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.t) picked = picked === +b.dataset.t ? -1 : +b.dataset.t;
  else if (picked >= 0) { at[picked] = +b.dataset.s; picked = -1; }
  else { $('say').textContent = 'Pick a task first, then a station.'; return; }
  draw(b.id);
};
$('reset').onclick = () => { at = [...START]; picked = -1; draw(); };
$('solve').onclick = () => { at = [...BEST]; picked = -1; draw(); };
draw();

// Scroll effects: pictures slide into place and descriptions light up word by word
const live = [...document.querySelectorAll('.live')], steps = [...document.querySelectorAll('.step')], tabs = [...document.querySelectorAll('.tabs a')];
const clamp = v => Math.min(1, Math.max(0, v));
const texts = calm ? [] : [...document.querySelectorAll('.read-on')].map(e => {
  const words = e.textContent.split(' '); e.textContent = '';
  const spans = words.map((w, i) => { const s = el('span', '', w); e.append(s, i < words.length - 1 ? ' ' : ''); return s; });
  e.classList.add('dim'); return [e, spans];
});
window.step = 0;
function animate() {
  const h = innerHeight;
  if (!calm) for (const e of live) e.style.setProperty('--t', clamp((h * .98 - e.getBoundingClientRect().top) / (h * .42)).toFixed(3));
  for (const [e, spans] of texts) { const r = e.getBoundingClientRect(), f = clamp((h * .94 - r.top) / (r.height + h * .16)); spans.forEach((s, i) => s.classList.toggle('on', i < f * spans.length)); }
  window.step = clamp((h * .75 - steps[1].getBoundingClientRect().top) / (h * .5));
  $('bar').style.transform = `scaleX(${clamp((h * .5 - steps[0].getBoundingClientRect().top) / (steps[1].getBoundingClientRect().bottom - steps[0].getBoundingClientRect().top))})`;
  tabs.forEach((a, i) => a.classList.toggle('now', i === (window.step > .5 ? 1 : 0)));
}
addEventListener('scroll', animate, { passive: true }); addEventListener('resize', animate); addEventListener('load', animate); animate();

// Route: 0 at the first stop, 1 at the second, and so on
const stops = [...document.querySelectorAll('.stop')], links = [...document.querySelectorAll('#nav a')];
const done = document.querySelector('.done'), van = document.querySelector('.van'), nav = document.getElementById('nav');
window.route = 0;
function track() {
  const h = innerHeight; let p = 0;
  for (const s of stops.slice(1)) {
    const f = Math.min(1, Math.max(0, (h * .92 - s.getBoundingClientRect().top) / (h * .84)));
    p += f * f * (3 - 2 * f);
  }
  window.route = p;
  // The truck in the menu sits under the link of the stop it has reached
  const n = links.length, W = nav.clientWidth, mid = i => i < 0 ? 0 : (innerWidth <= 760 ? (i + .5) / n : (links[i].offsetLeft + links[i].offsetWidth / 2) / W);
  const k = Math.min(n - 1, Math.floor(p)), x = mid(k - 1) + (mid(k) - mid(k - 1)) * (p - k);
  done.style.transform = `scaleX(${x})`; van.style.transform = `translateX(${x * nav.clientWidth}px)`;
  links.forEach((a, i) => i === Math.round(p) - 1 ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', track, { passive: true }); addEventListener('resize', track); track();
}
