/* The Visual Element: a dot map of Iowa's 99 counties, drawn on canvas. draw() is shared with the exports. */
{
const A = window.App, $ = i => document.getElementById(i), { esc, n0, lead } = A, INK = '#2A2FB5', PAPER = '#E8DFD2', TAU = Math.PI * 2;
const SANS = 'Archivo, "Helvetica Neue", Arial, sans-serif', MONO = '"Geist Mono", ui-monospace, Menlo, monospace';
const cv = $('map'), cx = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = () => innerWidth < 900;
const NAMES = { gov: 'Governor', sen: 'U.S. Senate', split: 'Sand ahead of Turek', reg: 'Registration lead', act: 'Active voters', ba: 'Bachelor’s degree', inc: 'Household income', age: 'Median age' };
const SAY = { gov: 'Rob Sand’s share of the two-party vote', sen: 'Josh Turek’s share of the two-party vote', split: 'how far Sand ran ahead of Turek, in points of margin', reg: 'Democrats’ registration lead over Republicans', act: 'active registered voters', ba: 'adults with a bachelor’s degree or higher', inc: 'median household income', age: 'median age' };
let G = null, C = null, grid = null, layer = 'gov', sel = null, hov = null, show = { seats: true, names: false, lines: true, dims: true }, T = { x: 0, y: 0, s: 1 }, fitS = 1, from = null, now = null, t0 = 0, raf = 0, moved = false;

/* ---------- measures ---------- */
const layers = () => A.cols().filter(c => NAMES[c[0]] || c[0].includes(':')).sort((a, b) => ord(a[0]) - ord(b[0]));
const ord = k => { const i = Object.keys(NAMES).indexOf(k); return i < 0 ? 99 : i; };
const layName = c => NAMES[c[0]] || c[1];
const vals = c => C.map(x => c[2](x));
const DOMAIN = { gov: 1, sen: 1 };
function range(c) { let v = vals(c); if (DOMAIN[c[0]]) v = A.cols().filter(x => DOMAIN[x[0]]).flatMap(vals); v = v.filter(x => x != null).sort((a, b) => a - b); return c[0] === 'act' ? [v[0], v[v.length - 4]] : [v[0], v.at(-1)]; }
const share = m => 50 + m / 2;
const fmt = (c, v) => v == null ? 'No figure' : DOMAIN[c[0]] ? share(v).toFixed(1) + '%' : c[3](v);
function sizes(c) { const [lo, hi] = range(c); return vals(c).map(v => { if (v == null) return 0; const k = Math.max(0, Math.min(1, (v - lo) / (hi - lo || 1))); return .16 + .74 * (c[0] === 'act' ? Math.sqrt(k) : k); }); }
const carried = c => DOMAIN[c[0]] || c[0] === 'reg';

/* ---------- drawing ---------- */
const CALL = { Woodbury: [1, 1, 16, 74], Dallas: [-1, 1, 120, 158], Warren: [-1, 1, 60, 168], Polk: [-1, -1, 150, 176], Story: [1, -1, 26, 172], 'Black Hawk': [1, -1, 30, 178], Dubuque: [1, -1, 20, 110], Linn: [1, 1, 66, 218], Johnson: [1, 1, 90, 190], Clinton: [1, -1, 26, 54], Scott: [1, 1, 40, 60] };
function path(ctx, ring, o) { ring.forEach((p, i) => { const x = o.x + p[0] * o.s, y = o.y + p[1] * o.s; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); }
function seatList() { const m = {}; for (const s of A.D.focus.senators) (m[s.county] ??= []).push(s); return m; }
/* u: size of one CSS pixel in this context, so line weights and type scale with the target */
function draw(ctx, o) {
  const { x, y, s, u = 1, sz, c } = o, st = G.step * s; ctx.save(); ctx.lineJoin = 'round';
  if (o.dims) {
    const lon = v => x + (v - G.lon[0]) / (G.lon[1] - G.lon[0]) * G.W * s, lat = v => y + (G.lat[1] - v) / (G.lat[1] - G.lat[0]) * G.H * s;
    ctx.strokeStyle = 'rgba(42,47,181,.17)'; ctx.lineWidth = u; ctx.setLineDash([1.5 * u, 4 * u]); const [a, b, d, e] = o.clip; ctx.save(); ctx.beginPath(); ctx.rect(a, b, d - a, e - b); ctx.clip(); ctx.beginPath();
    for (let v = -110; v <= -78; v++) { ctx.moveTo(lon(v), b); ctx.lineTo(lon(v), e); } for (let v = 34; v <= 50; v++) { ctx.moveTo(a, lat(v)); ctx.lineTo(d, lat(v)); } ctx.stroke(); ctx.restore(); ctx.setLineDash([]);
  }
  ctx.fillStyle = INK; const q = o.wave;
  for (let i = 0; i < G.dots.length; i += 3) { let k = sz[G.dots[i + 2]]; if (q != null) k *= Math.max(0, Math.min(1, q * 1.6 - G.dots[i] / 118 * .6)); const w = st * k; if (w <= 0) continue; ctx.fillRect(x + (G.dots[i] + .5) * st - w / 2, y + (G.dots[i + 1] + .5) * st - w / 2, w, w); }
  if (o.lines) { ctx.strokeStyle = PAPER; ctx.lineWidth = 2.4 * u; ctx.beginPath(); for (const k of G.counties) for (const r of k.r) path(ctx, r, o); ctx.stroke(); ctx.strokeStyle = 'rgba(42,47,181,.38)'; ctx.lineWidth = .7 * u; ctx.stroke(); }
  if (carried(c)) { const V = vals(c); ctx.strokeStyle = INK; ctx.lineWidth = Math.min(1.8 * u, Math.max(1.1 * u, s * 2.1)); ctx.beginPath(); G.counties.forEach((k, i) => { if (V[i] > 0) k.r.forEach(r => path(ctx, r, o)); }); ctx.stroke(); }
  ctx.strokeStyle = INK; ctx.lineWidth = u; ctx.beginPath(); for (const r of G.outer) path(ctx, r, o); ctx.stroke();
  for (const [i, w] of [[o.hov, 2.2], [o.sel, 3.6]]) if (i != null) { ctx.lineWidth = w * u; ctx.beginPath(); G.counties[i].r.forEach(r => path(ctx, r, o)); ctx.stroke(); }
  const chip = (t, px, py, align, font, size, pad = 3) => { ctx.font = font; ctx.textAlign = align; ctx.textBaseline = 'middle'; const w = ctx.measureText(t).width, L = align === 'left' ? px : align === 'right' ? px - w : px - w / 2; ctx.fillStyle = PAPER; ctx.fillRect(L - pad * u, py - size * .62, w + 2 * pad * u, size * 1.24); ctx.fillStyle = INK; ctx.fillText(t, px, py); };
  if (o.names) { const f = Math.max(9.5, Math.min(13, st * 1.05 / u)) * u; const hs = o.seats ? seatList() : {}; for (const k of G.counties) if (st * 8 > 58 * u) chip(k.n, x + k.c[0] * s, y + k.c[1] * s + (hs[k.n] ? 17 * u : 0), 'center', `500 ${f}px ${SANS}`, f, 2); }
  if (o.seats) for (const [n, L] of Object.entries(seatList())) {
    const k = G.counties.find(z => z.n === n), px = x + k.c[0] * s, py = y + k.c[1] * s, [dx, dy] = CALL[n] || [1, -1, 20, 30], z = o.node || 9; const R = Math.min(5 * u, Math.max(2.6 * u, st * .75));
    if (o.labels) { const len = Math.max(46 * u, st * 5.2), ex = px + dx * len * .55, ey = py + dy * len * .8, al = dx > 0 ? 'left' : 'right'; ctx.strokeStyle = INK; ctx.lineWidth = u; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); const f = 11 * u; chip(n.toUpperCase(), ex, ey - 1 * u, al, `500 ${f}px ${MONO}`, f); chip((L.length > 1 ? 'Districts ' : 'District ') + L.map(q => q.d).join(' '), ex, ey + 12.5 * u, al, `400 ${f * .95}px ${MONO}`, f); }
    ctx.fillStyle = PAPER; ctx.strokeStyle = INK; ctx.lineWidth = 1.5 * u; ctx.fillRect(px - R, py - R, 2 * R, 2 * R); ctx.strokeRect(px - R, py - R, 2 * R, 2 * R);
  }
  if (o.dims) { /* dimension lines, as on a plan drawing */
    const X0 = x, X1 = x + G.W * s, Y0 = y, Y1 = y + G.H * s, g = 22 * u, f = 11 * u; ctx.strokeStyle = 'rgba(42,47,181,.6)'; ctx.lineWidth = u; ctx.beginPath();
    ctx.moveTo(X0, Y0 - g); ctx.lineTo(X1, Y0 - g); for (const v of [X0, X1]) { ctx.moveTo(v, Y0 - g - 5 * u); ctx.lineTo(v, Y0 - g + 5 * u); }
    ctx.moveTo(X0 - g, Y0); ctx.lineTo(X0 - g, Y1); for (const v of [Y0, Y1]) { ctx.moveTo(X0 - g - 5 * u, v); ctx.lineTo(X0 - g + 5 * u, v); } ctx.stroke();
    chip('333 mi', x + G.W * s * .5, Y0 - g, 'center', `400 ${f}px ${MONO}`, f, 6); ctx.save(); ctx.translate(X0 - g, y + G.H * s * .45); ctx.rotate(-Math.PI / 2); chip('216 mi', 0, 0, 'center', `400 ${f}px ${MONO}`, f, 6); ctx.restore();
  }
  ctx.restore();
}
const measure = () => { const L = layers(); return L.find(c => c[0] === layer) || L[0]; };
function free() { const L = small() || document.body.classList.contains('nopanel') ? 0 : $('side0').offsetWidth, b = small() ? 52 + $('strip').offsetHeight : 32 + $('strip').offsetHeight, t = small() ? 62 + ($('mm').offsetHeight + 12) : 66; return [L, t, innerWidth, innerHeight - b]; }
function fit() { let [a, b, c, d] = free(); const m = small() ? 14 : 40, g = show.dims ? 30 : 0; if (!small()) c -= 44; const s = Math.min((c - a - 2 * m - g) / G.W, (d - b - 34 - g) / G.H); fitS = s; T = { s, x: a + g + (c - a - g - G.W * s) / 2, y: b + g + (d - b - g - G.H * s) / 2 }; moved = false; }
function paint() {
  raf = 0; if (!G) return; const d = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight; if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  cx.setTransform(d, 0, 0, d, 0, 0); cx.fillStyle = PAPER; cx.fillRect(0, 0, W, H); const c = measure(); if (!c) { cx.fillStyle = INK; cx.font = '15px ' + SANS; cx.fillText('Turn on a county source under Sources & Method to draw the map.', free()[0] + 24, 120); return; }
  const target = sizes(c), p = calm ? 1 : Math.min(1, (performance.now() - t0) / (from ? 380 : 1100)), e = 1 - (1 - p) ** 3; now = from ? target.map((v, i) => from[i] + (v - from[i]) * e) : target;
  draw(cx, { ...T, sz: now, c, wave: from || p === 1 ? null : e, seats: show.seats, labels: !small() || T.s > fitS * 1.7, names: show.names || T.s > fitS * 2.2, lines: show.lines, dims: show.dims, hov, sel, clip: [0, 0, W, H] });
  if (p < 1) ask();
}
const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };

