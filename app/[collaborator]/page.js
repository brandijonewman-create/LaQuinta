import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Phone, MessageSquare } from 'lucide-react';
import Breadcrumbs from '@/components/shared/breadcrumbs';
import { JsonLd, breadcrumbSchema } from '@/lib/json-ld';
import { getAllPosts, getAllGuides } from '@/lib/blog';
import { PROFILES, getProfile, phoneHref, articlesNaming, profileSchema } from '@/lib/collaborator-profiles';

// One profile page per Collaborator at the site root (Brandi Jo, Dec 21, 2026).
// Pages come from lib/collaborator-profiles.js: one entry, one page.
export const dynamicParams = false;

// A profile slug must never take an address another page uses.
function reservedRootPaths() {
  const appDir = path.join(process.cwd(), 'app');
  const publicDir = path.join(process.cwd(), 'public');
  const names = new Set();
  for (const e of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (e.isDirectory() && !e.name.startsWith('[') && !e.name.startsWith('(') && !e.name.startsWith('_')) names.add(e.name);
    if (e.isFile()) names.add(e.name.replace(/\.(js|jsx|ts|tsx)$/, ''));
  }
  if (fs.existsSync(publicDir)) for (const n of fs.readdirSync(publicDir)) names.add(n);
  return names;
}

export function generateStaticParams() {
  const reserved = reservedRootPaths();
  const seen = new Set();
  for (const p of PROFILES) {
    if (reserved.has(p.slug)) throw new Error(`[collaborator-profiles] /${p.slug} is already a page on this site. Choose another slug.`);
    if (seen.has(p.slug)) throw new Error(`[collaborator-profiles] /${p.slug} is listed twice.`);
    seen.add(p.slug);
  }
  return PROFILES.map((p) => ({ collaborator: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProfile(params.collaborator);
  if (!p) return {};
  const title = `${p.name}, ${p.market} ${p.type === 'realtor' ? 'Realtor' : p.category}`;
  const description = p.bio[0];
  return {
    title,
    description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title, description, url: `/${p.slug}`, type: 'profile', images: p.photo ? [p.photo] : undefined },
  };
}

const btnSolid = 'inline-flex items-center justify-center gap-2 rounded-full bg-gold text-palm font-semibold tracking-[0.16em] uppercase text-xs px-7 py-4 hover:bg-sand-50 transition-colors';
const btnLine = 'inline-flex items-center justify-center gap-2 rounded-full border border-white/60 text-white font-semibold tracking-[0.16em] uppercase text-xs px-7 py-4 hover:bg-white hover:text-palm transition-colors';

export default function CollaboratorProfilePage({ params }) {
  const p = getProfile(params.collaborator);
  if (!p) notFound();

  const tel = phoneHref(p.phone);
  const articles = articlesNaming(p, { posts: getAllPosts(), guides: getAllGuides() });
  const initials = p.name.split(' ').map((w) => w[0]).slice(0, 2).join('');

  return (
    <>
      <JsonLd data={profileSchema(p)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: p.name, url: `/${p.slug}` }])} />

      <section className="bg-palm text-sand-50 border-t-2 border-gold mt-[65px] lg:mt-[81px]">
        <div className="container py-16 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="rounded-full bg-gradient-to-br from-gold to-gold/60 p-1.5 shadow-2xl">
            {p.photo ? (
              <img
                src={p.photo}
                alt={`${p.name}, ${p.business}`}
                className="h-60 w-60 md:h-72 md:w-72 rounded-full object-cover object-top border-4 border-palm"
              />
            ) : (
              <div className="h-60 w-60 md:h-72 md:w-72 rounded-full border-4 border-palm bg-ink/40 flex items-center justify-center font-serif text-7xl" aria-hidden="true">{initials}</div>
            )}
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base md:text-lg font-semibold uppercase tracking-[0.2em] text-gold">{p.market} {p.category}</p>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] mt-4">{p.name}</h1>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-sand-50/75">{p.business}</p>
            {p.headline && <p className="mt-6 font-serif text-2xl italic text-sand-100">{p.headline}</p>}

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-3">
              {p.type === 'realtor' && p.homeSearch && (
                <a href={p.homeSearch} target="_blank" rel="noopener" className={btnSolid}>
                  See homes with {p.firstName} <ArrowUpRight size={15} />
                </a>
              )}
              {tel && (
                <a href={`tel:${tel}`} className={btnLine}>
                  <Phone size={14} /> Call {p.phone}
                </a>
              )}
              {tel && (
                <a href={`sms:${tel}`} className={btnLine}>
                  <MessageSquare size={14} /> Text{p.firstName ? ` ${p.firstName}` : ''}
                </a>
              )}
              {p.website && (
                <a href={p.website} target="_blank" rel="noopener" className={btnLine}>
                  Website <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-14 lg:py-20">
        <Breadcrumbs items={[{ label: p.name }]} />

        <div className="grid lg:grid-cols-12 gap-12 mt-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl text-palm">About {p.firstName || p.name}</h2>
            <div className="mt-6 space-y-5 text-foreground/80 text-lg leading-relaxed">
              {p.bio.map((para, i) => <p key={i}>{para}</p>)}
            </div>

            {p.facts?.length > 0 && (
              <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6">
                {p.facts.map((f) => (
                  <div key={f.label} className="border-t border-palm/20 pt-4">
                    <dt className="text-[11px] uppercase tracking-[0.24em] text-gold">{f.label}</dt>
                    <dd className="font-serif text-xl text-palm mt-1">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {(p.license || p.address) && (
              <p className="mt-8 text-sm text-foreground/60">
                {[p.business, p.license, p.address && `${p.address.street}, ${p.address.city}, ${p.address.region} ${p.address.postalCode}`].filter(Boolean).join(' · ')}
              </p>
            )}

            {p.socials?.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-gold">Follow {p.firstName || p.name}</span>
                {p.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener" className="text-xs uppercase tracking-[0.2em] text-palm border-b border-palm/40 pb-0.5 hover:text-gold hover:border-gold transition-colors">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-5">
            <h2 className="font-serif text-3xl text-palm">{p.firstName || p.name} in our articles</h2>
            {articles.length ? (
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {articles.map((a) => (
                  <li key={a.href}>
                    <Link href={a.href} className="block py-4 font-serif text-lg text-palm hover:text-gold transition-colors">{a.title}</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-foreground/70">Articles featuring {p.name} appear here as they publish.</p>
            )}
          </aside>
        </div>
      </section>

      {tel && (
        <section className="bg-sand-100">
          <div className="container py-14 text-center">
            <p className="text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-gold">{p.market} {p.category}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-palm mt-3">Talk with {p.firstName || p.name}</h2>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <a href={`tel:${tel}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-palm text-sand-50 font-semibold tracking-[0.16em] uppercase text-xs px-7 py-4 hover:bg-palm/90"><Phone size={14} /> Call</a>
              <a href={`sms:${tel}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-palm text-palm font-semibold tracking-[0.16em] uppercase text-xs px-7 py-4 hover:bg-palm hover:text-sand-50"><MessageSquare size={14} /> Text</a>
              {p.type === 'realtor' && p.homeSearch && (
                <a href={p.homeSearch} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-palm text-palm font-semibold tracking-[0.16em] uppercase text-xs px-7 py-4 hover:bg-palm hover:text-sand-50">See homes with {p.firstName} <ArrowUpRight size={15} /></a>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
