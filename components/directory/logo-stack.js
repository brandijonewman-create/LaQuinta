'use client';

import { useImageOk } from '@/components/shared/listing-logo';

function StackLogo({ src }) {
  const { ref, failed, onError } = useImageOk(src);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt="" width={28} height={28} loading="lazy" referrerPolicy="no-referrer"
      onError={onError} className="h-7 w-7 rounded-full border-2 border-white bg-white object-contain" />
  );
}

// Up to three logos from a category, shown on its tile. Failed images drop out.
export default function LogoStack({ logos = [] }) {
  if (!logos.length) return null;
  return (
    <div className="flex -space-x-2" aria-hidden="true">
      {logos.map((src) => <StackLogo key={src} src={src} />)}
    </div>
  );
}