/* ---------- panel contents ---------- */
function setLayer(k) { from = now; t0 = performance.now(); layer = k; chrome(); ask(); }
function chrome() {
  const L = layers(), c = measure(); if (c) layer = c[0];
  $('lay').innerHTML = L.map(x => `<label class="opt"><input type="radio" name="lay" value="${esc(x[0])}"${x[0] === layer ? ' checked' : ''}>${esc(layName(x))}</label>`).join('');
  $('tog').innerHTML = [['seats', 'Senate districts'], ['names', 'County names'], ['lines', 'County lines'], ['dims', 'Grid and dimensions']].map(([k, t]) => `<label class="opt"><input type="checkbox" data-tog="${k}"${show[k] ? ' checked' : ''}>${t}</label>`).join('');
  if (!c) { $('lgd').innerHTML = $('strip').innerHTML = ''; return; } const [lo, hi] = range(c), dots = (n, k) => Array.from({ length: n * 3 }, (_, i) => { const w = 7.4 * k; return `<rect x="${(i % n) * 7.4 + 3.7 - w / 2}" y="${Math.floor(i / n) * 7.4 + 3.7 - w / 2}" width="${w}" height="${w}" fill="${INK}"/>`; }).join('');
  $('lgd').innerHTML = `<p>Dot size shows ${esc(SAY[layer] || 'the uploaded figure “' + c[1] + '”')}.</p><div><svg viewBox="0 0 74 22">${dots(10, .16)}</svg><span>Lowest, ${esc(fmt(c, lo))}</span></div><div><svg viewBox="0 0 74 22">${dots(10, .53)}</svg><span>Middle, ${esc(fmt(c, layer === 'act' ? lo + (hi - lo) / 4 : (lo + hi) / 2))}</span></div><div><svg viewBox="0 0 74 22">${dots(10, .9)}</svg><span>${layer === 'act' ? 'Highest, ' + esc(fmt(c, hi)) + ' and up' : 'Highest, ' + esc(fmt(c, hi))}</span></div>${carried(c) ? `<div><svg viewBox="0 0 74 22"><rect x="2" y="2" width="70" height="18" fill="none" stroke="${INK}" stroke-width="2"/></svg><span>${layer === 'reg' ? 'More Democrats than Republicans registered' : 'County the Democrat carried'}</span></div>` : ''}<div><svg viewBox="0 0 74 22"><rect x="32" y="6" width="10" height="10" fill="none" stroke="${INK}" stroke-width="1.5"/></svg><span>County listed for one or more of the 18 Senate districts</span></div>${DOMAIN[layer] ? '<p>Governor and U.S. Senate share one scale, so the two maps can be compared.</p>' : ''}`;
  const R = A.L.RACES, g = R['2026 Governor'], s = R['2026 Senate'], W = k => C.filter(x => x[k + 'd'] > x[k + 'r']).length, cell = (n, t, b, d, k, x) => `<button class="cell${x ? ' inv' : ''}" ${k}><span><span>${t}</span><span class="k">${n}</span></span><b>${b}</b><span>${d}</span></button>`;
  $('strip').innerHTML = !A.on('results') ? '' : cell('01', 'Governor', 'D +' + g.result.toFixed(1), 'Rob Sand over Zach Lahn', 'data-lay="gov"') + cell('02', 'U.S. Senate', 'D +' + s.result.toFixed(1), 'Josh Turek over Ashley Hinson', 'data-lay="sen"') + cell('03', 'Counties carried', `${W('g')} and ${W('s')}`, 'by Sand and by Turek, of 99', 'data-go="counties"') + cell('04', 'The gap', (g.result - s.result).toFixed(1) + ' pts', 'between the two margins', 'data-lay="split"', 1);
}
const isDef = () => layer === 'gov' && !moved && show.seats && !show.names && show.lines && show.dims;

