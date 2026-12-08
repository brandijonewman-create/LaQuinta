'use client';

import { useEffect, useRef, useState } from 'react';

// Directory listing logo (Brandi Jo, Dec 8, 2026: logos on every listing).
// Shows the business's own logo from its Google Business Profile when the
// listing data carries one; otherwise, or if the image fails to load (checked
// again after hydration, since an image can fail before React attaches its
// handler), a monogram of the business's initials. Never an AI-made logo.
function initials(name) {
  const words = String(name || '')
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !['the', 'of', 'and', 'at', 'la', 'a'].includes(w.toLowerCase()));
  return (words[0]?.[0] || '') + (words[1]?.[0] || '');
}

export function useImageOk(src) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);
  return { ref, failed: !src || failed, onError: () => setFailed(true) };
}

export default function ListingLogo({ name, logo, size = 56 }) {
  const { ref, failed, onError } = useImageOk(logo);
  return (
    <div
      className="shrink-0 overflow-hidden rounded-full border border-border bg-white flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={logo}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
          onError={onError}
        />
      ) : (
        <span aria-hidden="true" className="font-serif text-lg uppercase text-palm">
          {initials(name)}
        </span>
      )}
    </div>
  );
}
