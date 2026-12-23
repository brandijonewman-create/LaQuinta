'use client';

// GA4 for every visitor, no cookie pop-up (Brandi Jo, Dec 9, 2026).
// A visitor who clicks "Opt out of analytics" in the footer is stored as
// 'declined' in localStorage and GA4 never loads for them again.
// Storage key: 'lqgl_analytics_consent'.

import { useEffect, useState, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { GA_ID } from '@/lib/analytics';

const STORAGE_KEY = 'lqgl_analytics_consent';

function readConsent() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeConsent(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* private-mode / disabled storage, no-op */
  }
}

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    if (typeof window === 'undefined' || !window.gtag || !GA_ID) return;
    if (window.__lqgl_initial_route_logged !== true) {
      window.__lqgl_initial_route_logged = true;
      return;
    }
    const qs = searchParams?.toString();
    const url = pathname + (qs ? `?${qs}` : '');
    window.gtag('event', 'page_view', {
      page_path: url,
      page_location: window.location.href,
      page_title: document.title,
      send_to: GA_ID,
    });
  }, [pathname, searchParams]);
  return null;
}

export default function ConsentAndAnalytics() {
  // 'unknown' until localStorage is read on the client.
  const [consent, setConsent] = useState('unknown');

  useEffect(() => {
    setConsent(readConsent() === 'declined' ? 'declined' : 'on');
    const optOut = () => {
      writeConsent('declined');
      setConsent('declined');
    };
    window.addEventListener('lqgl:analytics-opt-out', optOut);
    return () => window.removeEventListener('lqgl:analytics-opt-out', optOut);
  }, []);

  if (!GA_ID || consent !== 'on') return null;

  return (
    <>
      <Script
        id="ga-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          // Our own devices (see /not-counted) stay out of the numbers.
          if (document.cookie.indexOf('gln_not_counted=1') > -1) window['ga-disable-${GA_ID}'] = true;
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { anonymize_ip: true });
        `}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}
