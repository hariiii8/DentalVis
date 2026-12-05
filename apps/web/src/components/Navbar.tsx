'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button, LiquidGlassSurface, ClinicalDisclaimerBanner } from '@dentalvis/ui';
import {
  Home,
  FilePlus2,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  Info,
  Globe,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DentalVisLogo } from './DentalVisLogo';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const { language, setLanguage, toggleLanguage } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const syncHash = () => {
      if (typeof window !== 'undefined') {
        setActiveHash(window.location.hash);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  useEffect(() => {
    if (!aboutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAboutOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aboutOpen]);

  // Root welcome page has strictly no navigation
  if (pathname === '/') {
    return null;
  }

  const isTamil = language === 'ta';

  const navLinks = [
    {
      id: 'home',
      href: '/home',
      hash: '',
      labelEn: 'Home',
      labelTa: 'முகப்பு',
      icon: Home,
    },
    {
      id: 'procedures',
      href: '/explore#directory',
      hash: '#directory',
      labelEn: 'Explore Procedures',
      labelTa: 'சிகிச்சைகள்',
      icon: FilePlus2,
    },
    {
      id: 'specialties',
      href: '/explore#specialties',
      hash: '#specialties',
      labelEn: 'Specialties',
      labelTa: 'சிறப்புத் துறைகள்',
      icon: Stethoscope,
    },
    {
      id: 'symptoms',
      href: '/symptoms',
      hash: '',
      labelEn: 'Symptoms',
      labelTa: 'அறிகுறிகள்',
      icon: HeartPulse,
    },
    {
      id: 'emergency',
      href: '/explore/dental-trauma-emergency',
      hash: '',
      labelEn: 'Emergency',
      labelTa: 'அவசரம்',
      icon: ShieldAlert,
    },
  ];

  const isLinkActive = (id: string) => {
    if (id === 'home') return pathname === '/home';
    if (id === 'emergency') return pathname === '/explore/dental-trauma-emergency';
    if (id === 'symptoms') return pathname.startsWith('/symptoms');
    if (id === 'specialties') {
      return (
        (pathname === '/explore' && activeHash === '#specialties') ||
        (pathname.startsWith('/explore/') && pathname !== '/explore/dental-trauma-emergency')
      );
    }
    if (id === 'procedures') {
      return (
        (pathname === '/explore' && activeHash !== '#specialties') ||
        pathname.startsWith('/procedures')
      );
    }
    return false;
  };

  const handleNavClick = (hash: string) => {
    setActiveHash(hash);
    setMobileMenuOpen(false);
  };

  const renderSidebarBody = (isDrawer = false) => (
    <div className="flex flex-col h-full justify-between px-4 py-6 relative z-10">
      {/* Brand + Navigation */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <Link
            href="/home"
            onClick={() => handleNavClick('')}
            className="flex flex-col items-center w-full text-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-2xl py-2 group"
          >
            <div className="relative w-14 h-14 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/dashboard/sidebar-tooth-mark.svg"
                alt="DentalVis"
                fill
                priority
                className="object-contain drop-shadow-[0_6px_14px_rgba(14,75,75,0.28)]"
              />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(14,75,75,0.28)]">
              DentalVis
            </span>
          </Link>

          {isDrawer && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/25 text-white hover:bg-white/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav aria-label={isTamil ? 'முதன்மை வழிசெலுத்தல்' : 'Main Navigation'} className="space-y-1.5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isLinkActive(link.id);
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.hash)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164B50] ${
                  active
                    ? 'bg-white/80 backdrop-blur-md text-[#164B50] shadow-[0_8px_22px_rgba(20,91,89,0.14)] border border-white'
                    : 'text-[#164B50]/90 hover:bg-white/40 hover:text-[#145B59]'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    active ? 'text-[#20B2AA]' : 'text-[#164B50]/80'
                  }`}
                />
                <span className="truncate">{isTamil ? link.labelTa : link.labelEn}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Bilingual Switcher + About */}
      <div className="space-y-3 pt-4 border-t border-white/50">
        <div
          role="group"
          aria-label={isTamil ? 'மொழி தேர்வு' : 'Language selector'}
          className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white/60 backdrop-blur-md border border-white/85 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
              language === 'en'
                ? 'bg-white text-[#164B50] shadow-xs'
                : 'text-[#587477] hover:text-[#164B50]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('ta')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
              language === 'ta'
                ? 'bg-white text-[#164B50] shadow-xs'
                : 'text-[#587477] hover:text-[#164B50]'
            }`}
          >
            தமிழ்
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            setAboutOpen(true);
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#164B50]/85 hover:bg-white/45 hover:text-[#145B59] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
        >
          <Info className="w-[18px] h-[18px] text-[#247F83] shrink-0" />
          <span>{isTamil ? 'தளம் பற்றி' : 'About'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP FROSTED GLASS SIDEBAR */}
      <aside
        className="hidden lg:flex lg:flex-col lg:w-[236px] xl:w-[248px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen relative overflow-hidden border-r border-white/80 shadow-[8px_0_32px_rgba(20,91,89,0.08)] z-40"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 138, 143, 0.94) 0%, rgba(98, 191, 190, 0.84) 34%, rgba(206, 237, 239, 0.88) 72%, rgba(234, 245, 248, 0.96) 100%)',
          backdropFilter: 'blur(28px) saturate(180%)',
        }}
      >
        {/* Subtle translucent caustic wave accent inside sidebar */}
        <div
          aria-hidden="true"
          className="absolute -left-16 top-1/3 w-64 h-64 rounded-full bg-white/25 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 bottom-12 w-48 h-48 rounded-full bg-[#A4E6D5]/30 blur-2xl pointer-events-none"
        />
        {renderSidebarBody(false)}
      </aside>

      {/* MOBILE / TABLET STICKY LIQUID GLASS TOP BAR */}
      <header className="lg:hidden sticky top-0 z-40 glass-nav px-4 sm:px-6 h-16 flex items-center justify-between w-full">
        <DentalVisLogo variant="full" size="sm" linkHref="/home" />

        <div className="flex items-center gap-2">
          <Button
            variant="glass"
            size="sm"
            onClick={toggleLanguage}
            aria-label={isTamil ? 'Switch to English' : 'தமிழுக்கு மாறவும்'}
            className="px-2.5 py-1.5 text-xs gap-1.5 liquid-glass-lens font-bold"
          >
            <Globe className="w-3.5 h-3.5 text-[#20B2AA]" />
            <span>{isTamil ? 'EN' : 'தமிழ்'}</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-xl text-[#164B50] liquid-glass-lens border border-[#C8E7E3] shadow-xs hover:bg-[#DDF5F1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
            aria-label={isTamil ? 'வழிசெலுத்தல் பட்டியைத் திறக்கவும்' : 'Open navigation menu'}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* MOBILE SLIDE-OVER SIDEBAR DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#145B59]/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            className="relative w-72 max-w-[85vw] h-full shadow-2xl border-r border-white/80 overflow-y-auto"
            style={{
              background:
                'linear-gradient(180deg, rgba(36, 138, 143, 0.96) 0%, rgba(98, 191, 190, 0.90) 34%, rgba(206, 237, 239, 0.95) 72%, rgba(234, 245, 248, 0.98) 100%)',
              backdropFilter: 'blur(28px)',
            }}
          >
            {renderSidebarBody(true)}
          </div>
        </div>
      )}

      {/* ABOUT DENTALVIS CLINICAL INFORMATION MODAL */}
      {aboutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-dentalvis-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#145B59]/45 backdrop-blur-sm"
          onClick={() => setAboutOpen(false)}
        >
          <LiquidGlassSurface
            variant="primary"
            specular
            refractiveRim
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg p-6 sm:p-8 space-y-5 shadow-2xl bg-[#F5FAF9]/95"
          >
            <div className="flex items-start justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#20B2AA] to-[#145B59] flex items-center justify-center text-white shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h2 id="about-dentalvis-title" className="text-xl font-extrabold text-[#164B50]">
                    {isTamil ? 'DentalVis பற்றி' : 'About DentalVis'}
                  </h2>
                  <p className="text-xs font-semibold text-[#247F83]">
                    {isTamil ? 'இருமொழி பல் மருத்துவக் கல்வித் தளம்' : 'Bilingual Patient Dental Education Platform'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label={isTamil ? 'மூடு' : 'Close'}
                className="p-2 rounded-xl text-[#587477] hover:bg-[#DDF5F1] hover:text-[#164B50] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#587477] leading-relaxed relative z-10">
              <p>
                {isTamil
                  ? 'DentalVis என்பது நோயாளிகளுக்கு பல் மருத்துவ சிகிச்சைகள், வாய் உடற்கூறியல் மற்றும் அறிகுறிகளை எளிய ஆங்கிலம் மற்றும் தமிழில் காட்சிப் பதிவுகள் மூலம் விளக்கும் கல்வித் தளமாகும்.'
                  : 'DentalVis helps patients prepare calmly for dental consultations with clear, visual explanations across 48 clinical procedures and 15 dental specialties in English and Tamil.'}
              </p>
              <p>
                {isTamil
                  ? 'அனைத்து 3D மாதிரிகள், உடற்கூறியல் வரைபடங்கள் மற்றும் வீடியோ விளக்கங்கள் கல்விப் புரிதலுக்காக மட்டுமே வடிவமைக்கப்பட்டுள்ளன.'
                  : 'Interactive anatomy references, procedural breakdowns, and curated clinical videos are presented purely for patient education and informed provider discussions.'}
              </p>
            </div>

            <div className="relative z-10">
              <ClinicalDisclaimerBanner lang={language} />
            </div>

            <div className="flex justify-end relative z-10">
              <Button variant="primary" size="sm" onClick={() => setAboutOpen(false)}>
                {isTamil ? 'புரிந்தது' : 'Close'}
              </Button>
            </div>
          </LiquidGlassSurface>
        </div>
      )}
    </>
  );
}
