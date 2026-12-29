// Pure functions: no DOM. Loaded by index.html and by build/test.js.
(function (root) {
  const DAY = 864e5;
  const RACES = {
    '2026 Senate': { dem: 'Josh Turek', rep: 'Ashley Hinson', day: '2026-11-03', result: 100 * (688613 - 631276) / 1363371, dv: 50.51, rv: 46.30 },
    '2026 Governor': { dem: 'Rob Sand', rep: 'Zach Lahn', day: '2026-11-03', result: 100 * (759570 - 608025) / 1369351, dv: 55.47, rv: 44.40 }
  };
  const norm = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const t = d => Date.parse(d + 'T00:00:00Z');
  const margin = p => p.dem - p.rep;
  const DIRECT = { internal: 3, marist: 2, emerson: 2, other: 2, release: 2, votehub: 1 };

  // Partisan: a party sponsor, or a campaign's internal poll from a public source. Your own internal polls count in full unless you name a sponsor party.
  const partisan = p => !!(p.lean || (p.internal && p.src !== 'internal'));

  // The same poll can arrive from two sources, or as registered and likely voters. Count it once.
  function dedupe(polls) {
    const best = new Map();
    for (const p of polls) {
      const k = [p.race, norm(p.pollster), p.end].join('|'), q = best.get(k);
      const rank = x => (DIRECT[x.src] || 1) * 10 + (x.pop === 'lv' ? 1 : 0);
      if (!q || rank(p) > rank(q)) best.set(k, p);
    }
    return [...best.values()];
  }
  function pick(polls, o) {
    const end = t(o.asof), from = o.days ? end - o.days * DAY : -Infinity;
    return dedupe(polls.filter(p => p.race === o.race && (o.weights[p.src] ?? 1) > 0 && t(p.end) <= end && t(p.end) >= from && (o.partisan || !partisan(p))));
  }
  // weight = source weight x size (capped) x recency (halves every 14 days) x half for partisan polls
  function weight(p, o) {
    const n = Math.min(Math.max(+p.n || 400, 100), 2000);
    return (o.weights[p.src] ?? 1) * Math.sqrt(n / 600) * Math.pow(.5, (t(o.asof) - t(p.end)) / DAY / 14) * (partisan(p) ? .5 : 1);
  }
  function blend(polls, o) {
    let w = 0, d = 0, r = 0;
    for (const p of polls) { const k = weight(p, o); w += k; d += k * p.dem; r += k * p.rep; }
    return w ? { dem: d / w, rep: r / w, margin: (d - r) / w, w } : null;
  }
  // Each pollster's last poll of each finished race, taken in the final 45 days.
  function record(polls, results) {
    const by = {};
    for (const p of dedupe(polls)) {
      const R = results[p.race]; if (!R || t(R.day) - t(p.end) > 45 * DAY || t(p.end) > t(R.day)) continue;
      const g = by[norm(p.pollster)] ??= { name: p.pollster, lean: p.lean, src: p.src, last: {} };
      if (!g.last[p.race] || g.last[p.race].end < p.end) g.last[p.race] = p;
    }
    return Object.values(by).map(g => {
      const e = Object.entries(g.last).map(([race, p]) => ({ race, p, miss: margin(p) - results[race].result }));
      return { ...g, errs: e, abs: e.reduce((a, x) => a + Math.abs(x.miss), 0) / e.length };
    }).sort((a, b) => a.abs - b.abs);
  }
  const ALIAS = {
    race: ['race', 'contest', 'office'], pollster: ['pollster', 'firm', 'poll', 'source', 'vendor'], start: ['startdate', 'start', 'fieldstart'], end: ['enddate', 'end', 'date', 'fieldend', 'asof', 'updated'],
    n: ['sample', 'samplesize', 'n', 'respondents'], pop: ['population', 'pop', 'voters'], moe: ['moe', 'marginoferror'], dem: ['dem', 'democrat', 'd', 'dempct', 'turek', 'sand'], rep: ['rep', 'republican', 'r', 'gop', 'reppct', 'hinson', 'lahn'],
    demName: ['demname', 'democratname'], repName: ['repname', 'republicanname'], lean: ['sponsorparty', 'partisan', 'lean']
  };
  function guess(head) { const m = {}; for (const f in ALIAS) { const i = head.findIndex(h => ALIAS[f].includes(norm(h))); if (i >= 0) m[f] = i; } return m; }
  function parse(text) { // CSV or tab-separated paste, with quotes
    const s = text.replace(/^\uFEFF/, ''), first = s.split(/\r?\n/, 1)[0], sep = first.includes('\t') ? '\t' : first.includes(';') && !first.includes(',') ? ';' : ',';
    const rows = []; let row = [], c = '', q = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === '"') { if (s[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
      else if (ch === '"' && !c) q = true;
      else if (ch === sep) { row.push(c.trim()); c = ''; }
      else if (ch === '\n') { row.push(c.trim()); rows.push(row); row = []; c = ''; }
      else if (ch !== '\r') c += ch;
    }
    row.push(c.trim()); rows.push(row);
    return rows.filter(r => r.some(x => x !== ''));
  }
  function date(v) {
    const s = String(v ?? '').trim(); let m, y, a, b;
    if (m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)) [, y, a, b] = m;
    else if (m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/)) { [, a, b, y] = m; if (y.length === 2) y = '20' + y; }
    else return null;
    const d = new Date(Date.UTC(+y, a - 1, +b)); if (d.getUTCMonth() !== a - 1 || d.getUTCDate() !== +b) return null;
    return d.toISOString().slice(0, 10);
  }
  const numb = v => { const s = String(v ?? '').replace(/[%,$\s]/g, ''); return s === '' || isNaN(s) ? null : +s; };
  function race(v) {
    const s = String(v ?? '').trim(); if (!s) return null;
    const sd = s.match(/^(?:iowa\s+|state\s+)*(?:sd|senate\s+district|district)[\s-]*0*(\d{1,2})$/i); if (sd && +sd[1] >= 1 && +sd[1] <= 50) return 'SD ' + +sd[1];
    if (/^(2026\s+)?(us\s+|u\.s\.\s+)?senat(e|or)$/i.test(s)) return '2026 Senate';
    if (/^(2026\s+)?(gov(ernor)?|gubernatorial)$/i.test(s)) return '2026 Governor';
    return s.slice(0, 60);
  }
  function readPolls(rows, src, map) {
    const m = map || guess(rows[0]), good = [], bad = [], need = ['race', 'end', 'dem', 'rep'].filter(f => m[f] == null);
    if (need.length) return { good, bad, missing: need };
    // A file of fractions (0.47) is a file of percentages; decide once for the file.
    const vals = rows.slice(1).flatMap(r => [numb(r[m.dem]), numb(r[m.rep])]).filter(v => v != null), k = vals.length && Math.max(...vals) <= 1 ? 100 : 1;
    rows.slice(1).forEach((r, i) => {
      const g = f => m[f] == null ? '' : r[m[f]], why = [];
      const p = { src, race: race(g('race')), pollster: String(g('pollster') || 'Unnamed poll').slice(0, 80), start: date(g('start')), end: date(g('end')), n: numb(g('n')), pop: (/^(lv|likely)/i.exec(g('pop')) ? 'lv' : /^(rv|reg)/i.exec(g('pop')) ? 'rv' : ''), moe: numb(g('moe')), dem: numb(g('dem')), rep: numb(g('rep')), demName: g('demName') || '', repName: g('repName') || '', lean: ({ d: 'D', r: 'R' })[String(g('lean')).trim()[0]?.toLowerCase()] || null };
      if (!p.race) why.push('no race'); if (!p.end) why.push('unreadable end date');
      for (const f of ['dem', 'rep']) { if (p[f] == null) why.push('no ' + f + ' number'); else { p[f] = +(p[f] * k).toFixed(2); if (p[f] < 0 || p[f] > 100) why.push(f + ' is not 0 to 100'); } }
      if (!why.length && p.dem + p.rep > 101) why.push('shares add up to more than 100');
      why.length ? bad.push({ line: i + 2, why: why.join(', ') }) : good.push(p);
    });
    return { good, bad, missing: [] };
  }
  // Numbers by county, or by state Senate district: every numeric column becomes a measure.
  function readPlaces(rows, names) {
    const h = rows[0], di = h.findIndex(x => /district|^sd$/i.test(x)), ci = h.findIndex(x => /county/i.test(x)), geo = di >= 0 ? 'district' : ci >= 0 ? 'county' : null, at = di >= 0 ? di : ci;
    if (!geo) return { missing: ['county or district'], good: [], bad: [], cols: [], geo };
    const key = s => norm(s).replace(/county$/, ''), ok = new Map(names.map(n => [key(n), n]));
    const place = v => { if (geo === 'county') return ok.get(key(v)); const m = String(v ?? '').match(/^\D*0*(\d{1,2})$/); return m && +m[1] >= 1 && +m[1] <= 50 ? +m[1] : null; };
    const cols = h.map((x, i) => i).filter(i => i !== at && h[i] && !/fips/i.test(h[i]) && rows.slice(1).some(r => numb(r[i]) != null)).slice(0, 20), good = [], bad = [];
    rows.slice(1).forEach((r, i) => { const n = place(r[at]); n ? good.push({ place: n, v: cols.map(c => numb(r[c])) }) : bad.push({ line: i + 2, why: '“' + (r[at] ?? '') + '” is not an Iowa ' + (geo === 'county' ? 'county' : 'Senate district') }); });
    return { missing: cols.length ? [] : ['a column of numbers'], good, bad, cols: cols.map(c => String(h[c]).slice(0, 50)), geo };
  }
  function corr(P) { const n = P.length; if (n < 3) return null; const mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n; let a = 0, b = 0, c = 0; for (const [x, y] of P) { a += (x - mx) * (y - my); b += (x - mx) ** 2; c += (y - my) ** 2; } return b && c ? a / Math.sqrt(b * c) : null; }
  root.Logic = { RACES, norm, t, margin, partisan, dedupe, pick, weight, blend, record, parse, guess, readPolls, readPlaces, date, corr };
})(typeof window === 'undefined' ? globalThis : window);
