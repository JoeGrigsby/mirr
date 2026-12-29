{
const BASE = new URL('.', document.currentScript?.src || location.href).href, PUB = !window.claude; document.body.classList.toggle('pub', PUB);
const L = window.Logic, $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const n0 = v => v == null ? '–' : Math.round(v).toLocaleString('en-US'), usd = v => (v < 0 ? '−$' : '$') + n0(v == null ? v : Math.abs(v)), pct = (v, d = 1) => v == null ? '–' : v.toFixed(d) + '%';
const big = v => v >= 1e6 ? '$' + (v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? '$' + Math.round(v / 1e3) + 'K' : '$' + Math.round(v);
const lead = (v, d = 1) => { if (v == null) return '–'; const a = Math.abs(v).toFixed(d); return +a === 0 ? 'Even' : (v > 0 ? 'D' : 'R') + ' +' + a; };
const day = (s, y) => new Date(s + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', ...(y ? { year: 'numeric' } : {}) });
const href = u => /^https:\/\//.test(u || '') ? esc(u) : null;

const SRC = [
  { id: 'votehub', name: 'VoteHub', kind: 'poll', what: 'Individual polls', terms: 'Listed as CC BY 4.0. Credit VoteHub.', url: 'https://votehub.com', how: '' },
  { id: 'marist', name: 'Marist release', kind: 'poll', what: 'October poll, both races', terms: 'Published release. Credit Marist.', url: 'https://maristpoll.marist.edu/polls/2026-midterm-elections-in-iowa-october-2026/' },
  { id: 'emerson', name: 'Emerson release', kind: 'poll', what: 'October poll, both races', terms: 'Published release. Credit Emerson.', url: 'https://emersoncollegepolling.com/iowa-2026-poll-u-s-senate-race-tightens-sand-maintains-edge-for-governor/' },
  { id: 'release', name: 'AtlasIntel and Rasmussen', kind: 'poll', what: 'Final polls, both races, missing from VoteHub', terms: 'Published polls. Credit AtlasIntel and Rasmussen Reports.', url: 'https://atlasintel.org/poll/usa-iowa-atlaspollstergraph-poll-2026-11-02' },
  { id: 'rcp', name: 'RealClearPolling', kind: 'avg', what: 'Averages, as quoted on Wikipedia', terms: 'Terms bar commercial or unauthorized redistribution, so nothing is copied from the site. No live figures are included.', url: 'https://www.realclearpolling.com/terms-of-service' },
  { id: 'silver', name: 'Silver Bulletin', kind: 'avg', what: 'Averages, as quoted on Wikipedia', terms: 'All rights reserved, and the forecast is for paid subscribers. No live figures are included.', url: 'https://www.natesilver.net' },
  { id: 'reg', name: 'Voter registration', kind: 'data', what: 'By county and district, monthly', terms: 'CC BY 4.0, State of Iowa', url: 'https://data.iowa.gov/catalog/dataset/1014' },
  { id: 'results', name: 'Election results', kind: 'data', what: '2026 certified, by county; Senate district races', terms: 'Public record. District races come from Wikipedia and Poliwave, not the state canvass.', url: 'https://sos.iowa.gov/sites/default/files/2026-12/1.%20Canvass%20Summary.pdf' },
  { id: 'statefin', name: 'State campaign finance', kind: 'data', what: 'Committee totals and outside spending', terms: 'CC BY-NC. Iowa Code 68B.32A(7) bars commercial use.', url: 'https://data.iowa.gov/catalog/dataset/917', warn: true },
  { id: 'fec', name: 'FEC', kind: 'data', what: 'U.S. Senate candidate totals', terms: 'Public record', url: 'https://www.fec.gov/data/candidate/S6IA00298/?cycle=2026' },
  { id: 'census', name: 'Census', kind: 'data', what: 'Age, income and education by county', terms: 'Public domain', url: 'https://data.iowa.gov/catalog/dataset/530' }
];
const FEC = [{ name: 'Josh Turek', cls: 'd', raised: 29215914.02, spent: 28336209.80, cash: 879704.22 }, { name: 'Ashley Hinson', cls: 'r', raised: 15598096.60, spent: 17437295.35, cash: 88876.65 }];
const VIEWS = [['districts', 'Districts'], ['issues', 'Issues'], ['attacks', 'Attacks'], ['events', 'Events'], ['debates', 'Debate prep'], ['money', 'Money'], ['polls', 'Polls'], ['record', 'Pollster record'], ['counties', 'Counties'], ['sources', 'Sources']];
const srcName = id => SRC.find(s => s.id === id)?.name || (id === 'internal' ? 'Internal polls' : 'Other uploads');

let D, db = null, uploads = [], set = { weights: {}, off: {} }, pick = 35, cs = { k: 'name', dir: 1 }, draft = null, ready = false;
const on = id => !set.off[id];
const weights = () => Object.fromEntries([...SRC.filter(s => s.kind === 'poll').map(s => s.id), 'internal', 'other'].map(id => [id, on(id) ? set.weights[id] ?? 1 : 0]));
const upPolls = k => uploads.filter(u => u.kind === k).flatMap(u => u.rows.map(r => ({ ...r, up: u.id, sample: u.sample })));
const polls = () => [...D.polls.polls, ...upPolls('poll')];
const avgs = () => [...D.polls.averages, ...upPolls('avg').map(r => ({ ...r, asof: r.end }))].filter(a => on(a.src));

/* tooltips */
const tip = $('tip');
const showTip = (t, x, y) => { tip.textContent = t; tip.hidden = false; const b = tip.getBoundingClientRect(); tip.style.left = Math.max(8, Math.min(x + 14, innerWidth - b.width - 8)) + 'px'; tip.style.top = Math.max(8, y - b.height - 12) + 'px'; };
addEventListener('pointermove', e => { if (e.target.id === 'map') return; const m = e.target.closest?.('[data-t]'); m ? showTip(m.dataset.t, e.clientX, e.clientY) : tip.hidden = true; });
addEventListener('focusin', e => { const m = e.target.closest?.('[data-t]'); if (m) { const b = m.getBoundingClientRect(); showTip(m.dataset.t, b.left, b.top); } else tip.hidden = true; });

addEventListener('click', e => { const a = e.target.closest?.('a[href^="https:"]'); if (a && !a.classList.contains('back')) { a.target = '_blank'; a.rel = 'noopener'; } }, true);

/* districts */
const seatMargin = s => s.rep == null ? null : 100 * (s.dem - s.rep) / (s.dem + s.rep);
const edge = (r) => 100 * (r[0] - r[1]) / r[3];
function measures() {
  const m = [];
  if (on('reg')) m.push(['edge', 'Registration lead', s => edge(s.reg), 'Registered Democrats minus Republicans, as a share of active voters.'], ['shift', 'Registration change since Dec 2022', s => edge(s.reg) - edge(s.reg22), 'Change in the registration lead, in points, December 2022 to December 2026.']);
  if (on('results')) m.push(['seat', 'Last race for the seat', seatMargin, 'Two-party margin in the last general or special election for the seat. Blank where no Republican ran.']);
  uploads.filter(u => u.kind === 'district').forEach(u => u.cols.forEach((c, i) => m.push([u.id + ':' + i, c + ' (' + u.name + ')', s => u.rows.find(r => r.place === s.d)?.v[i] ?? null, 'From an upload' + (u.sample ? ', sample data.' : '.'), 'raw'])));
  return m;
}
const status = { reelected: 'Re-elected', mid: 'Mid-term', leaving: 'Leaving', lost: 'Lost in November' };
function options(el, list, keep) { const v = el.value || keep; el.innerHTML = list.map(([a, b]) => `<option value="${esc(a)}">${esc(b)}</option>`).join(''); el.value = list.some(x => x[0] === v) ? v : list[0]?.[0] ?? ''; }
function districts() {
  const all = D.focus.senators, M = measures(); options($('dmeas'), M.map(m => [m[0], m[1]]));
  const m = M.find(x => x[0] === $('dmeas').value), stay = all.filter(s => s.status === 'reelected' || s.status === 'mid');
  $('dh').textContent = `${stay.length} of the 18 senators return in January`;
  const fell = all.filter(s => edge(s.reg) < edge(s.reg22)).length, behind = all.filter(s => s.reg[0] < s.reg[1]);
  $('dp').textContent = on('reg') ? `Democrats' registration lead has shrunk in ${fell} of these 18 districts since December 2022. Republicans outnumber Democrats in ${behind.length}: districts ${behind.map(s => s.d).join(', ').replace(/, (\d+)$/, ' and $1')}.` : '';
  if (!m) { $('dlist').innerHTML = '<p>Turn on voter registration or election results under Sources to compare districts.</p>'; $('dends').textContent = $('dnote').textContent = ''; side(); return; }
  const f = $('dshow').value; let L1 = all.filter(s => f === 'all' || (f === 'stay' ? stay.includes(s) : f === 'go' ? !stay.includes(s) : s.next === 2028));
  L1 = L1.map(s => ({ s, v: m[2](s) })).sort((a, b) => $('dsort').value === 'd' ? a.s.d - b.s.d : (a.v ?? 1e9) - (b.v ?? 1e9));
  const raw = m[4] === 'raw', V = all.map(m[2]).filter(v => v != null), hi = Math.max(0, ...V) || 1, lo = Math.min(0, ...V), span = hi - lo, z = -lo / span * 100;
  $('dends').innerHTML = raw ? '' : `<span>${m[0] === 'shift' ? 'Toward Republicans' : 'Republican lead'}</span><span>${m[0] === 'shift' ? 'Toward Democrats' : 'Democratic lead'}</span>`;
  $('dlist').innerHTML = L1.map(({ s, v }) => { const w = v == null ? 0 : Math.abs(v) / span * 100, t = v == null ? (m[0] === 'seat' ? 'No R' : '–') : raw ? n0(v) : lead(v);
    return `<button class="row" data-d="${s.d}" aria-pressed="${s.d === pick}"><span><b>${esc(s.name)}</b><small>District ${s.d}, ${status[s.status][0].toLowerCase() + status[s.status].slice(1)}</small></span><span class="trk" style="--z:${z}%">${v == null ? '' : `<i class="${raw ? 'k' : v < 0 ? 'r l' : 'd'}" style="width:${w}%;left:${v < 0 ? z - w : z}%"></i>`}</span><span class="v">${t}</span></button>`; }).join('');
  $('dnote').textContent = m[3] + (m[0] === 'edge' ? ` Voter file of ${day(D.focus.regDate, 1)}.` : '');
  side();
}
function side() {
  const s = D.focus.senators.find(x => x.d === pick), x = seatMargin(s), P = upPolls('poll').filter(p => p.race === 'SD ' + s.d).sort((a, b) => b.end < a.end ? -1 : 1);
  const extra = uploads.filter(u => u.kind === 'district').flatMap(u => u.cols.map((c, i) => [c, u.rows.find(r => r.place === s.d)?.v[i], u.sample])).filter(e => e[1] != null);
  let h = `<h2>${esc(s.name)}</h2><p class="m">Senate District ${s.d}, ${esc(s.county)} County. State House districts ${2 * s.d - 1} and ${2 * s.d}.</p><p>${esc(s.note)}.${s.d === 14 ? ' No date is set yet.' : ` The seat is next up in ${s.next}.`}</p>`;
  if (on('results')) h += `<h3>${s.lastName === '2025 special' ? 'December 2025 special election' : s.lastName.replace(/(\d+) general/, '$1 general election')}</h3><table><tr><td>Democrat</td><td>${n0(s.dem)}</td></tr><tr><td>${s.opp ? esc(s.opp) + ' (R)' : 'Republican'}</td><td>${s.rep == null ? 'None ran' : n0(s.rep)}</td></tr>${x == null ? '' : `<tr><td>Two-party margin</td><td><b>${lead(x, Math.abs(x) < 1 ? 2 : 1)}</b></td></tr>`}</table>`;
  if (on('reg')) { const T = s.trend.map(t => t[1]), hi = Math.max(0, ...T), lo = Math.min(0, ...T), W = 300, H = 74, X = i => i / (T.length - 1) * W, Y = v => 6 + (hi - v) / (hi - lo || 1) * (H - 12);
    h += `<h3>Active registered voters</h3><table><tr><td>Democrats</td><td>${n0(s.reg[0])}</td></tr><tr><td>Republicans</td><td>${n0(s.reg[1])}</td></tr><tr><td>No party</td><td>${n0(s.reg[2])}</td></tr></table>
    <p class="m" style="margin-top:12px">Democrats minus Republicans, since December 2022. Now ${s.reg[0] - s.reg[1] > 0 ? '+' : '−'}${n0(Math.abs(s.reg[0] - s.reg[1]))}, was ${T[0] > 0 ? '+' : '−'}${n0(Math.abs(T[0]))}.</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend in registration lead"><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--mute)"/><polyline points="${T.map((v, i) => X(i) + ',' + Y(v)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="${W}" cy="${Y(T.at(-1))}" r="4" fill="var(--ink)"/>${s.trend.map((t, i) => `<rect x="${X(i) - W / T.length / 2}" y="0" width="${W / T.length}" height="${H}" fill="transparent" data-t="${t[0]}: ${lead(t[1], 0).replace('+', '+')} voters"/>`).join('')}</svg>`; }
  if (on('statefin')) h += `<h3>Campaign committee, 2025 and 2026</h3><table><tr><td>Raised</td><td>${usd(s.raised)}</td></tr><tr><td>From Iowa addresses</td><td>${s.raised ? Math.round(100 * s.iowa / s.raised) : 0}%</td></tr><tr><td>Spent</td><td>${usd(s.spent)}</td></tr></table>`;
  if (!PUB) h += '<h3>Uploaded data</h3>' + (extra.length ? `<table>${extra.map(e => `<tr><td>${esc(e[0])}${e[2] ? ' <span class="tag s">Sample</span>' : ''}</td><td>${esc(e[1].toLocaleString('en-US'))}</td></tr>`).join('')}</table>` : '') + (P.length ? `<table>${P.map(p => `<tr><td>${esc(p.pollster)}, ${day(p.end, 1)}${p.sample ? ' <span class="tag s">Sample</span>' : ''}</td><td>${lead(p.dem - p.rep)}</td></tr>`).join('')}</table>` : '') + (extra.length || P.length ? '' : `<p class="m">Nothing uploaded for this district. Use “SD ${s.d}” as the race in a poll file to show it here.</p>`);
  $('dside').innerHTML = h;
}

/* polls */
const raceInfo = r => { const k = L.RACES[r]; if (k) return k; const p = polls().find(p => p.race === r); return { dem: p?.demName || 'Democrat', rep: p?.repName || 'Republican' }; };
function pollView() {
  const races = [...new Set([...Object.keys(L.RACES), ...polls().map(p => p.race), ...avgs().map(p => p.race)])];
  options($('prace'), races.map(r => [r, r.replace('2026 Senate', '2026 U.S. Senate')])); const race = $('prace').value, R = raceInfo(race);
  if (race !== pollView.r) { pollView.r = race; const mine = polls().filter(p => p.race === race).map(p => p.end).sort(); $('pasof').value = R.day || mine.at(-1) || ''; }
  const o = { race, asof: $('pasof').value || '2099-12-31', days: +$('pdays').value, partisan: $('ppart').checked, weights: weights() };
  if (o.asof === '2099-12-31') o.asof = polls().filter(p => p.race === race).map(p => p.end).sort().at(-1) || '2026-11-03';
  const P = L.pick(polls(), o).sort((a, b) => a.end < b.end ? 1 : -1), B = L.blend(P, o), show = on('results') && R.result != null;
  const who = v => v > 0 ? R.dem : R.rep;
  $('ph').textContent = !B ? 'No polls in this window' : Math.abs(B.margin) < .05 ? 'The blend has the race tied' : `The blend has ${who(B.margin)} ahead by ${Math.abs(B.margin).toFixed(1)}`;
  $('pp').textContent = (show ? `${who(R.result)} won by ${Math.abs(R.result).toFixed(1)} points, certified. ` : '') + (B ? `${P.length} poll${P.length > 1 ? 's' : ''} counted${P.some(p => p.sample) ? ', including sample data' : ''}.` : 'Widen the look-back, change the date, or turn sources back on.');
  const rows = []; if (show) rows.push(['Certified result', day(R.day, 1), R.result, 1]); if (B) rows.push(['Blend', `${P.length} polls, weighted`, B.margin, 1]);
  const raw = { ...o, weights: Object.fromEntries(Object.entries(o.weights).map(([k, v]) => [k, v ? 1 : 0])) };
  for (const id of ['votehub', 'marist', 'emerson', 'release', 'internal', 'other']) if (o.weights[id]) { const q = L.pick(polls().filter(p => p.src === id), raw), b = L.blend(q, raw); if (b) rows.push([srcName(id), `${q.length} poll${q.length > 1 ? 's' : ''}${q.some(p => p.sample) ? ', sample' : ''}`, b.margin]); }
  for (const id of ['rcp', 'silver']) { const a = avgs().filter(a => a.src === id && a.race === race && a.asof <= o.asof).sort((a, b) => a.asof < b.asof ? 1 : -1)[0]; if (a) rows.push([srcName(id), `Average on ${day(a.asof)}${a.sample ? ', sample' : ''}`, a.dem - a.rep]); }
  const mx = Math.max(4, ...rows.map(r => Math.abs(r[2]))) * 1.12, x = v => 50 + v / mx * 50;
  $('pends').innerHTML = `<span>${esc(R.rep)} ahead</span><span>${esc(R.dem)} ahead</span>`;
  $('psrc').innerHTML = rows.map(r => `<div class="row"><span>${r[3] ? '<b>' : ''}${esc(r[0])}${r[3] ? '</b>' : ''}<small>${esc(r[1])}</small></span><span class="trk"><i class="${r[2] < 0 ? 'r l' : 'd'}" style="width:${Math.abs(r[2]) / mx * 50}%;left:${r[2] < 0 ? x(r[2]) : 50}%;${r[3] ? '' : 'opacity:.6;'}"></i></span><span class="v">${lead(r[2])}</span></div>`).join('');
  const old = avgs().filter(a => a.race === race && show && L.t(R.day) - L.t(a.asof) > 7 * 864e5 && !a.up);
  $('psrcn').textContent = old.length ? `The RealClearPolling and Silver Bulletin averages shown are from ${day(old[0].asof)}, the last ones I could find a citable copy of.`.replace('I could find a citable copy of', 'available to cite') : '';
  chart(P, B, R, show); const S = P.map(p => L.weight(p, o)), tot = S.reduce((a, b) => a + b, 0);
  $('ptab').innerHTML = `<thead><tr><th>Pollster</th><th>Ended</th><th>${esc(R.dem.split(' ').pop())}</th><th>${esc(R.rep.split(' ').pop())}</th><th>Lead</th><th>Sample</th><th>Share of blend</th></tr></thead>` + P.map((p, i) => `<tr><td>${href(p.url) ? `<a href="${href(p.url)}">${esc(p.pollster)}</a>` : esc(p.pollster)}${p.lean ? ` <span class="tag">${esc(p.lean)} sponsor</span>` : L.partisan(p) ? ' <span class="tag">Internal</span>' : ''}${p.sample ? ' <span class="tag s">Sample</span>' : ''}<br><span class="m">${esc(srcName(p.src))}</span></td><td>${day(p.end)}</td><td>${p.dem}</td><td>${p.rep}</td><td>${lead(p.dem - p.rep)}</td><td>${p.n ? n0(p.n) : '–'}${p.pop ? ' ' + p.pop.toUpperCase() : ''}</td><td>${(100 * S[i] / tot).toFixed(1)}%</td></tr>`).join('');
}
function chart(P, B, R, show) {
  const el = $('pchart'); if (!P.length) { el.innerHTML = ''; return; }
  const W = el.clientWidth, H = 300, l = 46, r = 14, T = P.map(p => L.t(p.end)), end = Math.max(...T, show ? L.t(R.day) : 0), t0 = Math.min(...T), t1 = end === t0 ? t0 + 864e5 : end;
  const V = P.map(L.margin).concat(show ? R.result : [], B.margin, 0), hi = Math.ceil(Math.max(...V) + 1), lo = Math.floor(Math.min(...V) - 1), X = t => l + 8 + (t - t0) / (t1 - t0) * (W - l - r - 16), Y = v => 14 + (hi - v) / (hi - lo) * (H - 44);
  const step = hi - lo > 16 ? 5 : hi - lo > 7 ? 2 : 1, g = []; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) g.push(v);
  const close = show && Math.abs(Y(R.result) - Y(B.margin)) < 18, up = show && B.margin > R.result;
  const line = (v, t, dash, off) => `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--ink)" stroke-width="2" ${dash ? 'stroke-dasharray="5 5"' : ''}/><text x="${l + 6}" y="${Y(v) + off}" style="fill:var(--ink);font-weight:700;paint-order:stroke;stroke:var(--bg);stroke-width:4px">${t}</text>`;
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Polls by end date and lead. The table below has every value.">${g.map(v => `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--${v ? 'line' : 'mute'})"/><text x="0" y="${Y(v) + 4}">${lead(v, 0)}</text>`).join('')}
  ${[t0, t1].map((t, i) => `<text x="${X(t)}" y="${H - 6}" text-anchor="${i ? 'end' : 'start'}">${day(new Date(t).toISOString().slice(0, 10))}</text>`).join('')}${show ? line(R.result, 'Result ' + lead(R.result), 0, close && up ? 17 : -7) : ''}${line(B.margin, 'Blend ' + lead(B.margin), 1, close && !up ? 17 : -7)}
  ${P.map(p => { const c = p.up ? 'var(--own)' : 'var(--ink)', cx = X(L.t(p.end)), cy = Y(L.margin(p)); return `${p.up ? `<rect x="${cx - 5}" y="${cy - 5}" width="10" height="10" transform="rotate(45 ${cx} ${cy})"` : `<rect x="${cx - 4.5}" y="${cy - 4.5}" width="9" height="9"`} fill="${L.partisan(p) ? 'var(--bg)' : c}" stroke="${c}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="13" fill="transparent" data-t="${esc(lead(L.margin(p)) + '\n' + p.pollster + '\nEnded ' + day(p.end) + (p.n ? ', ' + n0(p.n) + ' people' : ''))}"/>`; }).join('')}</svg>`;
}

/* record */
function record() {
  if (!on('results')) { $('rp').textContent = 'Turn on election results under Sources to score pollsters.'; $('rlist').innerHTML = ''; return; }
  const G = L.record(polls().filter(p => weights()[p.src] > 0), L.RACES), E = G.flatMap(g => g.errs), low = E.filter(e => e.miss < 0).length;
  $('rp').textContent = E.length ? `${low} of ${E.length} final polls showed the Democrat doing worse than the certified result. The average miss was ${(E.reduce((a, e) => a + Math.abs(e.miss), 0) / E.length).toFixed(1)} points.` : 'No final polls from the sources that are switched on.';
  const mx = Math.max(1, ...E.map(e => Math.abs(e.miss)));
  $('rlist').innerHTML = `<div class="row" style="border:0"><span class="m">Smallest miss first</span><span class="m">Average miss, in points</span><span></span></div>` + G.map(g => `<div class="row"><span><b>${esc(g.name).replace(/\//g, '/<wbr>')}</b><small>${g.lean ? g.lean + ' sponsor' : g.src === 'internal' ? 'Internal' : 'Independent'}</small></span><span><span class="trk" style="--z:0%;display:block"><i class="k" style="left:0;width:${g.abs / mx * 100}%"></i></span><small>${g.errs.map(e => `${e.race.slice(5) === 'Senate' ? 'U.S. Senate' : 'Governor'}: ${Math.abs(e.miss).toFixed(1)} too ${e.miss < 0 ? 'Republican' : 'Democratic'}`).join('. ')}</small></span><span class="v">${g.abs.toFixed(1)}</span></div>`).join('');
}

/* counties */
const two = (d, r) => 100 * (d - r) / (d + r);
function cols() {
  const c = []; if (on('census')) c.push(['ba', 'Bachelor’s degree or higher', x => x.ba, pct], ['inc', 'Median household income', x => x.inc, usd], ['age', 'Median age', x => x.age, v => v.toFixed(1)]);
  if (on('reg')) c.push(['reg', 'Registration lead', x => 100 * (x.d - x.r) / x.active, lead], ['act', 'Active voters', x => x.active, n0]);
  if (on('results')) c.push(['gov', '2026 governor margin', x => two(x.gd, x.gr), lead], ['sen', '2026 U.S. Senate margin', x => two(x.sd, x.sr), lead], ['split', 'Sand ahead of Turek', x => two(x.gd, x.gr) - two(x.sd, x.sr), v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1)]);
  uploads.filter(u => u.kind === 'county').forEach(u => u.cols.forEach((n, i) => c.push([u.id + ':' + i, n + (u.sample ? ' (sample)' : ''), x => u.rows.find(r => r.place === x.name)?.v[i] ?? null, v => v.toLocaleString('en-US')])));
  return c;
}
function counties() {
  const C = cols(), A = D.counties.counties; if (!C.length) { $('ch').textContent = 'No county sources are switched on'; $('cp').textContent = ''; $('cchart').innerHTML = $('ctab').innerHTML = $('creg').innerHTML = ''; $('cn').textContent = $('cregn').textContent = ''; return; }
  options($('cx'), C.map(c => [c[0], c[1]]), 'ba'); options($('cy'), C.map(c => [c[0], c[1]]), 'gov');
  const cx = C.find(c => c[0] === $('cx').value), cy = C.find(c => c[0] === $('cy').value), P = A.map(a => [cx[2](a), cy[2](a), a]).filter(p => p[0] != null && p[1] != null), k = L.corr(P);
  const won = A.filter(a => a.gd > a.gr), wonS = A.filter(a => a.sd > a.sr);
  $('ch').textContent = on('results') ? `Sand carried ${won.length} counties and Turek ${wonS.length}, out of 99` : 'Iowa’s 99 counties';
  $('cp').textContent = on('results') ? (() => { const s = A.filter(a => two(a.gd, a.gr) > two(a.sd, a.sr)).length; return `Sand ran ahead of Turek in ${s} counties. Margins here are two-party shares.`; })() : '';
  $('cn').textContent = k == null ? '' : `Correlation ${k.toFixed(2)} across ${P.length} counties, each counted equally. Larger dots have more active voters.${on('census') ? ` Census figures are ${D.counties.acs} five-year estimates with margins of error, widest in small counties.` : ''}`;
  const el = $('cchart'), W = el.clientWidth, H = Math.min(440, Math.max(300, W * .55)), l = 62, ex = (a, p) => { const lo = Math.min(...a), hi = Math.max(...a), g = (hi - lo || 1) * p; return [lo - g, hi + g]; }, [x0, x1] = ex(P.map(p => p[0]), .05), [y0, y1] = ex(P.map(p => p[1]), .07), X = v => l + (v - x0) / (x1 - x0) * (W - l - 14), Y = v => 10 + (y1 - v) / (y1 - y0) * (H - 52), q = $('cq').value.trim().toLowerCase();
  const tk = (a, b) => { const s = (b - a) / 5, m = 10 ** Math.floor(Math.log10(s)), st = [1, 2, 5, 10].map(f => f * m).find(f => f >= s), o = []; for (let v = Math.ceil(a / st) * st; v <= b; v += st) o.push(+v.toPrecision(10)); return o; }, sh = (c, v) => c[0] === 'inc' ? '$' + v / 1000 + 'K' : c[3] === lead ? lead(v, 0) : c[3] === pct ? pct(v, 0) : (+v.toFixed(1)).toLocaleString('en-US');
  const placed = [], name = [...P].sort((a, b) => b[2].active - a[2].active).filter((p, i) => q ? p[2].name.toLowerCase().includes(q) : i < 7).filter(p => { const a = [X(p[0]), Y(p[1])]; if (placed.some(b => Math.abs(a[0] - b[0]) < 120 && Math.abs(a[1] - b[1]) < 20)) return false; placed.push(a); return true; });
  el.innerHTML = P.length ? `<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Counties by the two chosen measures. The table below has every value.">${tk(y0, y1).map(v => `<line x1="${l}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--${v === 0 ? 'mute' : 'line'})"/><text x="0" y="${Y(v) + 4}">${sh(cy, v)}</text>`).join('')}${tk(x0, x1).filter((v, i) => W > 520 || i % 2 === 0).map(v => `<text x="${X(v)}" y="${H - 22}" text-anchor="middle">${sh(cx, v)}</text>`).join('')}<text x="${W - 14}" y="${H - 3}" text-anchor="end">${esc(cx[1])} →</text>
  ${P.sort((a, b) => b[2].active - a[2].active).map(p => { const R = 3.5 + Math.sqrt(p[2].active) / 24, hit = !q || p[2].name.toLowerCase().includes(q); return `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${R}" fill="var(--ink)" fill-opacity="${hit ? .65 : .1}" stroke="var(--bg)" stroke-width="1.5"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${Math.max(12, R)}" fill="transparent" data-t="${esc(p[2].name + '\n' + cy[1] + ': ' + cy[3](p[1]) + '\n' + cx[1] + ': ' + cx[3](p[0]))}"/>`; }).join('')}${name.map(p => { const R = 3.5 + Math.sqrt(p[2].active) / 24, right = X(p[0]) > W - 110; return `<text x="${X(p[0]) + (right ? -R - 4 : R + 4)}" y="${Y(p[1]) + 4}" text-anchor="${right ? 'end' : 'start'}" style="fill:var(--ink);paint-order:stroke;stroke:var(--bg);stroke-width:3px">${esc(p[2].name)}</text>`; }).join('')}</svg>` : '';
  const sc = C.find(c => c[0] === cs.k), val = a => sc ? sc[2](a) : a.name, rows = A.filter(a => !q || a.name.toLowerCase().includes(q)).sort((a, b) => { const u = val(a), v = val(b); return u == null ? 1 : v == null ? -1 : (u > v ? 1 : u < v ? -1 : 0) * cs.dir; });
  $('ctab').innerHTML = `<thead><tr>${[['name', 'County'], ...C].map(c => `<th${cs.k === c[0] ? ` aria-sort="${cs.dir > 0 ? 'ascending' : 'descending'}"` : ''}><button data-s="${esc(c[0])}">${esc(c[1])}${cs.k === c[0] ? (cs.dir > 0 ? ' ↑' : ' ↓') : ''}</button></th>`).join('')}</tr></thead>` + (rows.length ? rows.map(a => `<tr><td>${esc(a.name)}</td>${C.map(c => { const v = c[2](a); return `<td>${v == null ? '–' : esc(c[3](v))}</td>`; }).join('')}</tr>`).join('') : '<tr><td>No county matches that name.</td></tr>');
  if (on('reg')) { const T = D.counties.trend, W2 = $('creg').clientWidth, H2 = 260, mx = Math.max(...T.flatMap(t => t.slice(1, 4))), mn = Math.min(...T.flatMap(t => t.slice(1, 4))) * .95, rr = W2 < 500 ? 92 : 104, X2 = i => 46 + i / (T.length - 1) * (W2 - 46 - rr), Y2 = v => 10 + (mx - v) / (mx - mn) * (H2 - 40), S = [['Democrats', 1, 'dem'], ['Republicans', 2, 'rep'], ['No party', 3, 'mute']], ly = S.map(s => Y2(T.at(-1)[s[1]])), ord = [0, 1, 2].sort((a, b) => ly[a] - ly[b]); for (let i = 1; i < 3; i++) ly[ord[i]] = Math.max(ly[ord[i]], ly[ord[i - 1]] + 17);
    $('creg').innerHTML = `<svg height="${H2}" viewBox="0 0 ${W2} ${H2}" role="img" aria-label="Active registered voters by party since 2016">${tk(mn, mx).map(v => `<line x1="46" x2="${W2 - rr}" y1="${Y2(v)}" y2="${Y2(v)}" stroke="var(--line)"/><text x="0" y="${Y2(v) + 4}">${Math.round(v / 1000)}K</text>`).join('')}${T.map((t, i) => t[0].slice(5, 7) === '01' && (+t[0].slice(0, 4) % 2 === 0) ? `<text x="${X2(i)}" y="${H2 - 6}" text-anchor="middle">${t[0].slice(0, 4)}</text>` : '').join('')}${S.map((s, j) => `<polyline fill="none" stroke="var(--ink)" stroke-width="${j ? 1.5 : 2.2}" ${['', 'stroke-dasharray="7 4"', 'stroke-dasharray="1.5 3.5"'][j]} points="${T.map((t, i) => X2(i) + ',' + Y2(t[s[1]])).join(' ')}"/><text x="${W2 - rr + 6}" y="${ly[j] + 4}" style="fill:var(--ink)">${s[0]}</text>`).join('')}${T.map((t, i) => `<rect x="${X2(i) - 2}" y="0" width="${(W2 - 46 - rr) / T.length + 1}" height="${H2 - 24}" fill="transparent" data-t="${t[0].slice(0, 7)}\nDemocrats ${n0(t[1])}\nRepublicans ${n0(t[2])}\nNo party ${n0(t[3])}"/>`).join('')}</svg>`;
    const z = T.at(-1); $('cregn').textContent = `Active voters on ${day(z[0], 1)}: ${n0(z[1])} Democrats, ${n0(z[2])} Republicans, ${n0(z[3])} no party.`; } else { $('creg').innerHTML = ''; $('cregn').textContent = 'Voter registration is switched off.'; }
}

/* money */
function money() {
  const bars = (list, mx, f = big) => list.map(r => `<div class="row"><span><b>${esc(r[0])}</b><small>${esc(r[1])}</small></span><span class="trk" style="--z:0%"><i class="${r[3]}" style="left:0;width:${r[2] / mx * 100}%"></i></span><span class="v">${f(r[2])}</span></div>`).join('');
  let h = ''; const F = D.fin;
  if (on('statefin')) { const S = [...D.focus.senators].sort((a, b) => b.raised - a.raised); const top = S.slice(0, 3), all = S.reduce((a, s) => a + s.raised, 0);
    $('mh').textContent = `Three senators raised ${Math.round(100 * top.reduce((a, s) => a + s.raised, 0) / all)}% of the group’s money`;
    h += `<p>${top.map(s => s.name).join(', ').replace(/, ([^,]*)$/, ' and $1')} took in most of the ${big(all)} that the 18 state campaign committees reported for 2025 and 2026. Senators in mid-term file less often, so their totals can lag.</p><h2>Raised by the 18 senators</h2>${bars(S.map(s => [s.name, 'District ' + s.d + ', spent ' + big(s.spent), s.raised, 'd']), S[0].raised)}
    <h2>Follow one campaign’s money</h2><div class="bar"><label class="f">Campaign<select id="mwho">${D.fund.map((f, i) => `<option value="${i}"${i === fundAt ? ' selected' : ''}>${esc(f.name)}, district ${f.d}${f.side === 'other' ? ' (opponent or successor)' : ''}</option>`).join('')}</select></label></div><div id="mone"></div>
    <h2>Governor</h2>${bars(F.committees.map((c, i) => [c.name, `${Math.round(100 * c.iowa / c.raised)}% from Iowa addresses, ${n0(c.gifts)} gifts`, c.raised, i ? 'r' : 'd']), Math.max(...F.committees.map(c => c.raised)))}<p class="m">Cash contributions from January 2025 to the filing through ${day(F.through[0], 1)}. Loans and in-kind gifts are left out.</p>
    <h2>Outside spending on state candidates</h2><div class="scroll"><table><thead><tr><th>Committee named</th><th>For</th><th>Against</th></tr></thead>${F.outside.map(o => `<tr><td>${esc(o[0])}</td><td>${usd(o[1])}</td><td>${usd(o[2])}</td></tr>`).join('')}</table></div><p class="m">Top 12 committees by reported independent spending, 2025 and 2026. Another ${usd(F.unassigned)} names no candidate.</p>`; }
  else { $('mh').textContent = 'Campaign money'; h += '<p>State campaign finance is switched off under Sources.</p>'; }
  if (on('fec')) h += `<h2>U.S. Senate</h2>${bars(FEC.map(c => [c.name, `Spent ${big(c.spent)}, ${big(c.cash)} left`, c.raised, c.cls]), FEC[0].raised)}<p class="m">Total receipts reported to the FEC through Nov 23, 2026. Turek’s total starts in July 2025 and Hinson’s in January 2025.</p>`;
  $('mbody').innerHTML = h; if ($('mwho')) { fundOne(); $('mwho').addEventListener('change', e => { fundAt = +e.target.value; fundOne(); }); }
}
let fundAt = Math.max(0, 0);
function fundOne() {
  const f = D.fund[fundAt], ms = []; for (let y = 2025, m = 1; y * 100 + m <= 202612; m === 12 ? (y++, m = 1) : m++) { const k = y + '-' + String(m).padStart(2, '0'); ms.push([k, f.months[k] || 0]); }
  const mx = Math.max(1, ...ms.map(m => m[1])), T = (t, l) => `<div><h3>${t}</h3>${l.length ? `<table>${l.map(x => `<tr><td>${esc(x[0])}</td><td>${usd(x[1])}</td></tr>`).join('')}</table>` : '<p class="m">None reported.</p>'}</div>`;
  $('mone').innerHTML = `<div class="figs"><div><b>${big(f.raised)}</b><span>raised</span></div><div><b>${big(f.spent)}</b><span>spent</span></div><div><b>${f.raised ? Math.round(100 * f.orgs / f.raised) : 0}%</b><span>from PACs, parties and other groups</span></div></div>
  <div style="display:flex;gap:2px;align-items:end;height:90px;border-bottom:1px solid var(--mute)">${ms.map(m => `<span style="flex:1;height:100%;display:flex;align-items:end" data-t="${m[0]}: ${usd(m[1])}"><i style="display:block;width:100%;height:${m[1] / mx * 100}%;background:var(--ink)"></i></span>`).join('')}</div><p class="m" style="display:flex;justify-content:space-between;max-width:none"><span>Jan 2025</span><span>Raised each month, peak ${big(mx)}</span><span>Dec 2026</span></p>
  <div class="cols">${T('Largest group donors', f.donors)}${T('Largest payees', f.payees)}</div><p class="m">Individual donors are counted in the totals but never named here.</p>`;
}

/* sources */
const TEMPL = { poll: 'race,pollster,start_date,end_date,sample,population,dem,rep,moe,sponsor_party', avg: 'race,date,dem,rep', place: 'district,doors_knocked,volunteers' };
const SAMPLE = { poll: 'SD 22,Sample Research,2027-02-01,2027-02-04,400,LV,49,45,4.9,D\nSD 36,Sample Research,2027-02-01,2027-02-04,400,LV,47,48,4.9,D', avg: 'Senate,2026-11-02,47.0,47.5', place: '22,1200,40\n36,950,31\n14,1410,52' };
const kindOf = v => v === 'place' ? 'place' : v === 'rcp' || v === 'silver' ? 'avg' : 'poll';
function help() { const k = kindOf($('ukind').value); $('uhelp').textContent = k === 'place' ? 'Columns: “county” or “district”, then any number columns. Each number column becomes a measure in Counties or Districts.' : k === 'avg' ? 'Columns: race, date, dem, rep. Race can be Senate, Governor or a district such as SD 22.' : 'Needed columns: race, end_date, dem, rep. Helpful: pollster, sample, population, sponsor_party. For a district poll use SD 22 as the race.'; $('utext').placeholder = TEMPL[k].replace(/,/g, ', '); }
function sources() {
  const row = s => `<tr><td>${s.url ? `<a href="${href(s.url)}">${esc(s.name)}</a>` : esc(s.name)}<br><span class="m">${esc(s.what)}</span></td><td class="l">${esc(s.terms)}${s.warn ? ' <b>Not for commercial use.</b>' : ''}</td><td>${s.kind === 'poll' ? `<input type="range" min="0" max="3" step="0.25" value="${set.weights[s.id] ?? 1}" data-w="${s.id}" aria-label="Weight for ${esc(s.name)}"${on(s.id) ? '' : ' disabled'}><br><span class="m" data-o="${s.id}">${set.weights[s.id] ?? 1}×</span>` : '–'}</td><td><input type="checkbox" data-on="${s.id}" aria-label="Use ${esc(s.name)}"${on(s.id) ? ' checked' : ''}></td></tr>`;
  $('stab').innerHTML = '<thead><tr><th>Source</th><th class="l">Terms</th><th>Weight</th><th>Use</th></tr></thead>' + [...SRC, ...(PUB ? [] : [{ id: 'internal', name: 'Internal polls', kind: 'poll', what: 'Your uploads', terms: 'Yours' }, { id: 'other', name: 'Other uploaded polls', kind: 'poll', what: 'Your uploads', terms: 'Set by the pollster' }])].map(row).join('');
  $('ulist').innerHTML = (ready && !db ? '<p class="msg">Uploads will not be saved in this view. Sign in and open the page on claude.ai to keep them.</p>' : '') + (uploads.length ? `<table>${uploads.map(u => `<tr><td>${esc(u.name)}${u.sample ? ' <span class="tag s">Sample</span>' : ''}<br><span class="m">${u.rows.length} row${u.rows.length === 1 ? "" : "s"}, ${esc(u.kind === 'poll' || u.kind === 'avg' ? srcName(u.src) : 'numbers by ' + u.kind)}, added ${esc(u.at || '')}</span></td><td><button data-del="${esc(u.id)}">${arm === u.id ? 'Delete for good' : 'Delete'}</button></td></tr>`).join('')}</table>` : '<p class="m">Nothing uploaded yet.</p>');
}
let arm = null;
function say(t, bad) { $('uprev').innerHTML = `<p class="msg${bad ? ' bad' : ''}"></p>`; $('uprev').firstChild.textContent = t; }
function check(rows, sample) {
  draft = null; const v = $('ukind').value, k = kindOf(v);
  if (!rows || rows.length < 2) return say('Add a file or paste at least one row under the column names.', 1);
  if (rows.length > 1001) return say('That is more than 1,000 rows. Split the file and upload it in parts.', 1);
  const r = k === 'place' ? L.readPlaces(rows, D.counties.counties.map(c => c.name)) : L.readPolls(rows, v);
  if (r.missing.length) return say('Could not find ' + r.missing.map(m => ({ end: 'an end date', dem: 'a dem column', rep: 'a rep column', race: 'a race column' }[m] || m)).join(', ') + '. Column names found: ' + rows[0].join(', ') + '.', 1);
  if (!r.good.length) return say('No usable rows. ' + r.bad.slice(0, 5).map(b => `Line ${b.line}: ${b.why}`).join('. ') + '.', 1);
  draft = { kind: k === 'place' ? r.geo : k, src: v, rows: r.good, cols: r.cols || null, sample: !!sample };
  const t = k === 'place' ? [[r.geo, ...r.cols], ...r.good.slice(0, 6).map(g => [g.place, ...g.v])] : [['Race', 'Pollster', 'Ended', 'Dem', 'Rep'], ...r.good.slice(0, 6).map(g => [g.race, k === 'avg' ? srcName(v) : g.pollster, g.end, g.dem, g.rep])];
  $('uprev').innerHTML = `<p><b>${r.good.length} row${r.good.length > 1 ? 's' : ''} ready.</b> ${r.bad.length ? r.bad.length + ' will be skipped: ' + esc(r.bad.slice(0, 5).map(b => `line ${b.line}, ${b.why}`).join('; ')) + '.' : ''}</p><div class="scroll"><table>${t.map((x, i) => '<tr>' + x.map(c => i ? `<td>${esc(c ?? '–')}</td>` : `<th>${esc(c)}</th>`).join('') + '</tr>').join('')}</table></div><div class="bar"><button class="p" id="usave">Add to the app</button></div>`;
}
let isSample = false;
const say2 = t => { const p = document.createElement('p'); p.className = 'msg'; p.textContent = t; $('uprev').append(p); };
async function save() {
  if (!ready) return say2('Still connecting to storage. Your rows are still here, so try again in a moment.');
  const u = { ...draft, name: $('uname').value.trim() || (draft.sample ? 'Sample data' : 'Upload'), at: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), t: Date.now() }, id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  $('usave').disabled = true;
  try { if (db) await db.doc('uploads/' + id).set(u); if (!uploads.some(x => x.id === id)) uploads.push({ ...u, id }); draft = null; $('utext').value = $('uname').value = $('ufile').value = ''; say(db ? 'Added and saved.' : 'Added for this visit only.'); render(); }
  catch (e) { $('usave').disabled = false; const p = document.createElement('p'); p.className = 'msg bad'; p.textContent = 'Not saved. You may not have edit access to this page, or the connection dropped. Your rows are still here.'; $('uprev').append(p); }
}
let xl; const loadXl = () => xl ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = ok; s.onerror = () => { xl = null; no(); }; document.head.append(s); });
async function file(f) {
  if (!f) return; if (f.size > 5e6) return say('That file is over 5 MB. Export only the sheet you need.', 1); isSample = false;
  if (!$('uname').value) $('uname').value = f.name.replace(/\.\w+$/, '').slice(0, 80);
  try { if (/\.xlsx?$/i.test(f.name)) { say('Reading the spreadsheet'); await loadXl(); const w = XLSX.read(await f.arrayBuffer(), { cellDates: false }), sh = w.Sheets[w.SheetNames[0]]; $('utext').value = XLSX.utils.sheet_to_csv(sh, { dateNF: 'yyyy-mm-dd', blankrows: false }); } else $('utext').value = await f.text(); check(L.parse($('utext').value)); }
  catch { say('Could not read that file. Save it as CSV and try again.', 1); }
}
let saveT; function saveSet() { clearTimeout(saveT); saveT = setTimeout(async () => { try { await db?.doc('settings/main').set({ weights: { ...set.weights }, off: { ...set.off } }); } catch { say('Source settings changed for this visit only. You may not have edit access.', 1); } }, 500); }

