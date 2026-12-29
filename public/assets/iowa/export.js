/* Downloads. The two images are laid out for their format; they are not screenshots. */
{
const A = window.App, F = window.FieldMap, $ = i => document.getElementById(i), { INK, PAPER, SANS, MONO } = F, FILE = 'iowa-race-data-desk';
const DATE = 'Certified results, November 3, 2026. Data gathered through December 29, 2026.';
function kit(ctx) {
  const k = {
    t(s, x, y, size, o = {}) { ctx.font = `${o.w || 400} ${size}px ${o.mono ? MONO : SANS}`; ctx.letterSpacing = (o.ls ?? (o.mono ? .02 : size > 34 ? -.048 : -.01)) * size + 'px'; ctx.textAlign = o.al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.c || INK; ctx.globalAlpha = o.a || 1; ctx.fillText(s, x, y); ctx.globalAlpha = 1; const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w; },
    wrap(s, x, y, size, width, lh, o = {}) { ctx.font = `${o.w || 400} ${size}px ${o.mono ? MONO : SANS}`; ctx.letterSpacing = (o.ls ?? (size > 34 ? -.048 : -.01)) * size + 'px'; let line = ''; const L = []; for (const w of s.split(' ')) { const n = line ? line + ' ' + w : w; if (ctx.measureText(n).width > width && line) { L.push(line); line = w; } else line = n; } L.push(line); L.forEach((l, i) => k.t(l, x, y + i * lh, size, o)); return y + (L.length - 1) * lh; },
    h(x0, x1, y, w = 1, a = 1) { ctx.globalAlpha = a; ctx.fillStyle = INK; ctx.fillRect(x0, y - w / 2, x1 - x0, w); ctx.globalAlpha = 1; },
    v(x, y0, y1, w = 1) { ctx.fillStyle = INK; ctx.fillRect(x - w / 2, y0, w, y1 - y0); },
    strip(x, y, w, h, f) { const R = A.L.RACES, g = R['2026 Governor'].result, s = R['2026 Senate'].result, W = z => F.C.filter(c => c[z + 'd'] > c[z + 'r']).length, cw = w / 4; [['Governor', 'D +' + g.toFixed(1), 'Rob Sand over Zach Lahn'], ['U.S. Senate', 'D +' + s.toFixed(1), 'Josh Turek over Ashley Hinson'], ['Counties carried', `${W('g')} and ${W('s')}`, 'by Sand and by Turek, of 99'], ['The gap', (g - s).toFixed(1) + ' pts', 'between the two margins']].forEach((c, i) => { const X = x + i * cw, last = i === 3, col = last ? PAPER : INK, p = f * .9; if (last) { ctx.fillStyle = INK; ctx.fillRect(X, y, cw, h); } else if (i) k.v(X, y, y + h, f / 14); const pad = i ? p : 0; k.t(c[0], X + pad, y + f * 1.9, f, { c: col }); k.t('0' + (i + 1), X + cw - p, y + f * 1.9, f * .9, { mono: 1, al: 'right', c: col }); k.t(c[1], X + pad, y + h - f * 2.5, f * 2.7, { w: 500, c: col }); k.wrap(c[2], X + pad, y + h - f * .95, f * .88, cw * 2, f, { c: col }); }); k.h(x, x + w, y, f / 14); k.h(x, x + w, y + h, f / 14); },
    map(x, y, w, c, u, o = {}) { const s = w / F.G.W; F.draw(ctx, { x, y, s, u, sz: F.sizes(c), c, seats: o.seats, labels: 1, names: o.names, lines: 1, dims: 1, clip: o.clip }); return y + F.G.H * s; },
    legend(x, y, c, f, gap) { const [lo, hi] = F.range(c); let X = x; for (const [z, t] of [[.16, 'Lowest, ' + F.fmt(c, lo)], [.9, 'Highest, ' + F.fmt(c, hi) + (c[0] === 'act' ? ' and up' : '')]]) { ctx.fillStyle = INK; for (let i = 0; i < 18; i++) { const st = f * .62, q = st * z; ctx.fillRect(X + (i % 6 + .5) * st - q / 2, y - f * .95 + (Math.floor(i / 6) - .1) * st - q / 2 + st * .3, q, q); } X += f * 4.4; X += k.t(t, X, y, f, { mono: 1 }) + gap; } if (F.DOMAIN[c[0]] || c[0] === 'reg') { ctx.strokeStyle = INK; ctx.lineWidth = f * .13; ctx.strokeRect(X, y - f * .95, f * 2.6, f * 1.1); X += f * 3.3; k.t(c[0] === 'reg' ? 'More Democrats registered' : 'Carried by the Democrat', X, y, f, { mono: 1 }); } }
  }; return k;
}
const HEAD = { gov: 'Governor: Sand over Lahn', sen: 'U.S. Senate: Turek over Hinson', split: 'Where Sand ran ahead of Turek', reg: 'Who is registered', act: 'Where the voters are', ba: 'Who finished college', inc: 'What households earn', age: 'How old the counties are' };
const head = c => HEAD[c[0]] || F.layName(c), cap = s => s[0].toUpperCase() + s.slice(1);
const say = c => F.SAY[c[0]] || 'the uploaded figure “' + c[1] + '”';
function canvas(w, h, scale) { const cv = document.createElement('canvas'); cv.width = w * scale; cv.height = h * scale; const ctx = cv.getContext('2d'); if (!ctx) throw Error('canvas'); ctx.scale(scale, scale); ctx.fillStyle = PAPER; ctx.fillRect(0, 0, w, h); return [cv, ctx, kit(ctx)]; }
function social() {
  const [cv, ctx, k] = canvas(1080, 1350, 1), c = F.layer, m = 54, R = 1080 - m;
  k.t('HOW IOWA VOTED IN 2026', m, 72, 17, { mono: 1, ls: .08 }); k.t('FIELD GUIDE № 012', R, 72, 17, { mono: 1, ls: .08, al: 'right' });
  k.t('Iowa Race', m - 6, 188, 128, { w: 500, ls: -.058 }); k.t('Data Desk.', m - 6, 302, 128, { w: 500, ls: -.058 });
  k.wrap('Iowa elected a Democratic governor and a Democratic senator on the same night, by very different margins.', 700, 208, 24, 330, 32);
  k.strip(m, 346, R - m, 146, 18);
  k.t(head(c), m, 538, 24, { w: 500 }); k.t('BY COUNTY', R, 538, 16, { mono: 1, al: 'right' });
  ctx.save(); ctx.beginPath(); ctx.rect(0, 556, 1080, 664); ctx.clip(); k.map(m + 46, 604, 906, c, 1.35, { clip: [m, 556, R, 1216] }); ctx.restore();
  k.h(m, R, 1226, 1.3); k.legend(m, 1262, c, 16, 34);
  k.t(DATE, m, 1300, 15.5); k.t('Sources: Iowa Secretary of State, State of Iowa, U.S. Census Bureau.', m, 1322, 15.5);
  k.t('A STORY FIELD GUIDE PROJECT', R, 1322, 14, { mono: 1, al: 'right' }); return cv;
}
function poster() {
  const [cv, ctx, k] = canvas(1600, 6000, 3), m = 76, R = 1600 - m, W = R - m, all = F.layers(), c1 = F.layer, c2 = all.find(c => c[0] === (c1[0] === 'gov' ? 'sen' : 'gov')) || all.find(c => c !== c1), two = A.two;
  k.t('HOW IOWA VOTED IN 2026', m, 118, 22, { mono: 1, ls: .08 }); k.t('FIELD GUIDE № 012', R, 118, 22, { mono: 1, ls: .08, al: 'right' }); k.t('A STORY FIELD GUIDE PROJECT', R, 148, 18, { mono: 1, ls: .08, al: 'right' });
  k.t('Iowa Race', m - 14, 350, 296, { w: 500, ls: -.06 }); k.t('Data Desk.', m - 14, 612, 296, { w: 500, ls: -.06 });
  k.wrap('Iowa elected a Democratic governor and a Democratic senator on the same night, by very different margins. Rob Sand won 26 of 99 counties and the state by eleven points.'.replace('26', F.C.filter(c => c.gd > c.gr).length), m, 700, 30, 700, 41);
  k.wrap('Each county holds the same grid of dots. The dots grow with the figure being mapped, so dark counties are high and pale counties are low. The dots do not show where people live.', 850, 700, 25, 670, 35);
  k.strip(m, 890, W, 190, 24); let y = 1130;
  for (const [i, c] of [c1, c2].filter(Boolean).entries()) { k.t(head(c), m, y + 22, 46, { w: 500 }); k.t(i ? 'MAP 02' : 'MAP 01', R, y + 20, 19, { mono: 1, al: 'right' }); k.t('Dot size: ' + say(c), m, y + 62, 22); const b = k.map(m + 50, y + 160, 1290, c, 2, { seats: !i, names: !!i, clip: [m, y + 90, R, y + 1026] }); k.legend(m, b + 68, c, 19, 50); y = b + 104; k.h(m, R, y, 1.8); y += 46; }
  /* pollsters and the widest gaps */
  const top = y, mid = m + W * .56, rec = A.L.record(A.polls().filter(p => !p.up), A.L.RACES), E = rec.flatMap(g => g.errs), low = E.filter(e => e.miss < 0).length, mx = Math.max(...rec.map(g => g.abs));
  k.t('Most polls missed low.', m, y + 26, 46, { w: 500 }); k.wrap(`${low} of ${E.length} final polls showed the Democrat doing worse than the result. Bars give each firm’s average miss, in points.`, m, y + 68, 21, mid - m - 60, 29);
  let z = y + 150; for (const g of rec) { k.h(m, mid - 36, z - 21, 1, .3); k.t(g.name.length > 27 ? g.name.slice(0, 26) + '…' : g.name, m, z, 19); ctx.fillStyle = INK; ctx.fillRect(m + 300, z - 14, g.abs / mx * (mid - m - 430), 16); k.t(g.abs.toFixed(1), mid - 36, z, 18, { mono: 1, al: 'right' }); z += 31; }
  const gap = F.C.map(c => [c.name, two(c.gd, c.gr) - two(c.sd, c.sr)]).sort((a, b) => b[1] - a[1]).slice(0, 14), X = mid + 36; k.t('Where the gap was widest.', X, y + 26, 46, { w: 500 }); k.wrap('How far Sand’s margin ran ahead of Turek’s, in points.', X, y + 68, 21, 560, 29);
  let q = y + 150; gap.forEach((g, i) => { k.h(X, R, q - 21, 1, .3); k.t(String(i + 1).padStart(2, '0'), X, q, 17, { mono: 1, a: .75 }); k.t(g[0], X + 48, q, 19); ctx.fillStyle = INK; ctx.fillRect(X + 230, q - 14, g[1] / gap[0][1] * (R - X - 320), 16); k.t('+' + g[1].toFixed(1), R, q, 18, { mono: 1, al: 'right' }); q += 31; });
  y = Math.max(z, q) + 6; k.v(mid, top - 46, y, 1.8); k.h(m, R, y, 1.8);
  /* register of all 99 counties */
  y += 52; k.t('County register', m, y + 16, 46, { w: 500 }); k.t('TWO-PARTY MARGIN, IN POINTS', R, y + 14, 19, { mono: 1, al: 'right' }); y += 62; const cw = (W - 60) / 2, room = 5870 - y - 40, rh = Math.min(38, room / 50);
  for (let col = 0; col < 2; col++) { const x = m + col * (cw + 60); for (const [t, d] of [['No.', 0], ['County', 60]]) k.t(t, x + d, y, 18); for (const [t, d] of [['Governor', cw - 260], ['Senate', cw - 120], ['Gap', cw]]) k.t(t, x + d, y, 18, { al: 'right' }); k.h(x, x + cw, y + 12, 1.6);
    F.C.slice(col * 50, col * 50 + 50).forEach((c, i) => { const Y = y + 12 + (i + .72) * rh, g = two(c.gd, c.gr), s = two(c.sd, c.sr); k.t(String(col * 50 + i + 1).padStart(2, '0'), x, Y, 16, { mono: 1, a: .75 }); k.t(c.name, x + 60, Y, 19, { w: g > 0 ? 600 : 400 }); k.t(A.lead(g), x + cw - 260, Y, 17, { mono: 1, al: 'right' }); k.t(A.lead(s), x + cw - 120, Y, 17, { mono: 1, al: 'right' }); k.t((g - s < 0 ? '−' : '+') + Math.abs(g - s).toFixed(1), x + cw, Y, 17, { mono: 1, al: 'right' }); k.h(x, x + cw, y + 12 + (i + 1) * rh, 1, .3); }); }
  k.t('Bold names mark counties Sand carried.', m + cw + 60, y + 12 + 49.72 * rh, 18);
  k.h(m, R, 5880, 1.8); k.t(DATE + ' Sources: Iowa Secretary of State, State of Iowa, U.S. Census Bureau, VoteHub and pollster releases.', m, 5914, 17.5); k.t('Unofficial compilation of public records and published polls. Site leverages AI generated content from Anthropic. v1.0 - updated 12/29/26', m, 5940, 17.5); k.t('storyfieldguideprojects.com', R, 5940, 17, { mono: 1, al: 'right' }); return cv;
}
/* write 300 dpi into the PNG header */
function crc(b) { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xEDB88320 : c >>> 1; } return ~c >>> 0; }
async function dpi(blob, d) { const h = new Uint8Array(await blob.slice(0, 33).arrayBuffer()), p = new Uint8Array(21), v = new DataView(p.buffer), n = Math.round(d / .0254); v.setUint32(0, 9); p.set([112, 72, 89, 115], 4); v.setUint32(8, n); v.setUint32(12, n); p[16] = 1; v.setUint32(17, crc(p.subarray(4, 17))); return new Blob([h, p, blob.slice(33)], { type: 'image/png' }); }
const png = cv => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(Error('size')), 'image/png'));
async function make(kind) {
  if (kind === 'html') { const r = await fetch(A.BASE + 'offline.html'); if (!r.ok) throw Error('fetch'); return ['html', new Blob([await r.arrayBuffer()], { type: 'text/html' })]; }
  await Promise.all(['500 40px Archivo', '400 20px Archivo', '600 20px Archivo', '400 20px "Geist Mono"', '500 20px "Geist Mono"'].map(f => document.fonts.load(f, 'Iowa №')));
  if (kind === 'social') return ['social-1080x1350.png', await png(social())];
  const cv = poster(), b = await dpi(await png(cv), 300); cv.width = cv.height = 0; return ['poster-16x60in-300dpi.png', b];
}
if (window.__DATA) document.querySelector('[data-ex=html]').hidden = true;
let dl = null; const wait = window.claude ? window.claude.use('downloads').then(d => { dl = d; if (!d) document.querySelector('.dl').hidden = true; }).catch(() => {}) : null;
async function save([ext, blob]) { const name = FILE + (ext === 'html' ? '.html' : '-' + ext); if (window.claude) { await wait; if (!dl) throw Error('off'); return dl.save({ filename: name, data: blob }); } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
$('dlm').addEventListener('click', async e => {
  const b = e.target.closest('[data-ex]'); if (!b || !F.G) return; const all = $('dlm').querySelectorAll('button'), st = $('dls'); all.forEach(x => x.disabled = true); st.textContent = b.dataset.ex === 'poster' ? 'Drawing the poster. This can take a few seconds.' : 'Preparing the file.'; await new Promise(r => setTimeout(r, 40));
  try { await save(await make(b.dataset.ex)); st.textContent = 'Done. The images use the layer now on the map.'; } catch (x) { st.textContent = /declin|cancel|denied/i.test(x?.code || x?.message || '') ? 'The file was not saved.' : b.dataset.ex === 'poster' ? 'This browser could not make an image that large. Try a desktop browser, or the social post.' : 'The file could not be made. Try again.'; } all.forEach(x => x.disabled = false);
});
window.GuideExport = { social, poster, make };
}