/* ---------- county card ---------- */
const rank = (c, i) => { const v = vals(c); return 1 + v.filter(x => x > v[i]).length; };
function open(i, center) {
  sel = i; const a = C[i], k = G.counties[i], S = seatList()[a.name] || [], on = A.on, two = A.two, L = layers(), c = measure(), card = $('card'), row = (t, v) => `<tr><td>${t}</td><td>${v}</td></tr>`;
  const g = two(a.gd, a.gr), s = two(a.sd, a.sr), won = (v, d, r) => v === 0 ? 'tied' : `went to ${v > 0 ? d : r} by ${Math.abs(v).toFixed(1)}`;
  card.innerHTML = `<header id="grab"><span class="k">County ${String(i + 1).padStart(2, '0')} of 99</span><button aria-label="Close card" id="cardx">×</button></header><div class="in"><h2>${esc(a.name)}</h2>
  ${on('results') ? `<p>The governor’s race ${won(g, 'Sand', 'Lahn')} points here. The U.S. Senate race ${won(s, 'Turek', 'Hinson')}.</p>` : ''}
  <p class="m">${esc(layName(c))}: ${esc(fmt(c, c[2](a)))}, ranked ${rank(c, i)} of 99</p>
  ${on('results') ? `<table><thead><tr><th>Two-party votes</th><th>Dem</th><th>Rep</th></tr></thead><tr><td>Governor</td><td>${n0(a.gd)}</td><td>${n0(a.gr)}</td></tr><tr><td>U.S. Senate</td><td>${n0(a.sd)}</td><td>${n0(a.sr)}</td></tr></table>` : ''}
  ${on('reg') ? `<h3>Active registered voters</h3><table>${row('Democrats', n0(a.d))}${row('Republicans', n0(a.r))}${row('No party', n0(a.n))}</table>` : ''}
  ${on('census') ? `<h3>People</h3><table>${row('Median age', a.age.toFixed(1))}${row('Household income', A.usd(a.inc))}${row('Bachelor’s or higher', a.ba.toFixed(1) + '%')}</table>` : ''}
  ${S.length ? `<h3>Senate districts listed here</h3>${S.map(q => `<div><button class="t" data-sd="${q.d}">${esc(q.name)}, district ${q.d}</button></div>`).join('')}` : ''}
  <div class="acts"><button class="t" data-cty="${esc(a.name)}">Compare with other counties</button></div></div>`;
  card.hidden = false; card.scrollTop = 0; if (center && !small()) { const px = T.x + k.c[0] * T.s, [x0, y0, x1, y1] = free(); if (px > x1 - 350 || px < x0 + 40) { T.x += (x0 + x1 - 330) / 2 - px; moved = true; } } if (small()) { const py = T.y + k.c[1] * T.s, lim = innerHeight - 52 - card.offsetHeight - 40; if (py > lim) T.y += lim - py; } ask();
}
function close() { sel = null; $('card').hidden = true; if (!moved && G) fit(); ask(); }

