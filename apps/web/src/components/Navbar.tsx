'use client';

import React, { useState, useRef, useLayoutEffect, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container, Button, LiquidGlassSurface } from '@dentalvis/ui';
import { Menu, X, Compass, HeartPulse, Home } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DentalVisLogo } from './DentalVisLogo';
import { LanguageSwitch } from './LanguageSwitch';

const NAV_LINKS = [
  { href: '/home', labelEn: 'Home', labelTa: 'முகப்பு', icon: Home },
  { href: '/explore', labelEn: 'Procedures', labelTa: 'சிகிச்சைகள்', icon: Compass },
  { href: '/symptoms', labelEn: 'Symptoms', labelTa: 'அறிகுறிகள்', icon: HeartPulse },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language } = useLanguage();
  const pathname = usePathname();
  const isTamil = language === 'ta';

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pillRect, setPillRect] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const isLinkActive = useCallback(
    (href: string) => {
      if (href === '/home') return pathname === '/home';
      if (href === '/explore') return pathname.startsWith('/explore') || pathname.startsWith('/procedures');
      return pathname.startsWith(href);
    },
    [pathname]
  );

  const activeIndex = NAV_LINKS.findIndex((link) => isLinkActive(link.href));

  const measureActivePill = useCallback(() => {
    if (pathname === '/' || activeIndex < 0) {
      setPillRect((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    const activeEl = linkRefs.current[activeIndex];
    const containerEl = navRef.current;
    if (!activeEl || !containerEl) return;

    const nextLeft = activeEl.offsetLeft;
    const nextWidth = activeEl.offsetWidth;
    if (nextWidth <= 0) return;

    setPillRect((prev) => {
      if (prev.ready && Math.abs(prev.left - nextLeft) < 0.5 && Math.abs(prev.width - nextWidth) < 0.5) {
        return prev;
      }
      return { left: nextLeft, width: nextWidth, ready: true };
    });
  }, [activeIndex, pathname]);

  useLayoutEffect(() => {
    measureActivePill();
  }, [measureActivePill, language, pathname]);

  useEffect(() => {
    const containerEl = navRef.current;
    if (!containerEl || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      measureActivePill();
    });
    observer.observe(containerEl);
    linkRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [measureActivePill, language]);

  // Root welcome page has strictly no navigation
  if (pathname === '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <Container>
        <div className="flex items-center justify-between gap-2 lg:gap-4 h-20">
          {/* Brand Logo */}
          <div className="shrink-0">
            <DentalVisLogo variant="full" size="md" linkHref="/home" />
          </div>

          {/* Desktop Navigation Links (Floating Liquid Glass Lens Strip with Gliding Active Pill) */}
          <nav
            ref={navRef}
            aria-label={isTamil ? 'முதன்மை வழிசெலுத்தல்' : 'Primary Navigation'}
            className="hidden md:flex items-center gap-1 lg:gap-1.5 p-1 lg:p-1.5 rounded-2xl liquid-glass-lens isolate relative shrink-0"
          >
            <div aria-hidden="true" className="liquid-refractive-rim absolute inset-0 rounded-2xl pointer-events-none" />

            {/* Single continuous gliding active Liquid Glass pill */}
            <span
              aria-hidden="true"
              data-testid="nav-active-pill"
              data-active-index={activeIndex}
              style={{
                width: `${pillRect.width}px`,
                transform: `translate3d(${pillRect.left}px, 0, 0)`,
                opacity: pillRect.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute top-1 bottom-1 lg:top-1.5 lg:bottom-1.5 left-0 rounded-xl bg-gradient-to-r from-[#20B2AA] to-[#164B50] shadow-[0_6px_20px_-4px_rgba(32,178,170,0.52),inset_0_1px_0_rgba(255,255,255,0.45)] transition-[transform,width,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1.12,0.36,1)] motion-reduce:transition-none will-change-transform"
            />

            {NAV_LINKS.map((link, idx) => {
              const Icon = link.icon;
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-4 py-1.5 lg:py-2 rounded-xl text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors duration-250 motion-reduce:transition-none relative z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#164B50] hover:bg-white/55 hover:text-[#247F83]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 hidden lg:inline" />
                  <span>{isTamil ? link.labelTa : link.labelEn}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Language Selector & Quick Browse */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            <LanguageSwitch size="md" />

            <Link href="/explore" className="hidden lg:inline-flex">
              <Button size="sm" variant="mint" className="font-bold text-[#164B50]">
                {isTamil ? 'வழிகாட்டிகள்' : 'Explore'}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-2">
            <LanguageSwitch size="sm" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#164B50] liquid-glass-lens border border-white/80 shadow-xs hover:bg-white/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
              aria-label={isTamil ? 'வழிசெலுத்தல் பட்டியைத் திறக்கவும்' : 'Toggle navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown in Cohesive Liquid Glass */}
        {mobileMenuOpen && (
          <LiquidGlassSurface
            variant="primary"
            specular
            refractiveRim
            className="md:hidden mt-2 mb-3 p-4 space-y-2 rounded-2xl border border-white/90 shadow-xl"
          >
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
                    isActive
                      ? 'bg-gradient-to-r from-[#20B2AA] to-[#164B50] text-white shadow-sm'
                      : 'text-[#164B50] hover:bg-white/60'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-[#20B2AA]'}`} />
                  <span>{isTamil ? link.labelTa : link.labelEn}</span>
                </Link>
              );
            })}
            <div className="pt-2">
              <Link href="/explore" onClick={() => setMobileMenuOpen(false)} className="block">
                <Button className="w-full font-bold shadow-sm" variant="primary">
                  {isTamil ? 'சிகிச்சைகளை காண்க' : 'Browse Procedures'}
                </Button>
              </Link>
            </div>
          </LiquidGlassSurface>
        )}
      </Container>
    </header>
  );
}
