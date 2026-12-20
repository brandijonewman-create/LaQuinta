'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Menu, X } from 'lucide-react';
import { NAV_MENU, NAV_BUSINESS, NAV_CTA, site } from '@/lib/site-config';
import { Button } from '@/components/ui/button';
import AnnouncementBand from '@/components/promo/announcement-band';
import HeaderConditions from '@/components/header-conditions';

// Solid deep-navy header (#062840 via `bg-palm` token). Grouped menu
// (Dec 9, 2026): Golf, Communities, Homes, Directory, Read. Groups open a
// panel on hover, click or keyboard; the mobile menu shows the same groups.

function isActive(pathname, href) {
  if (!pathname || !href || href.startsWith('/#')) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupActive(pathname, group) {
  if (group.href) return isActive(pathname, group.href);
  return group.items.some((i) => isActive(pathname, i.href));
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close everything on route change.
  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape and outside click close the desktop panel.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenGroup(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  const openNow = (label) => {
    clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenGroup(null), 160);
  };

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
      <div className="container flex items-center justify-between h-16 lg:h-20 gap-6 xl:gap-10">
        <Link href="/" className="flex items-center gap-2 group shrink-0" aria-label={site.name}>
          <Wordmark />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:flex items-center gap-0 xl:gap-2 h-full">
          {NAV_MENU.map((group) => {
            const active = groupActive(pathname, group);
            const base = `relative inline-flex items-center gap-1.5 h-10 px-3 text-[12px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
              active ? 'text-gold' : 'text-sand-50/85 hover:text-gold'
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute left-3 right-3 -bottom-0.5 h-px bg-gold transition-transform duration-200 origin-left ${
                  active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            );

            if (group.href) {
              return (
                <Link key={group.label} href={group.href} className={base} aria-current={active ? 'page' : undefined}>
                  {group.label}
                  {underline}
                </Link>
              );
            }

            const isOpen = openGroup === group.label;
            const panelId = `nav-panel-${group.label.toLowerCase()}`;
            return (
              <div
                key={group.label}
                className="relative h-full flex items-center"
                onMouseEnter={() => openNow(group.label)}
                onMouseLeave={closeSoon}
              >
                <button
                  type="button"
                  className={base}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => (isOpen ? setOpenGroup(null) : openNow(group.label))}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      openNow(group.label);
                      requestAnimationFrame(() => {
                        document.querySelector(`#${panelId} a`)?.focus();
                      });
                    }
                  }}
                >
                  {group.label}
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                  {underline}
                </button>

                <div
                  id={panelId}
                  className={`absolute left-1/2 top-full -translate-x-1/2 pt-px transition-all duration-150 ${
                    isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                  }`}
                >
                  <div className="w-[300px] bg-palm border border-gold/25 border-t-2 border-t-gold shadow-2xl shadow-black/30 py-3">
                    <ul>
                      {group.items.map((item) => {
                        const itemActive = isActive(pathname, item.href);
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              tabIndex={isOpen ? 0 : -1}
                              aria-current={itemActive ? 'page' : undefined}
                              className={`block px-5 py-2.5 border-l-2 transition-colors focus:outline-none focus-visible:bg-white/5 ${
                                itemActive
                                  ? 'border-gold bg-white/5'
                                  : 'border-transparent hover:border-gold hover:bg-white/5'
                              }`}
                            >
                              <span className={`block font-serif text-[17px] leading-snug ${itemActive ? 'text-gold' : 'text-sand-50'}`}>
                                {item.label}
                              </span>
                              {item.note && (
                                <span className="block mt-0.5 text-[12px] leading-snug text-sand-50/60">{item.note}</span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <Link
            href={NAV_BUSINESS.href}
            className={`hidden xl:inline text-[12px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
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

      {mobileOpen && <MobileMenu pathname={pathname} onNavigate={() => setMobileOpen(false)} />}
    </header>
  );
}

function MobileMenu({ pathname, onNavigate }) {
  // Start with the group holding the current page open; Golf otherwise.
  const startOpen = NAV_MENU.find((g) => g.items && groupActive(pathname, g))?.label || 'Golf';
  const [open, setOpen] = useState(startOpen);

  return (
    <div className="lg:hidden bg-palm border-t border-gold/20 max-h-[calc(100vh-7.5rem)] overflow-y-auto">
      <nav aria-label="Main" className="container py-3 flex flex-col">
        {NAV_MENU.map((group) => {
          if (group.href) {
            const active = isActive(pathname, group.href);
            return (
              <Link
                key={group.label}
                href={group.href}
                onClick={onNavigate}
                className={`py-4 text-sm uppercase tracking-[0.16em] border-b border-gold/15 ${
                  active ? 'text-gold' : 'text-sand-50/90'
                }`}
              >
                {group.label}
              </Link>
            );
          }
          const isOpen = open === group.label;
          return (
            <div key={group.label} className="border-b border-gold/15">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : group.label)}
                aria-expanded={isOpen}
                className={`w-full flex items-center justify-between py-4 text-sm uppercase tracking-[0.16em] ${
                  groupActive(pathname, group) ? 'text-gold' : 'text-sand-50/90'
                }`}
              >
                {group.label}
                <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {isOpen && (
                <ul className="pb-3 pl-4 border-l border-gold/30 ml-1">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className={`block py-2.5 font-serif text-[17px] ${
                          isActive(pathname, item.href) ? 'text-gold' : 'text-sand-50'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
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
