'use client';

// Local time, temperature and sky for the header's location line
// (Brandi Jo, Dec 20, 2026). Time runs in the market's own time zone. Weather
// comes from /api/weather (National Weather Service, cached 15 minutes).
// Shows the time alone if the weather feed is down; nothing is made up.
import { useEffect, useState } from 'react';
import { Clock, Sun, Moon, Cloud, CloudSun, CloudRain, CloudLightning, CloudFog, Snowflake, Wind } from 'lucide-react';
const FALLBACK_TZ = 'America/Los_Angeles';

function skyIcon(sky = '', day = true) {
  const s = sky.toLowerCase();
  if (/thunder/.test(s)) return CloudLightning;
  if (/snow|sleet|ice|flurr/.test(s)) return Snowflake;
  if (/rain|shower|drizzle/.test(s)) return CloudRain;
  if (/fog|haze|smoke|dust/.test(s)) return CloudFog;
  if (/wind|breezy/.test(s)) return Wind;
  if (/partly|mostly sunny|mostly clear/.test(s)) return day ? CloudSun : Moon;
  if (/cloud|overcast/.test(s)) return Cloud;
  return day ? Sun : Moon;
}

export default function HeaderConditions({ className = '' }) {
  const [wx, setWx] = useState(null);
  const [now, setNow] = useState(null);

  useEffect(() => {
    fetch('/api/weather').then((r) => r.json()).then((d) => { if (d && d.ok) setWx(d); }).catch(() => {});
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const tz = (wx && wx.timeZone) || FALLBACK_TZ;
  if (!now || !tz) return null;
  const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(now);
  const Icon = wx ? skyIcon(wx.sky, wx.isDaytime) : null;

  return (
    <span className={`flex items-center gap-4 ${className}`}>
      <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" aria-hidden="true" /> {time}</span>
      {wx && (
        <span className="flex items-center gap-1.5">
          <Icon className="h-3 w-3" aria-hidden="true" /> {wx.tempF}°F · {wx.sky}
        </span>
      )}
    </span>
  );
}
