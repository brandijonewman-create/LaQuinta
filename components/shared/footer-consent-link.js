'use client';

// Footer link that turns Google Analytics off for this visitor (no pop-up).
// <ConsentAndAnalytics /> listens for the event and stores the choice.

import { useState } from 'react';

export default function FooterConsentLink({ className = '' }) {
  const [done, setDone] = useState(false);
  function optOut() {
    window.dispatchEvent(new Event('lqgl:analytics-opt-out'));
    setDone(true);
  }
  return (
    <button type="button" onClick={optOut} className={className} disabled={done}>
      {done ? 'Analytics off' : 'Opt out of analytics'}
    </button>
  );
}
