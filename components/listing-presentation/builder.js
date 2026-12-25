'use client';

import { useState } from 'react';
import { toHash, MAX } from './link';

const field = 'mt-2 block w-full rounded-md border border-palm/30 bg-white px-4 py-3 text-base text-palm placeholder:text-palm/55 focus:outline-none focus:ring-2 focus:ring-gold';
const examples = ['On the 15th fairway', 'Santa Rosa Mountain views', 'Remodeled kitchen'];

export default function Builder({ communities, firstName }) {
  const [address, setAddress] = useState('');
  const [community, setCommunity] = useState('');
  const [highlights, setHighlights] = useState(['', '', '']);
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState('');

  const edit = (fn) => (e) => { fn(e.target.value); setUrl(''); setCopied(''); };
  const submit = (e) => {
    e.preventDefault();
    if (!address.trim() || !community) return;
    setUrl(`${window.location.origin}/listing-presentation${toHash({ address, community, highlights })}`);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied('Link copied.'); }
    catch { setCopied('Press and hold the link to copy it.'); }
  };

  return (
    <div className="-mt-11 md:-mt-[4.5rem] min-h-screen bg-sand-50 text-palm">
      <header className="bg-palm text-sand-50">
        <div className="mx-auto max-w-2xl px-6 py-12">
          <p className="text-gold font-semibold">La Quinta Golf Lifestyle</p>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight mt-3">Create a listing presentation</h1>
          <p className="mt-4 text-lg text-sand-50/85">{firstName}, enter the home you are meeting about. You get a private link to open at the appointment or text to the owner.</p>
        </div>
      </header>
      <form onSubmit={submit} className="mx-auto max-w-2xl px-6 py-10 space-y-7">
        <div>
          <label htmlFor="lp-address" className="font-semibold">Street address</label>
          <input id="lp-address" required maxLength={MAX.address} autoComplete="off" value={address} onChange={edit(setAddress)} className={field} />
        </div>
        <fieldset>
          <legend className="font-semibold">Community</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {communities.map((c) => (
              <label key={c.slug} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm focus-within:ring-2 focus-within:ring-gold ${community === c.slug ? 'border-palm bg-palm text-sand-50' : 'border-palm/30 bg-white'}`}>
                <input type="radio" name="community" required value={c.slug} checked={community === c.slug} onChange={edit(setCommunity)} className="sr-only" />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">Three things to lead with (optional)</legend>
          {highlights.map((h, i) => (
            <input key={i} id={`lp-lead-${i}`} aria-label={`Feature ${i + 1}`} maxLength={MAX.highlight} value={h} placeholder={`Example: ${examples[i]}`}
              onChange={edit((v) => setHighlights((old) => old.map((x, j) => (j === i ? v : x))))} className={field} />
          ))}
        </fieldset>
        <button type="submit" className="w-full rounded-full bg-palm px-7 py-4 font-semibold text-sand-50 hover:bg-palm-700">Create the presentation</button>
        <p className="text-sm text-palm/75">The address stays inside the link. The site does not save it. Anyone with the link can open the page.</p>
      </form>
      {url && (
        <section aria-live="polite" className="mx-auto max-w-2xl px-6 pb-16">
          <div className="rounded-lg bg-sand-100 p-6">
            <h2 className="font-serif text-2xl">Your presentation is ready</h2>
            <p className="mt-3 break-all text-sm select-all">{url}</p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a href={url} target="_blank" rel="noopener" className="rounded-full bg-gold px-7 py-4 text-center font-semibold text-palm">Open it</a>
              <button type="button" onClick={copy} className="rounded-full border border-palm px-7 py-4 font-semibold">Copy the link</button>
            </div>
            <p role="status" className="mt-3 text-sm">{copied}</p>
          </div>
        </section>
      )}
    </div>
  );
}
