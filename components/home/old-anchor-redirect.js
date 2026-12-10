'use client';

import { useEffect } from 'react';

// The realtor pitch moved from the home page to /collaborators#realtor
// (Dec 9, 2026). Old links to /#become-our-partner or /#partner-inquiry
// (emails, DMs, search results) land there instead of an empty anchor.
export default function OldAnchorRedirect() {
  useEffect(() => {
    const h = window.location.hash;
    if (h === '#become-our-partner') window.location.replace('/collaborators#realtor');
    else if (h === '#partner-inquiry') window.location.replace('/collaborators#partner-inquiry');
  }, []);
  return null;
}