/* ---------- pointer, wheel, keys ---------- */
const at = (x, y) => { const i = Math.floor((x - T.x) / T.s / G.step), j = Math.floor((y - T.y) / T.s / G.step); return grid.get(j * 1000 + i) ?? null; };
function zoom(f, x, y) { const [a, b, c, d] = free(); x ??= (a + c) / 2; y ??= (b + d) / 2; const s = Math.max(fitS * .7, Math.min(fitS * 9, T.s * f)), k = s / T.s; T = { s, x: x - (x - T.x) * k, y: y - (y - T.y) * k }; moved = true; ask(); }
const P = new Map(); let down = null;
cv.addEventListener('pointerdown', e => { if (!G) return; cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); down = P.size === 1 ? { x: e.clientX, y: e.clientY, far: false } : null; $('tip').hidden = true; });
cv.addEventListener('pointermove', e => {
  if (!G) return; const q = P.get(e.pointerId);
  if (!q) { const h = at(e.clientX, e.clientY); cv.classList.toggle('hit', h != null); if (h !== hov) { hov = h; ask(); } if (h == null || e.pointerType === 'touch') $('tip').hidden = true; else { const c = measure(); A.showTip(C[h].name + '\n' + layName(c) + ': ' + fmt(c, c[2](C[h])), e.clientX, e.clientY); } return; }
  if (P.size === 2) { const [a, b] = [...P.values()], d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); P.set(e.pointerId, [e.clientX, e.clientY]); const [m, n] = [...P.values()], d1 = Math.hypot(m[0] - n[0], m[1] - n[1]); if (d0) zoom(d1 / d0, (m[0] + n[0]) / 2, (m[1] + n[1]) / 2); return; }
  if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) { down.far = true; cv.classList.add('pan'); } if (down?.far) { T.x += e.clientX - q[0]; T.y += e.clientY - q[1]; moved = true; ask(); } P.set(e.pointerId, [e.clientX, e.clientY]);
});
const up = e => { P.delete(e.pointerId); cv.classList.remove('pan'); if (e.type === 'pointerup' && down && !down.far && G) { const h = at(e.clientX, e.clientY); h == null ? close() : open(h); } down = null; };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { if (hov != null) { hov = null; ask(); } $('tip').hidden = true; });
cv.addEventListener('wheel', e => { e.preventDefault(); if (G) zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), e.clientX, e.clientY); }, { passive: false });
const reset = () => { fit(); if (!isDef()) { show = { seats: true, names: false, lines: true, dims: true }; if (layer !== 'gov') setLayer('gov'); else chrome(); fit(); } close(); };
document.querySelector('.zoom').addEventListener('click', e => { const z = e.target.dataset.z; if (z && G) z === 'fit' ? reset() : zoom(z === 'in' ? 1.5 : 1 / 1.5); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('qr').hidden) return hideQ(); if (!$('dlm').hidden) return menu(false); if (location.hash && location.hash !== '#map') { location.hash = 'map'; return; } if (small() && !document.body.classList.contains('nopanel')) return panel(false); return close(); }
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === '/') { e.preventDefault(); if (location.hash && location.hash !== '#map' && innerWidth <= 1180 && !small()) location.hash = 'map'; $('q').focus(); return; }
  if (document.body.classList.contains('insheet') || !G) return; const m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]; if (m && (e.target === cv || e.target === document.body)) { T.x += m[0]; T.y += m[1]; moved = true; ask(); e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoom(1.4); else if (e.key === '-') zoom(1 / 1.4); else if (e.key === '0') reset();
});
{ let g = null; $('card').addEventListener('pointerdown', e => { if (small() || !e.target.closest('header') || e.target.closest('button')) return; const b = $('card').getBoundingClientRect(); g = [e.clientX - b.left, e.clientY - b.top]; $('card').setPointerCapture(e.pointerId); }); $('card').addEventListener('pointermove', e => { if (!g) return; const c = $('card'); c.style.right = 'auto'; c.style.left = Math.max(0, Math.min(innerWidth - c.offsetWidth, e.clientX - g[0])) + 'px'; c.style.top = Math.max(0, Math.min(innerHeight - 90, e.clientY - g[1])) + 'px'; }); for (const t of ['pointerup', 'pointercancel']) $('card').addEventListener(t, () => g = null); }

