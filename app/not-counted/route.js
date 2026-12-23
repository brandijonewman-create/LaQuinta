// Marks this browser as ours so Google Analytics leaves its visits out
// (Brandi Jo, Dec 23, 2026). Her phone's IP address changes on its own (Apple
// Private Relay), so an IP filter misses her visits. A cookie does the job.
//
// Open https://scottsdalegolflifestyle.com/not-counted once in each browser on
// each device. It walks through every live site, one after another, because a
// site can only set its own cookie. /not-counted?off=1 counts the browser again.
// The same file lives in the scottsdale, LaQuinta and PalmBeach repos: a new
// live site goes on this list in all three. It only ever forwards to this list.

export const dynamic = 'force-dynamic';

const SITES = [
  'scottsdalegolflifestyle.com',
  'laquintagolflifestyle.com',
  'palmbeachgolflifestyle.com',
  'naplesgolflifestyle.com',
  'fortlauderdalegolflifestyle.com',
  'sarasotagolflifestyle.com',
  'venicegolflifestyle.com',
  'fortmyersgolflifestyle.com',
  'eastvalleygolflifestyle.com',
  'palmspringsgolflifestyle.com',
  'palmdesertgolflifestyle.com',
  'indianwellsgolflifestyle.com',
  'ranchomiragegolflifestyle.com',
  'sandiegogolflifestyle.com',
  'lasvegasgolflifestyle.com',
  'hillcountrygolflifestyle.com',
  'pineywoodsgolflifestyle.com',
  'cabogolflifestyle.com',
  'mauritiusgolflifestyle.com',
  'atlantagolflifestyle.com',
  'bahamasgolflifestyle.com',
  'oklahomacitygolflifestyle.com',
];

export async function GET(request) {
  const q = new URL(request.url).searchParams;
  const off = q.get('off') === '1';
  const step = Math.min(Math.max(parseInt(q.get('step') || '0', 10) || 0, 0), SITES.length - 1);
  const next = step + 1 < SITES.length ? `https://${SITES[step + 1]}/not-counted?step=${step + 1}${off ? '&off=1' : ''}` : null;
  const title = next
    ? `${off ? 'Counting this device again' : 'Taking this device out of the count'}: site ${step + 1} of ${SITES.length}`
    : off ? 'Done. This device is counted again.' : `Done. This device is not counted on any of the ${SITES.length} sites.`;
  const note = next ? 'Keep this page open. It moves on by itself.' : 'You can close this page.';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${title}</title>${next ? `<meta http-equiv="refresh" content="1;url=${next.replace(/&/g, '&amp;')}">` : ''}</head><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#062840;color:#fff;font-family:Georgia,serif;text-align:center;padding:24px;box-sizing:border-box"><main><h1 style="font-size:28px;font-weight:400;line-height:1.3">${title}</h1><p style="font-size:18px">${note}</p></main></body></html>`;
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
      'set-cookie': `gln_not_counted=${off ? '' : '1'}; Path=/; Max-Age=${off ? 0 : 34560000}; Secure; SameSite=Lax`,
    },
  });
}
