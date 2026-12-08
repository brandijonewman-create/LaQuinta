'use client';

import { useState } from 'react';

// Directory listing logo (Brandi Jo, Dec 8, 2026: logos on every listing).
// Shows the business's own logo from its Google Business Profile when the
// listing data carries one (field "logo"); otherwise, or if the image fails
// to load, a monogram of the business's initials. Never an AI-made logo.
function initials(name) {
  const words = String(name || '')
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !['the', 'of', 'and', 'at', 'la', 'a'].includes(w.toLowerCase()));
  return (words[0]?.[0] || '') + (words[1]?.[0] || '');
}

export default function ListingLogo({ name, logo }) {
  const [failed, setFailed] = useState(false);
  const showImage = logo && !failed;
  return (
    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border bg-white flex items-center justify-center">
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={`${name} logo`}
          width={56}
          height={56}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true" className="font-serif text-lg uppercase text-palm">
          {initials(name)}
        </span>
      )}
    </div>
  );
}