/* ---------- panel, layers, links ---------- */
function panel(on) { document.body.classList.toggle('nopanel', !on); const b = $('ptog'); b.textContent = small() ? (on ? 'Close' : 'Guide') : (on ? 'Hide panel' : 'Show panel'); b.setAttribute('aria-expanded', on); $('side0').inert = !on; if (G && !moved) { fit(); ask(); } if (!small()) setTimeout(() => dispatchEvent(new Event('sheetwidth')), 320); }
$('ptog').addEventListener('click', () => panel(document.body.classList.contains('nopanel')));
$('nav').addEventListener('click', e => { if (small() && e.target.closest('a')) panel(false); });
document.querySelector('footer a').addEventListener('click', () => { if (small()) panel(false); });
$('lay').addEventListener('change', e => { const k = e.target.value; setLayer(k); $('lay').querySelector(':checked')?.focus(); });
$('tog').addEventListener('change', e => { show[e.target.dataset.tog] = e.target.checked; if (e.target.dataset.tog === 'dims' && !moved) fit(); ask(); });
$('strip').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.dataset.go ? location.hash = b.dataset.go : setLayer(b.dataset.lay); });
function district(d) { A.senator(d); $('dshow').value = 'all'; location.hash === '#districts' ? A.refresh() : location.hash = 'districts'; }
function county(n) { $('cq').value = n; location.hash === '#counties' ? A.refresh() : location.hash = 'counties'; }
$('card').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'cardx') close(); else if (b.dataset.sd) district(+b.dataset.sd); else if (b.dataset.cty) county(b.dataset.cty); });

