/* Downloads. Both images are laid out for their format; they are not screenshots. */
{
const G = window.Guide, $ = i => document.getElementById(i), NAME = 'chicago-and-vicinity-map', JOST = 'Jost, Futura, sans-serif', BOD = '"Libre Bodoni", Bodoni, Georgia, serif';
const img = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('image')); i.src = u; });
function kit(ctx) {
  const k = {
    t(s, x, y, size, o = {}) { ctx.font = `${o.i ? 'italic ' : ''}${o.w || 500} ${size}px ${o.b ? BOD : JOST}`; ctx.letterSpacing = (o.ls || 0) * size + 'px'; ctx.textAlign = o.al || 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.c || G.navy; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w; },
    lines(s, size, width, o = {}) { ctx.font = `${o.w || 500} ${size}px ${JOST}`; const L = []; let l = ''; for (const w of s.split(' ')) { const n = l ? l + ' ' + w : w; if (l && ctx.measureText(n).width > width) { L.push(l); l = w; } else l = n; } L.push(l); return L; },
    wrap(s, x, y, size, width, lh, o) { const L = k.lines(s, size, width, o); L.forEach((l, i) => k.t(l, x, y + i * lh, size, o)); return y + L.length * lh; },
    h(x0, x1, y, w = 2) { ctx.fillStyle = G.navy; ctx.fillRect(x0, y - w / 2, x1 - x0, w); },
    frame(x, y, w, h, u = 1) { ctx.strokeStyle = G.navy; ctx.lineWidth = 2.5 * u; ctx.strokeRect(x, y, w, h); ctx.lineWidth = 1.2 * u; ctx.strokeRect(x - 5 * u, y - 5 * u, w + 10 * u, h + 10 * u); },
    sign(r, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 44, s / 44); ctx.strokeStyle = G.navy; ctx.lineWidth = 2.2; ctx.stroke(new Path2D(G.US.includes(r) ? 'M9 3q6 4 13 0 7 4 13 0l6 8q-4 6-1 13 2 11-18 18Q2 35 4 24 7 17 3 11z' : 'M2 22a20 20 0 1 0 40 0a20 20 0 1 0-40 0z')); k.t(r, 22, 29, 19, { al: 'center' }); ctx.restore(); },
    /* part of the sheet (sx, sy, sw in map pixels) at x, y, width w */
    async map(x, y, w, h, sx, sy, sw, z, routes) { const q = w / sw, T = 1024 << z; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.imageSmoothingQuality = 'high';
      for (let r = Math.floor(sy / T); r * T < Math.min(G.H, sy + h / q); r++) for (let c = Math.floor(sx / T); c * T < Math.min(G.W, sx + sw); c++) { const i = await img(G.file(`t/${z}-${c}-${r}.webp`)); ctx.drawImage(i, x + (c * T - sx) * q, y + (r * T - sy) * q, (i.width << z) * q + .6, (i.height << z) * q + .6); }
      ctx.lineJoin = ctx.lineCap = 'round'; for (const r of routes) for (const [col, lw] of [[G.paper, 19], [G.red, 16]]) { const p = G.HW[r]; ctx.beginPath(); for (let i = 0; i < p.length; i += 2) ctx.lineTo(x + (p[i] - sx) * q, y + (p[i + 1] - sy) * q); ctx.strokeStyle = col; ctx.lineWidth = lw * q; ctx.stroke(); }
      ctx.restore(); },
  }; return k;
}
async function sheet(w, h, scale) { const cv = document.createElement('canvas'); cv.width = w * scale; cv.height = h * scale; const ctx = cv.getContext('2d'); if (!ctx) throw Error('canvas'); ctx.scale(scale, scale); const p = ctx.createPattern(await img(G.file('paper.webp')), 'repeat'); p.setTransform(new DOMMatrix([.5, 0, 0, .5, 0, 0])); ctx.fillStyle = p; ctx.fillRect(0, 0, w, h); return [cv, ctx, kit(ctx)]; }
const title = r => (G.US.includes(r) ? 'U.S. ' : 'Route ') + r, miles = r => Math.round(G.len(G.HW[r])), routes = () => G.on.length ? G.on : ['66'];
const CREDIT = 'Base map: Chicago and Vicinity, copyright Rand McNally & Company, about 1936 to 1940.', NOTE = 'Unofficial interactive edition; not affiliated with Rand McNally. Not for navigation. Site leverages AI generated content from Anthropic.';
async function social() {
  const [cv, ctx, k] = await sheet(1080, 1350, 1), m = 54, R = 1026, on = routes();
  k.t('A Story Field Guide', m, 74, 22, { w: 700 }); k.t('Field Guide Nº 013', R, 74, 22, { w: 700, al: 'right' });
  ctx.font = `800 100px ${JOST}`; k.t('CHICAGO', m - 4, 166, 92, { w: 800, ls: .09 }); k.t('AND VICINITY', R, 166, 50, { w: 800, ls: .04, al: 'right' });
  await k.map(m, 200, 972, 972, 96, 76, 5364, 1, on); k.frame(m, 200, 972, 972);
  k.t(on.length === 1 ? `${title(on[0])}, ${miles(on[0])} miles` : on.map(title).join(', ').slice(0, 52), m, 1228, 34, { b: 1, w: 700, c: G.red });
  k.wrap(on.length === 1 ? G.ROADS[on[0]] : 'Traced in red over the original printing.', m, 1262, 21, 972, 27);
  k.t(CREDIT, m, 1318, 16.5); k.t('storyfieldguideprojects.com', R, 1318, 16.5, { w: 700, al: 'right' }); return cv;
}
async function poster() {
  const [cv, ctx, k] = await sheet(1600, 6000, 3), m = 76, R = 1524, W = R - m, on = routes();
  k.t('A Story Field Guide', m, 120, 30, { w: 700 }); k.t('Field Guide Nº 013', R, 120, 30, { w: 700, al: 'right' });
  k.t('CHICAGO', m - 12, 376, 268, { w: 800, ls: .085 }); k.t('AND VICINITY', m - 6, 548, 165, { w: 800, ls: .063 });
  k.wrap('A Rand McNally road map from the years when Route 66 ended at the lake, Midway was the Municipal Airport, and O’Hare was a crossroads called Orchard Place.', m, 640, 32, 690, 43);
  k.wrap(`In red: ${on.map(title).join(', ')}, traced over the original printing. The names on the sheet place it at about 1936 to 1940.`, 840, 640, 32, 680, 43);
  let y = 850; await k.map(m, y, W, 1452, 96, 76, 5364, 0, on); k.frame(m, y, W, 1452); y += 1452 + 92;
  k.t('Look closer', m, y, 62, { b: 1, w: 700 }); y += 34; const cw = 704, ch = 430;
  const CLOSE = [['The Loop', 3580, 2600, 'State and Madison is the zero point of the city’s street numbering. Seaplanes landed just off Grant Park.'], ['Orchard Place', 1790, 1470, 'The future site of O’Hare. The airport code, ORD, still stands for Orchard Field.'], ['Chicago Municipal Airport', 2680, 3490, 'The city’s main airport at the time, renamed Midway in 1949.'], ['Niles Center', 2720, 1230, 'Renamed Skokie in 1940, which helps date the sheet.']];
  for (const [i, [n, x, cy, s]] of CLOSE.entries()) { const X = m + (i % 2) * (W - cw), Y = y + Math.floor(i / 2) * 590, sw = 1150; await k.map(X, Y, cw, ch, x - sw / 2, cy - sw * ch / cw / 2, sw, 0, on); k.frame(X, Y, cw, ch); k.t(n, X, Y + ch + 48, 34, { b: 1, w: 700 }); k.wrap(s, X, Y + ch + 80, 22, cw, 29); }
  y += 1180 + 62; k.h(m, R, y - 48, 2.5); k.t('Thirteen numbered routes', m, y + 24, 62, { b: 1, w: 700 }); y += 62;
  Object.keys(G.ROADS).forEach((r, i) => { const X = m + (i % 2) * (W - cw), Y = y + Math.floor(i / 2) * 84; k.sign(r, X, Y, 60); k.t(miles(r) + ' miles', X + 78, Y + 26, 25, { w: 700 }); k.wrap(G.ROADS[r], X + 200, Y + 24, 20, cw - 200, 26); });
  y += 7 * 84 + 62; k.h(m, R, y - 44, 2.5); k.t('Then and now', m, y + 26, 62, { b: 1, w: 700 }); y += 78;
  /* notes flow down four columns; the type shrinks until they fit */
  const notes = G.P.filter(p => p.note).sort((a, b) => a.n.localeCompare(b.n)), cols = 4, gap = 32, w = (W - gap * (cols - 1)) / cols, end = 5850; let size = 26, lay;
  for (; size > 11; size -= .5) { let c = 0, Y = y; lay = []; for (const p of notes) { const N = k.lines(p.n, size * 1.12, w, { w: 700 }), L = k.lines(p.note, size, w), h = N.length * size * 1.25 + L.length * size * 1.26 + size * .85; if (Y + h > end) { c++; Y = y; } lay.push([p, c, Y, N, L]); Y += h; } if (c < cols) break; }
  for (const [, c, Y, N, L] of lay) { const X = m + c * (w + gap); N.forEach((l, i) => k.t(l, X, Y + size + i * size * 1.25, size * 1.12, { w: 700 })); L.forEach((l, i) => k.t(l, X, Y + size + N.length * size * 1.25 + i * size * 1.26, size)); }
  k.h(m, R, 5884, 2.5); k.t(CREDIT + ' Expressway and route tracings made for this guide.', m, 5918, 18); k.t(NOTE + ' v1.0 - updated 01/01/27', m, 5944, 18); k.t('storyfieldguideprojects.com', R, 5918, 18, { w: 700, al: 'right' }); return cv;
}
/* one self-contained file: every tile, font and data file is written into the page */
const uri = async u => { const r = await fetch(u); if (!r.ok) throw Error('fetch'); const b = await r.blob(); return new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); }); };
const text = async u => { const r = await fetch(u); if (!r.ok) throw Error('fetch'); return r.text(); };
async function html() {
  const A = 'assets/chicago/', names = ['paper.webp', 'wear.png', 'roads.json', 'highways.json', 'expressways.json']; for (let z = 0; z < 4; z++) for (let c = 0; c * (1024 << z) < G.W; c++) for (let r = 0; r * (1024 << z) < G.H; r++) names.push(`t/${z}-${c}-${r}.webp`);
  const files = Object.fromEntries(await Promise.all(names.map(async n => [n, await uri(A + n)])));
  let [page, css, map, exp] = await Promise.all(['chicago-and-vicinity-map.html', A + 'guide.css', A + 'map.js', A + 'export.js'].map(text));
  const refs = [...new Set([...css.matchAll(/url\(([^)#][^)]*)\)/g)].map(m => m[1]))]; for (const u of refs) css = css.split(`url(${u})`).join(`url(${files[u] || await uri(A + u)})`);
  const tag = s => '<script>' + s.replace(/<\/script/gi, '<\\/script') + '<\/script>';
  page = page.replace(/<link rel="(icon|apple-touch-icon)"[^>]*>/g, '').replace('href="./"', 'href="https://storyfieldguideprojects.com/"').replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>').replace(/<script src="assets\/chicago\/map\.js"><\/script><script src="assets\/chicago\/export\.js"><\/script>/, () => tag('window.__FILES=' + JSON.stringify(files)) + tag(map) + tag(exp));
  return new Blob([page], { type: 'text/html' });
}
/* write 300 dpi into the PNG header */
function crc(b) { let c = ~0; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xEDB88320 : c >>> 1; } return ~c >>> 0; }
async function dpi(blob, d) { const h = new Uint8Array(await blob.slice(0, 33).arrayBuffer()), p = new Uint8Array(21), v = new DataView(p.buffer), n = Math.round(d / .0254); v.setUint32(0, 9); p.set([112, 72, 89, 115], 4); v.setUint32(8, n); v.setUint32(12, n); p[16] = 1; v.setUint32(17, crc(p.subarray(4, 17))); return new Blob([h, p, blob.slice(33)], { type: 'image/png' }); }
const png = cv => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(Error('size')), 'image/png'));
async function make(kind) {
  if (kind === 'html') return ['.html', await html()];
  await Promise.all(['500 20px', '700 20px', '800 20px'].map(f => document.fonts.load(f + ' Jost')).concat(document.fonts.load('700 20px "Libre Bodoni"')));
  const cv = await (kind === 'social' ? social : poster)(); let b = await png(cv); if (kind === 'poster') b = await dpi(b, 300); cv.width = cv.height = 0; return [kind === 'social' ? '-social-1080x1350.png' : '-poster-16x60in-300dpi.png', b];
}
if (window.__FILES) document.querySelector('[data-ex=html]').hidden = true;
$('dlm').addEventListener('click', async e => {
  const b = e.target.closest('[data-ex]'); if (!b || !G.HW) return; const all = $('dlm').querySelectorAll('button'), st = $('dls'), kind = b.dataset.ex; all.forEach(x => x.disabled = true); st.textContent = kind === 'poster' ? 'Drawing the poster. This can take a minute.' : 'Preparing the file…'; await new Promise(r => setTimeout(r, 40));
  try { const [ext, blob] = await make(kind), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = NAME + ext; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); st.textContent = 'Done. The images use the routes now traced in red.'; }
  catch (x) { st.textContent = kind === 'poster' ? 'This browser could not make an image that large. Try a desktop browser, or the social post.' : 'The file could not be made. Try again.'; }
  all.forEach(x => x.disabled = false);
});
window.GuideExport = { social, poster, html, make };
}
