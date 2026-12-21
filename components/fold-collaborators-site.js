'use client';

// La Quinta settings for the fold Collaborator spots
// (components/fold-collaborators.js). Mounted once in app/layout.js.

import { useMemo } from 'react';
import FoldCollaborators, { FoldSpot } from '@/components/fold-collaborators';

const THEME = {
  line: 'not-prose my-8 border-l-2 border-gold pl-4 text-[15px] leading-relaxed text-foreground/80',
  name: 'font-semibold text-palm underline decoration-gold underline-offset-4 hover:decoration-palm',
  nameText: 'font-semibold text-palm',
  cardName: 'block font-serif text-xl leading-tight mt-1 text-palm hover:underline underline-offset-4',
  inlineLink: 'font-semibold text-palm underline decoration-gold underline-offset-4 hover:decoration-palm whitespace-nowrap',
  contactInline: 'whitespace-nowrap',
  dot: 'text-foreground/40',
  contactRow: 'flex gap-2',
  btnSolid: 'whitespace-nowrap text-center bg-gold text-palm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50 transition',
  btnLine: 'whitespace-nowrap text-center border border-palm text-palm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-palm hover:text-sand-50 transition',
  card: 'not-prose my-10 max-w-3xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 bg-white border border-border border-l-4 border-l-gold p-4 sm:p-5',
  cardActions: 'flex flex-wrap sm:flex-col gap-2 shrink-0',
  eyebrow: 'text-[11px] uppercase tracking-[0.24em] text-gold font-semibold',
  fact: 'text-sm leading-snug mt-1 text-foreground/75',
  openHead: 'font-serif text-xl leading-tight mt-1 text-palm',
  photo: 'shrink-0 rounded-full object-cover object-top bg-palm ring-2 ring-gold',
  photoBlank: 'shrink-0 rounded-full bg-palm ring-2 ring-gold flex items-center justify-center font-serif text-lg text-sand-50',
  quoteBox: 'not-prose my-10 max-w-3xl flex items-start gap-4 sm:gap-5 border-y border-gold/60 py-6',
  quoteText: 'font-serif text-lg sm:text-xl leading-snug text-palm',
  quoteBy: 'mt-2 text-sm text-foreground/70',
  lineDark: 'not-prose my-8 max-w-3xl border-l-2 border-gold pl-4 text-[15px] leading-relaxed text-sand-50/85',
  nameDark: 'font-semibold text-sand-50 underline decoration-gold underline-offset-4 hover:decoration-sand-50',
  nameTextDark: 'font-semibold text-sand-50',
  cardNameDark: 'block font-serif text-xl leading-tight mt-1 text-sand-50 hover:underline underline-offset-4',
  inlineLinkDark: 'font-semibold text-gold underline decoration-gold/60 underline-offset-4 hover:text-sand-50 whitespace-nowrap',
  dotDark: 'text-sand-50/40',
  btnLineDark: 'whitespace-nowrap text-center border border-sand-50/70 text-sand-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-sand-50 hover:text-palm transition',
  cardDark: 'not-prose my-10 max-w-3xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 bg-white/5 border border-white/15 border-l-4 border-l-gold p-4 sm:p-5',
  eyebrowDark: 'text-[11px] uppercase tracking-[0.24em] text-gold font-semibold',
  factDark: 'text-sm leading-snug mt-1 text-sand-50/75',
  openHeadDark: 'font-serif text-xl leading-tight mt-1 text-sand-50',
  quoteBoxDark: 'not-prose my-10 max-w-3xl flex items-start gap-4 sm:gap-5 border-y border-gold/50 py-6',
  quoteTextDark: 'font-serif text-lg sm:text-xl leading-snug text-sand-50',
  quoteByDark: 'mt-2 text-sm text-sand-50/70',
};
function useConfig(data) {
  return useMemo(() => ({
    ...data,
    theme: THEME,
    joinFor: (key) => `/join?category=${encodeURIComponent(key)}`,
  }), [data]);
}

export default function SiteFolds({ data }) {
  const config = useConfig(data);
  return <FoldCollaborators config={config} />;
}

// One spot placed by a page itself, for a first screen with no Collaborator.
export function SiteFoldSpot({ data, category, variant = 'line', dark = false }) {
  const config = useConfig(data);
  return <div data-collaborator="spot"><FoldSpot config={config} category={category} variant={variant} dark={dark} /></div>;
}
