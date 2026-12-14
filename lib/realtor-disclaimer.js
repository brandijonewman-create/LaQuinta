// Estimate notes that name the Real Estate Collaborator when the seat is
// signed (Brandi Jo, Dec 14, 2026). Fall back to general wording if open.
// The Terms page keeps the general MARKET_DISCLAIMER on purpose (Brandi Jo).
import { MARKET_DISCLAIMER } from '@/lib/site-config';
import { partner } from '@/lib/exclusive-partner';

const k = partner.status === 'signed' ? partner.signed : null;

export const REALTOR_NAME = k ? k.name : null;

export const NAMED_DISCLAIMER = k
  ? `Estimate only. Verify with ${k.name}, our California-licensed realtor (${k.license}), before transacting.`
  : MARKET_DISCLAIMER;

export const NAMED_DISCLAIMER_SHORT = k
  ? `Directional pricing only. Verify with ${k.name}, our California-licensed realtor.`
  : 'Directional pricing only. Verify with a California-licensed real estate professional.';
