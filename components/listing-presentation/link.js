// The home's details live after the # in the link. Browsers never send that
// part to a server, so the address is not saved or logged by the site.
export const MAX = { address: 90, highlight: 80 };

export function toHash({ address, community, highlights }) {
  const q = new URLSearchParams();
  q.set('home', address.trim().slice(0, MAX.address));
  q.set('in', community);
  highlights.map((h) => h.trim().slice(0, MAX.highlight)).filter(Boolean).slice(0, 3).forEach((h) => q.append('lead', h));
  return `#${q.toString()}`;
}

export function fromHash(hash) {
  const q = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  return {
    address: (q.get('home') || '').slice(0, MAX.address),
    community: q.get('in') || '',
    highlights: q.getAll('lead').slice(0, 3).map((h) => h.slice(0, MAX.highlight)),
  };
}
