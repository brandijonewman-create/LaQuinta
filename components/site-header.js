'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MapPin, Menu, Search, X } from 'lucide-react';
import { NAV_MENU, NAV_BUSINESS, NAV_CTA, site } from '@/lib/site-config';
import { Button } from '@/components/ui/button';
import AnnouncementBand from '@/components/promo/announcement-band';
import HeaderConditions from '@/components/header-conditions';

// Solid deep-navy header (#062840 via `bg-palm` token). Plain links, no
// dropdowns (Dec 22, 2026), on desktop and phone.

function isActive(pathname, href) {
  if (!pathname || !href || href.startsWith('/#')) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu on route change.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-300 bg-palm text-sand-50 border-b border-gold/20 ${
        scrolled ? 'shadow-lg shadow-palm/20' : ''
      }`}
    >
      <AnnouncementBand />
      {/* Location line with local time and weather (Dec 20, 2026). Desktop only, h-7;
          <main> carries md:pt-[4.5rem] (band 44px + this 28px) in app/layout.js. */}
      <div className="hidden md:block border-b border-sand-100/10">
        <div className="container flex h-7 items-center justify-end gap-6 text-[11px] text-sand-100/70">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em]">
            <MapPin size={12} className="text-gold" aria-hidden="true" />
            La Quinta, California
          </span>
          <HeaderConditions />
        </div>
      </div>
      <div className="container flex items-center justify-between h-16 lg:h-20 gap-4 2xl:gap-10">
        <Link href="/" className="flex items-center gap-2 group shrink-0" aria-label={site.name}>
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center h-full">
          {NAV_MENU.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex items-center h-10 px-2 2xl:px-3.5 text-[12px] uppercase tracking-[0.08em] 2xl:tracking-[0.12em] whitespace-nowrap transition-colors ${
                  active ? 'text-gold' : 'text-sand-50/85 hover:text-gold'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-2 right-2 -bottom-0.5 h-px bg-gold ${active ? '' : 'hidden'}`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-4 shrink-0">
          <Link
            href={NAV_BUSINESS.href}
            className={`text-[12px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
              isActive(pathname, NAV_BUSINESS.href) ? 'text-gold' : 'text-sand-50/85 hover:text-gold'
            }`}
          >
            {NAV_BUSINESS.label}
          </Link>
          <Button
            asChild
            size="sm"
            className="rounded-none whitespace-nowrap bg-gold text-palm font-semibold hover:bg-gold/90"
          >
            <Link href={NAV_CTA.href}>{NAV_CTA.label}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 shrink-0">
        <Link href="/search" aria-label="Search" className="inline-flex h-11 w-11 items-center justify-center text-sand-50 hover:text-gold transition-colors">
          <Search size={20} aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 -mr-2 text-sand-50"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </div>

      {mobileOpen && <MobileMenu pathname={pathname} onNavigate={() => setMobileOpen(false)} />}
    </header>
  );
}

function MobileMenu({ pathname, onNavigate }) {
  return (
    <div className="lg:hidden bg-palm border-t border-gold/20 max-h-[calc(100vh-7.5rem)] overflow-y-auto">
      <nav aria-label="Main" className="container py-3 flex flex-col">
        {NAV_MENU.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`py-4 text-sm uppercase tracking-[0.16em] border-b border-gold/15 ${
              isActive(pathname, item.href) ? 'text-gold' : 'text-sand-50/90'
            }`}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href={NAV_BUSINESS.href}
          onClick={onNavigate}
          className="py-4 text-sm uppercase tracking-[0.16em] text-sand-50/90 border-b border-gold/15"
        >
          {NAV_BUSINESS.label}
        </Link>
        <Button asChild className="mt-5 mb-2 rounded-none bg-gold text-palm font-semibold hover:bg-gold/90">
          <Link href={NAV_CTA.href} onClick={onNavigate}>
            {NAV_CTA.label}
          </Link>
        </Button>
      </nav>
    </div>
  );
}

function Wordmark() {
  return (
    <div className="flex flex-col leading-none text-sand-50 pr-2 lg:pr-4">
      <span className="font-serif text-[22px] md:text-[26px] tracking-[0.02em] leading-[0.95]">
        La&nbsp;Quinta
      </span>
      <span className="mt-1.5 text-[9px] md:text-[10px] uppercase tracking-[0.42em] text-gold opacity-95">
        Golf&nbsp;&middot;&nbsp;Lifestyle
      </span>
    </div>
  );
}
