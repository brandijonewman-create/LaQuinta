'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { LA_QUINTA_CENTER, mapPoints } from '@/lib/map-points';

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

const COLOR = { club: '#B45D3C', place: '#C8A24A', trail: '#1F3A2E' };

// snippet: home page version (Dec 11, 2026), clubs only, shorter, no legend.
export default function LifestyleMap({ snippet = false }) {
  const node = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (!TOKEN || !node.current || map.current) return;
    mapboxgl.accessToken = TOKEN;
    map.current = new mapboxgl.Map({
      container: node.current,
      style: 'mapbox://styles/mapbox/outdoors-v12',
      center: [LA_QUINTA_CENTER.lon, LA_QUINTA_CENTER.lat],
      zoom: LA_QUINTA_CENTER.zoom,
      attributionControl: true,
    });
    map.current.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');

    map.current.on('load', () => {
      for (const p of (snippet ? mapPoints.filter((x) => x.type === 'club') : mapPoints)) {
        const el = document.createElement('div');
        if (p.type === 'club') {
          // Labeled name pin, same look as the Scottsdale community map.
          el.style.cssText = 'background:#D4A437;color:#062840;border:2px solid #062840;border-radius:9999px;padding:4px 10px;font-family:Georgia,serif;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.3);white-space:nowrap;';
          el.textContent = p.name;
        } else {
          el.style.cssText = `width:11px;height:11px;border-radius:50%;background:${COLOR[p.type]||'#1F3A2E'};border:2px solid #FAF6EE;box-shadow:0 1px 4px rgba(26,23,20,0.3);cursor:pointer;`;
        }
        const popupHtml = p.href
          ? `<div style="font-family:Georgia,serif;"><div style="font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#B45D3C;font-family:Arial,sans-serif;margin-bottom:4px;">${p.access || 'Golf community'}</div><div style="font-size:16px;color:#1F3A2E;">${p.name}</div><a href="${p.href}" style="display:inline-block;margin-top:8px;font-size:11px;font-family:Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#B45D3C;text-decoration:none;border-bottom:1px solid #B45D3C;">See the community →</a></div>`
          : `<div style="font-family:Georgia,serif;"><div style="font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#7A6E60;font-family:Arial,sans-serif;margin-bottom:4px;">${p.type==='trail'?'Trail':'Landmark'}</div><div style="font-size:15px;color:#1F3A2E;">${p.name}</div></div>`;
        new mapboxgl.Marker({ element: el, anchor: p.type === 'club' ? 'bottom' : 'center' })
          .setLngLat([p.lon, p.lat])
          .setPopup(new mapboxgl.Popup({ offset: 14, closeButton: false }).setHTML(popupHtml))
          .addTo(map.current);
      }
      // Fit every club on screen (phones included).
      const clubs = mapPoints.filter((x) => x.type === 'club');
      if (clubs.length > 1) {
        const b = new mapboxgl.LngLatBounds();
        clubs.forEach((c) => b.extend([c.lon, c.lat]));
        map.current.fitBounds(b, { padding: 50, maxZoom: 13.5, duration: 0 });
      }
    });

    return () => { map.current?.remove(); map.current = null; };
  }, []);

  if (!TOKEN) {
    return (
      <div className="border border-border bg-sand-50 p-10 text-center">
        <p className="text-foreground/70">Map token not configured.</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div ref={node} className={snippet ? 'w-full h-[440px] border border-border' : 'w-full h-[68vh] min-h-[460px] border border-border'} />
      {!snippet && <div className="mt-5 flex flex-wrap gap-5 text-xs uppercase tracking-[0.18em] text-foreground/65">
        <span className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-full" style={{background: COLOR.club, border:'2px solid #FAF6EE'}} />Golf community</span>
        <span className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-full" style={{background: COLOR.place, border:'2px solid #FAF6EE'}} />Landmark</span>
        <span className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-full" style={{background: COLOR.trail, border:'2px solid #FAF6EE'}} />Trailhead</span>
      </div>}
    </div>
  );
}