/* ---------- search ---------- */
let idx = null, res = [], cur = 0;
function index() {
  const F = new Set(A.D.focus.senators.map(s => s.name)), polls = [...new Set(A.polls().map(p => p.pollster))], V = (h, k, v) => () => { if ($('iissue').options.length === 0) A.issues(); $('iissue').value = ''; $('iwho').value = ''; $(k).value = v; location.hash === '#' + h ? A.refresh() : location.hash = h; };
  return [...C.map((c, i) => [c.name + ' County', 'County', () => { location.hash = 'map'; open(i, 1); }]), ...A.D.focus.senators.map(s => [s.name, 'District ' + s.d, () => district(s.d)]), ...A.people().filter(p => !F.has(p.name)).map(p => [p.name, p.office || 'Person', V('issues', 'iwho', p.id)]), ...A.issueList().map(i => [i.name, 'Issue', V('issues', 'iissue', i.id)]), ...polls.map(p => [p, 'Pollster', () => { location.hash = 'record'; }]), ...A.VIEWS.filter(v => !A.HIDE.includes(v[0])).map(v => [v[1], 'View', () => { location.hash = v[0]; }])];
}
function hideQ() { $('qr').hidden = true; $('q').setAttribute('aria-expanded', 'false'); }
function look() { const q = $('q').value.trim().toLowerCase(); if (!q || !G) return hideQ(); idx = index(); res = idx.filter(r => r[0].toLowerCase().includes(q) || r[1].toLowerCase() === q).sort((a, b) => !a[0].toLowerCase().startsWith(q) - !b[0].toLowerCase().startsWith(q)).slice(0, 9); cur = 0; $('qr').innerHTML = res.length ? res.map((r, i) => `<button role="option" data-i="${i}" class="${i ? '' : 'on'}" tabindex="-1"><span>${esc(r[0])}</span><span class="k">${esc(r[1])}</span></button>`).join('') : '<p>Nothing in the guide matches that name.</p>'; $('qr').hidden = false; $('q').setAttribute('aria-expanded', 'true'); }
function go(i) { const r = res[i]; if (!r) return; $('q').value = ''; hideQ(); $('q').blur(); if (small()) panel(false); r[2](); }
$('q').addEventListener('input', look); $('q').addEventListener('focus', look);
$('q').addEventListener('keydown', e => { if ($('qr').hidden) return; if (e.key === 'Enter') { e.preventDefault(); go(cur); } const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && res.length) { e.preventDefault(); cur = (cur + d + res.length) % res.length; [...$('qr').children].forEach((b, i) => b.classList.toggle('on', i === cur)); } });
$('qr').addEventListener('pointerdown', e => e.preventDefault()); $('qr').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); });
function menu(on) { $('dlm').hidden = !on; $('dlb').setAttribute('aria-expanded', on); }
$('dlb').addEventListener('click', () => menu($('dlm').hidden)); document.addEventListener('pointerdown', e => { if (!e.target.closest('.dl')) menu(false); if (!e.target.closest('.find')) hideQ(); });

