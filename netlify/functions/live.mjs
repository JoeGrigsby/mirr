// Live layers for the Chicago and Vicinity map (Field Guide 013).
// /live/weather : airport weather reports from aviationweather.gov, no key needed.
// /live/traffic : TomTom traffic incidents. Needs TOMTOM_API_KEY in the site's
//                 environment variables; without it the page shows expressways only.
// Answers are shared through Netlify's CDN, so visitors do not multiply requests.
const BBOX = "-88.12,41.58,-87.38,42.145";
const STATIONS = "KMDW,KORD,KPWK,KLOT,KGYY";
const FIELDS =
  "{incidents{type,geometry{type,coordinates},properties{iconCategory,magnitudeOfDelay,events{description},from,to,delay}}}";
// accident, dangerous conditions, jam, lane closed, road closed, flooding, broken down vehicle
const KINDS = { 1: "crash", 3: "crash", 6: "jam", 7: "crash", 8: "shut", 11: "crash", 14: "crash" };

const reply = (body, status, seconds) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "cache-control": "public, max-age=60",
      "netlify-cdn-cache-control": `public, durable, s-maxage=${seconds}`,
    },
  });

const getJSON = async (url) => {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    headers: { "user-agent": "storyfieldguideprojects.com map" },
  });
  if (!r.ok) throw new Error(`upstream ${r.status}`);
  return r.json();
};

async function weather() {
  const list = await getJSON(`https://aviationweather.gov/api/data/metar?ids=${STATIONS}&format=json`);
  const reports = list.map((m) => m.rawOb).filter(Boolean);
  if (!reports.length) throw new Error("no reports");
  return { at: Date.now(), reports };
}

async function traffic(key) {
  const q = new URLSearchParams({
    key, bbox: BBOX, fields: FIELDS, language: "en-US",
    categoryFilter: Object.keys(KINDS).join(","), timeValidityFilter: "present",
  });
  const data = await getJSON(`https://api.tomtom.com/traffic/services/5/incidentDetails?${q}`);
  const all = (data.incidents || [])
    .map(({ geometry: g, properties: p }) => {
      const k = KINDS[p?.iconCategory];
      const pts = g?.type === "Point" ? [g.coordinates] : g?.coordinates;
      if (!k || !pts?.length) return null;
      return {
        k, m: p.magnitudeOfDelay || 0, d: p.delay || 0, a: p.from || "", b: p.to || "",
        e: p.events?.[0]?.description || "",
        p: pts.map(([lo, la]) => [+lo.toFixed(4), +la.toFixed(4)]),
      };
    })
    .filter(Boolean);
  const worst = (x, y) => y.d - x.d || y.p.length - x.p.length;
  const shut = all.filter((i) => i.k === "shut").sort(worst);
  const moving = all.filter((i) => i.k !== "shut").sort(worst);
  return { at: Date.now(), incidents: [...moving.slice(0, 150), ...shut.slice(0, 60)] };
}

export default async (req) => {
  const what = new URL(req.url).pathname.split("/").pop();
  try {
    if (what === "weather") return reply(await weather(), 200, 600);
    const key = process.env.TOMTOM_API_KEY;
    if (!key) return reply({ error: "not_configured" }, 503, 60);
    return reply(await traffic(key), 200, 300);
  } catch (e) {
    console.error(`live ${what}: ${e.message}`);
    return reply({ error: "unavailable" }, 502, 30);
  }
};

export const config = { path: ["/live/weather", "/live/traffic"], method: "GET" };
