// Current conditions for the header's location line (Brandi Jo, Dec 20, 2026:
// time, temperature and weather beside "[City], [State]"). Source: the U.S.
// National Weather Service (api.weather.gov), free and public domain, read at
// the market's SITE.geo point. Cached on the server, so readers never call NWS.
import { NextResponse } from 'next/server';
// Market point for the weather reading.
const GEO = { lat: 33.6634, lng: -116.3100 };

export const revalidate = 900;

const UA = { 'User-Agent': 'GolfLifestyleNetwork (publisher@golflifestyle.net)', Accept: 'application/geo+json' };

export async function GET() {
  const geo = GEO;
  if (!geo) return NextResponse.json({ ok: false }, { status: 404 });
  try {
    const pts = await fetch(`https://api.weather.gov/points/${geo.lat.toFixed(4)},${geo.lng.toFixed(4)}`, { headers: UA, next: { revalidate: 86400 } });
    if (!pts.ok) throw new Error(`points ${pts.status}`);
    const p = (await pts.json()).properties || {};
    const hr = await fetch(p.forecastHourly, { headers: UA, next: { revalidate: 900 } });
    if (!hr.ok) throw new Error(`hourly ${hr.status}`);
    const periods = ((await hr.json()).properties || {}).periods || [];
    const now = Date.now();
    const cur = periods.find((x) => new Date(x.startTime).getTime() <= now && now < new Date(x.endTime).getTime()) || periods[0];
    if (!cur) throw new Error('no periods');
    return NextResponse.json(
      { ok: true, timeZone: p.timeZone, tempF: cur.temperatureUnit === 'F' ? cur.temperature : Math.round(cur.temperature * 9 / 5 + 32), sky: cur.shortForecast, isDaytime: cur.isDaytime },
      { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=3600' } }
    );
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 200, headers: { 'Cache-Control': 'public, s-maxage=300' } });
  }
}