/* ---------- start ---------- */
let ww = innerWidth, wh = innerHeight, wasS = small(); addEventListener('resize', () => { if (small() !== wasS) { wasS = small(); panel(!wasS); } if (!G) return; if (!moved || ww !== innerWidth) fit(); ww = innerWidth; wh = innerHeight; ask(); });
window.FieldMap = {
  draw, sizes, layers, range, vals, fmt, layName, SAY, share, INK, PAPER, SANS, MONO, DOMAIN, get G() { return G; }, get C() { return C; }, get layer() { return measure(); }, isDef, open, setLayer,
  async sync() {
    if (this.busy) return; if (!G) { this.busy = true; try { G = window.__DATA?.geo || await (await fetch(A.BASE + 'data/geo.json')).json(); } catch { this.busy = false; $('dls').textContent = 'The map file did not load. Reload the page to try again.'; return; } this.busy = false; C = A.D.counties.counties; grid = new Map(); for (let i = 0; i < G.dots.length; i += 3) grid.set(G.dots[i + 1] * 1000 + G.dots[i], G.dots[i + 2]); chrome(); panel(!small()); fit(); t0 = performance.now(); document.fonts?.ready.then(ask); ask(); return; }
    chrome(); if (sel != null) open(sel); ask();
  }
};
if (A.D) window.FieldMap.sync();
}