/* shared with features.js */
const App = window.App = { showTip, esc, day, href, n0, usd, big, lead, edge, seatMargin, on, entries: [], get D() { return D; }, get db() { return db; }, get ready() { return ready; }, refresh: () => render(), PUB, BASE, VIEWS, L, cols, two, polls, options, get set() { return set; }, senator(d) { pick = d; } };

/* shell */
const later = k => () => App[k]?.();
const DRAW = { issues: later('issues'), attacks: later('attacks'), events: later('events'), debates: later('debates'), districts, polls: pollView, record, counties, money, sources, map() {} };
const view = () => { const h = location.hash.slice(1); return DRAW[h] && !(window.GUIDE_HIDE || []).includes(h) ? h : 'map'; };
const GROUPS = [['The vote', ['map', 'counties', 'polls', 'record']], ['The Senate districts', ['districts', 'money']], ['The argument', ['issues', 'attacks', 'events', 'debates']]], NAME = { map: 'Map', ...Object.fromEntries(VIEWS) };
const HIDE = window.GUIDE_HIDE || [], ORDER = GROUPS.flatMap(g => g[1]).filter(k => !HIDE.includes(k)); App.HIDE = HIDE;
$('nav').innerHTML = ORDER.map((k, i) => `<a href="#${k}" data-v="${k}"><span class="k">${String(i + 1).padStart(2, '0')}</span>${NAME[k]}<span class="k">${GROUPS.find(g => g[1].includes(k))[0].replace('The ', '')}</span></a>`).join('');
let shown = null;
function render() {
  if (!D) return; const v = view(), sheet = v !== 'map';
  for (const a of $('nav').children) a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  document.body.classList.toggle('insheet', sheet); $('sheet').hidden = !sheet; $('tip').hidden = true;
  for (const x of VIEWS) $('v-' + x[0]).hidden = x[0] !== v;
  if (sheet) { $('where').textContent = NAME[v] === 'Sources' ? 'Sources & Method' : `${String(ORDER.indexOf(v) + 1).padStart(2, '0')} — ${NAME[v]}`; DRAW[v](); }
  if (v !== shown) { $('sheet').scrollTop = 0; shown = v; }
  window.FieldMap?.sync();
}
$('shut').addEventListener('click', () => { location.hash = 'map'; });
App.draw = render;
addEventListener('hashchange', render);
addEventListener('sheetwidth', () => { const v = view(); if (v === 'polls' || v === 'counties') render(); });
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; const v = view(); if (v === 'polls' || v === 'counties') render(); } });
for (const id of ['dshow', 'dmeas', 'dsort']) $(id).addEventListener('change', districts);
for (const id of ['prace', 'pasof', 'pdays', 'ppart']) $(id).addEventListener('change', pollView);
for (const id of ['cx', 'cy']) $(id).addEventListener('change', counties); $('cq').addEventListener('input', counties);
$('dlist').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; pick = +b.dataset.d; $('dlist').querySelectorAll('[data-d]').forEach(x => x.setAttribute('aria-pressed', x === b)); side(); if (innerWidth <= 860) $('dside').scrollIntoView({ block: 'start' }); });
$('ctab').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const k = b.dataset.s; cs = { k, dir: cs.k === k ? -cs.dir : k === 'name' ? 1 : -1 }; counties(); $('ctab').querySelector(`[data-s="${CSS.escape(k)}"]`)?.focus(); });
$('stab').addEventListener('input', e => { const w = e.target.dataset.w; if (w) { set = { ...set, weights: { ...set.weights, [w]: +e.target.value } }; $('stab').querySelector(`[data-o="${w}"]`).textContent = e.target.value + '×'; saveSet(); } });
$('stab').addEventListener('change', e => { const o = e.target.dataset.on; if (o) { set = { ...set, off: { ...set.off, [o]: !e.target.checked } }; const r = $('stab').querySelector(`[data-w="${o}"]`); if (r) r.disabled = !e.target.checked; saveSet(); } });
$('ukind').addEventListener('change', () => { help(); draft = null; $('uprev').innerHTML = ''; });
$('utext').addEventListener('input', () => { isSample = false; draft = null; $('uprev').innerHTML = ''; });
$('ucheck').addEventListener('click', () => check(L.parse($('utext').value), isSample));
$('usample').addEventListener('click', () => { const k = kindOf($('ukind').value); $('utext').value = TEMPL[k] + '\n' + SAMPLE[k]; isSample = true; check(L.parse($('utext').value), true); });
$('uprev').addEventListener('click', e => { if (e.target.id === 'usave' && draft) save(); });
$('ufile').addEventListener('change', e => file(e.target.files[0]));
for (const t of ['dragover', 'dragleave', 'drop']) $('udrop').addEventListener(t, e => { e.preventDefault(); $('udrop').classList.toggle('on', t === 'dragover'); if (t === 'drop') file(e.dataTransfer.files[0]); });
$('ulist').addEventListener('click', async e => { const id = e.target.dataset?.del; if (!id) return; if (arm !== id) { arm = id; return sources(); } arm = null; try { if (db) await db.doc('uploads/' + id).delete(); uploads = uploads.filter(u => u.id !== id); render(); } catch { say('Not deleted. You may not have edit access.', 1); sources(); } });

(async () => {
  try { const g = async f => { if (window.__DATA) return window.__DATA[f]; const r = await fetch(BASE + 'data/' + f + '.json'); if (!r.ok) throw f; return r.json(); }; const [p, c, f, m, fund, res] = await Promise.all(['polls', 'counties', 'focus', 'statefinance', 'funding', 'research'].map(g)); D = { polls: p, counties: c, focus: f, fin: m, fund, res }; }
  catch { $('state').hidden = $('sheet').hidden = false; $('state').textContent = 'The data files did not load. Reload the page to try again.'; return; }
  $('state').hidden = true; help(); render();
  const dl = await window.claude?.use('downloads').catch(() => null); if (dl) { $('utmpl').hidden = false; $('utmpl').addEventListener('click', () => { const k = kindOf($('ukind').value); dl.save({ filename: 'template-' + k + '.csv', data: TEMPL[k] + '\n' }).catch(() => {}); }); }
})();
(async () => {
  db = await window.claude?.use('db').catch(() => null) ?? null; ready = true; if (!db) { if (D && view() === 'sources') sources(); return; }
  db.collection('uploads').onSnapshot(s => { uploads = s.docs.map(d => ({ ...d.data(), id: d.id })).filter(u => Array.isArray(u.rows) && (u.cols || u.kind === 'poll' || u.kind === 'avg')).sort((a, b) => a.t - b.t); render(); }, () => {});
  db.collection('entries').onSnapshot(s => { App.entries = s.docs.map(d => ({ ...d.data(), id: d.id, mine: true })); if (['issues', 'attacks', 'events', 'debates'].includes(view())) App.refresh(); }, () => {});
  db.doc('settings/main').onSnapshot(s => { if (!s.exists) return; const d = s.data(), same = JSON.stringify([d.weights, d.off]) === JSON.stringify([set.weights, set.off]); set = { weights: d.weights || {}, off: d.off || {} }; if (!same) render(); }, () => {});
})();
}
