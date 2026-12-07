'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Container, Button, Badge, LiquidGlassSurface } from '@dentalvis/ui';
import {
  CANONICAL_DEPARTMENTS,
  getVisibleProcedures,
  ProcedureDetail,
  DepartmentDto,
} from '@dentalvis/common';
import { Search, ArrowRight, Play, X, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getDepartmentImageSrc, getProcedureImageSrc } from '@/lib/mediaAssets';
import { searchProcedures, normalizeSearchQuery } from '@/lib/procedureSearch';
import { formatTamilDisplayText, getLocalizedDepartmentName } from '@/lib/localization';

interface PopularSpecialtyConfig {
  code: string;
  shortTitleEn: string;
  shortTitleTa: string;
}

const POPULAR_SPECIALTIES: PopularSpecialtyConfig[] = [
  { code: 'REST', shortTitleEn: 'Restorative Dentistry', shortTitleTa: 'பல் மறுசீரமைப்பு' },
  { code: 'ORTH', shortTitleEn: 'Orthodontics', shortTitleTa: 'பல் சீரமைப்பு' },
  { code: 'OMFS', shortTitleEn: 'Oral Surgery', shortTitleTa: 'வாய் அறுவை சிகிச்சை' },
  { code: 'PERIO', shortTitleEn: 'Periodontics', shortTitleTa: 'ஈறு சிகிச்சை' },
  { code: 'ENDO', shortTitleEn: 'Endodontics', shortTitleTa: 'வேர் கால்வாய்' },
  { code: 'PROS', shortTitleEn: 'Prosthodontics', shortTitleTa: 'செயற்கைப் பல்' },
];

interface FeaturedProcedureConfig {
  slug: string;
  imageSrc: string;
  subtitleEn: string;
  subtitleTa: string;
}

const FEATURED_LEARNING_CONFIG: FeaturedProcedureConfig[] = [
  {
    slug: 'root-canal-treatment',
    imageSrc: '/images/dashboard/featured-root-canal.jpg',
    subtitleEn: 'Learn the step-by-step process',
    subtitleTa: 'படிப்படியான சிகிச்சை முறையை அறியுங்கள்',
  },
  {
    slug: 'dental-crowns',
    imageSrc: '/images/dashboard/featured-dental-crowns.jpg',
    subtitleEn: 'Restore strength & aesthetics',
    subtitleTa: 'வலிமை & இயற்கை தோற்றத்தை மீட்டெடுக்க',
  },
  {
    slug: 'single-dental-implant',
    imageSrc: '/images/dashboard/featured-dental-implants.jpg',
    subtitleEn: 'A lasting solution',
    subtitleTa: 'நிரந்தரமான நவீன தீர்வு',
  },
];

export default function MainHomePage() {
  const { language } = useLanguage();
  const isTamil = language === 'ta';
  const router = useRouter();

  const [heroQuery, setHeroQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  const visibleProcedures = useMemo(() => getVisibleProcedures(), []);

  const searchMatches = useMemo(() => {
    const normalized = normalizeSearchQuery(heroQuery);
    if (!normalized) return [];
    return searchProcedures(visibleProcedures, normalized);
  }, [heroQuery, visibleProcedures]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    setDropdownOpen(false);
    if (trimmed) {
      router.push(`/explore?q=${encodeURIComponent(trimmed)}#directory`);
    } else {
      router.push('/explore#directory');
    }
  };

  // Resolve popular specialties from canonical dataset for dashboard preview
  const specialtyCards = useMemo(() => {
    return POPULAR_SPECIALTIES.map((cfg) => {
      const dept = CANONICAL_DEPARTMENTS.find((d) => d.code === cfg.code);
      if (!dept) return null;
      return { ...cfg, dept };
    }).filter((item): item is PopularSpecialtyConfig & { dept: DepartmentDto } => item !== null);
  }, []);

  // Resolve featured procedure records from canonical dataset
  const featuredProcedures = useMemo(() => {
    return FEATURED_LEARNING_CONFIG.map((cfg) => {
      const procedure = visibleProcedures.find((p) => p.slug === cfg.slug);
      if (!procedure) return null;
      return { ...cfg, procedure };
    }).filter((item): item is FeaturedProcedureConfig & { procedure: ProcedureDetail } => item !== null);
  }, [visibleProcedures]);

  // Quick Access strictly to the two primary exploration sections: Procedures & Symptoms
  const quickAccessItems = [
    {
      href: '/explore',
      imageSrc: '/images/dashboard/quick-procedures.svg',
      badgeEn: 'Procedures Hub',
      badgeTa: 'சிகிச்சைகள்',
      titleEn: 'Explore Procedures',
      titleTa: 'சிகிச்சைகளை ஆராயுங்கள்',
      descEn: 'Discover detailed visual guides, timelines, and step-by-step explanations across all 48 dental treatments.',
      descTa: '48 பல் மருத்துவ சிகிச்சைகள் பற்றிய விரிவான காட்சி வழிகாட்டிகள் மற்றும் சிகிச்சை முறைகளைக் காண்க.',
      ctaEn: 'Browse Procedures',
      ctaTa: 'சிகிச்சைகளை காண்க',
    },
    {
      href: '/symptoms',
      imageSrc: '/images/dashboard/quick-symptoms.svg',
      badgeEn: 'Symptom Explorer',
      badgeTa: 'அறிகுறிகள்',
      titleEn: 'Symptoms & Conditions',
      titleTa: 'அறிகுறிகள் & நிலைகள்',
      descEn: 'Understand everyday oral discomforts, sensitivity, or gum changes and explore related educational guides.',
      descTa: 'பல் வலி, கூச்சம் மற்றும் ஈறு அறிகுறிகளின் காரணங்களைப் புரிந்துகொண்டு தொடர்புடைய வழிகாட்டிகளை அறிக.',
      ctaEn: 'Explore Symptoms',
      ctaTa: 'அறிகுறிகளை காண்க',
    },
  ];

  return (
    <div className="py-8 sm:py-10 space-y-12 relative">
      <Container className="space-y-12">
        {/* 1. HERO SECTION: Image-Driven Liquid Glass Dental Banner + Prominent Procedure Search */}
        <section aria-label={isTamil ? 'முகப்பு அறிமுகம்' : 'Welcome Hero'} className="relative z-20">
          <div className="relative rounded-[32px] border border-white/90 shadow-[0_28px_64px_-14px_rgba(22,75,80,0.28)]">
            {/* Full-Bleed Anatomical Dental Backdrop + Teal Glass Scrim */}
            <div className="absolute inset-0 rounded-[32px] overflow-hidden bg-[#164B50]">
              <Image
                src="/images/dashboard/hero-dental-anatomy.jpg"
                alt={
                  isTamil
                    ? 'முப்பரிமாண பல் உடற்கூறியல் மற்றும் மருத்துவக் கண்ணாடி'
                    : '3D anatomical dental visualization with diagnostic mirror'
                }
                fill
                priority
                className="object-cover object-right"
                sizes="(max-width: 1024px) 100vw, 1280px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#10474B]/95 via-[#164B50]/82 sm:via-[#18686D]/60 to-[#10474B]/45 sm:to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F494D]/45 via-transparent to-white/15 pointer-events-none" />
            </div>

            {/* Foreground Hero Content + Liquid Glass Search Bar */}
            <div className="relative z-10 p-7 sm:p-11 lg:px-14 lg:py-12 max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/18 backdrop-blur-md border border-white/35 text-[#EAF5F8] text-xs font-bold tracking-wide shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#A4E6D5]" />
                <span>{isTamil ? 'நோயாளி கல்வி தளம்' : 'Patient Visual Education Dashboard'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight drop-shadow-xs">
                {isTamil ? 'DentalVis-க்கு வரவேற்கிறோம்' : 'Welcome to DentalVis'}
              </h1>

              <div className="space-y-1.5">
                <p className="text-lg sm:text-xl font-bold text-[#E6F8F6] tracking-tight">
                  {isTamil ? 'ஆராயுங்கள். கற்றுக்கொள்ளுங்கள். புரிந்துகொள்ளுங்கள்.' : 'Explore. Learn. Understand.'}
                </p>
                <p className="text-sm sm:text-base text-[#DCEAEC]/95 leading-relaxed max-w-lg font-normal">
                  {isTamil
                    ? 'பல் சிகிச்சைகள், உடற்கூறியல் மற்றும் வாய் ஆரோக்கியத்திற்கான உங்கள் முழுமையான வழிகாட்டி.'
                    : 'Your comprehensive guide to dental procedures, anatomy and oral health.'}
                </p>
              </div>

              {/* Large Liquid Glass Procedure Search Field */}
              <div ref={searchWrapperRef} className="pt-2 relative max-w-xl">
                <form
                  onSubmit={handleHeroSearchSubmit}
                  role="search"
                  className="flex items-center gap-2 rounded-full liquid-glass-lens bg-white/90 p-1.5 pl-4 border border-white shadow-[0_16px_38px_rgba(14,75,75,0.30)] focus-within:ring-2 focus-within:ring-[#A4E6D5] transition-all"
                >
                  <Search className="w-5 h-5 text-[#247F83] shrink-0" aria-hidden="true" />
                  <label htmlFor="dashboard-hero-search" className="sr-only">
                    {isTamil ? 'பல் சிகிச்சைகளைத் தேடுக' : 'Search dental procedures'}
                  </label>
                  <input
                    id="dashboard-hero-search"
                    type="text"
                    value={heroQuery}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setDropdownOpen(true);
                    }}
                    onFocus={() => {
                      if (heroQuery.trim().length > 0) setDropdownOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setDropdownOpen(false);
                      }
                    }}
                    placeholder={isTamil ? 'சிகிச்சைகளைத் தேடுங்கள்...' : 'Search procedures...'}
                    className="flex-1 min-w-0 bg-transparent text-[#164B50] placeholder-[#587477]/80 text-base sm:text-sm font-medium focus:outline-none py-2"
                  />
                  {heroQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setHeroQuery('');
                        setDropdownOpen(false);
                      }}
                      aria-label={isTamil ? 'தேடலை அழி' : 'Clear search'}
                      className="p-1.5 rounded-full text-[#587477] hover:bg-slate-200/70 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label={isTamil ? 'சிகிச்சைகளைத் தேடு' : 'Submit search'}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#20B2AA] to-[#247F83] hover:brightness-105 text-white flex items-center justify-center shadow-md transition-all active:scale-95 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164B50]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Live Instant Results Dropdown */}
                {dropdownOpen && normalizeSearchQuery(heroQuery).length > 0 && (
                  <div className="absolute left-0 right-0 mt-2.5 rounded-2xl liquid-glass-floating bg-[#EAF5F8]/95 border border-white shadow-[0_28px_56px_rgba(22,75,80,0.26)] overflow-hidden z-40">
                    {searchMatches.length > 0 ? (
                      <>
                        <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#247F83] bg-white/50 border-b border-[#DCEAEC]">
                          {isTamil
                            ? `${searchMatches.length} பொருத்தமான சிகிச்சைகள்`
                            : `${searchMatches.length} matching procedures`}
                        </div>
                        <ul className="max-h-64 overflow-y-auto divide-y divide-[#DCEAEC]/70">
                          {searchMatches.slice(0, 6).map((proc) => (
                            <li key={proc.slug}>
                              <Link
                                href={`/procedures/${proc.slug}`}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/65 transition-colors"
                              >
                                <div className="relative w-12 h-9 rounded-lg overflow-hidden shrink-0 border border-white bg-white shadow-xs">
                                  <Image
                                    src={getProcedureImageSrc(proc.slug)}
                                    alt={isTamil ? formatTamilDisplayText(proc.titleTa) : proc.titleEn}
                                    fill
                                    className="object-cover"
                                    sizes="48px"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-bold text-[#164B50] truncate">
                                    {isTamil ? formatTamilDisplayText(proc.titleTa) : proc.titleEn}
                                  </p>
                                  <p className="text-[11px] text-[#587477] truncate">
                                    {getLocalizedDepartmentName(
                                      proc.primaryDepartmentCode || proc.primaryDepartmentName,
                                      isTamil,
                                      proc.primaryDepartmentName
                                    )}
                                  </p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-[#20B2AA] shrink-0" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/explore?q=${encodeURIComponent(heroQuery.trim())}#directory`}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#164B50] bg-white/70 hover:bg-white border-t border-[#DCEAEC] transition-colors"
                        >
                          <span>
                            {isTamil
                              ? `அனைத்து ${searchMatches.length} முடிவுகளையும் காண்க`
                              : `View all ${searchMatches.length} results in Procedures`}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </>
                    ) : (
                      <div className="p-4 text-center space-y-1.5">
                        <p className="text-sm font-bold text-[#164B50]">
                          {isTamil ? 'சிகிச்சைகள் எதுவும் கிடைக்கவில்லை' : 'No matching procedures found'}
                        </p>
                        <p className="text-xs text-[#587477]">
                          {isTamil
                            ? 'வேர் கால்வாய், கிரவுன், இம்ப்ளான்ட் அல்லது பல் சுத்தம் எனத் தேடிப் பாருங்கள்.'
                            : 'Try searching Root Canal, Implant, Braces, or Wisdom Tooth.'}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. QUICK ACCESS: Procedures & Symptoms (2 Balanced Liquid Glass Portals) */}
        <section aria-label={isTamil ? 'விரைவு அணுகல்' : 'Quick Access'} className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quickAccessItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] rounded-3xl block"
              >
                <LiquidGlassSurface
                  variant="interactive"
                  specular
                  refractiveRim
                  className="rounded-3xl p-6 sm:p-7 h-full"
                >
                  <div className="flex items-center gap-5 h-full">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={item.imageSrc}
                        alt={isTamil ? item.titleTa : item.titleEn}
                        fill
                        className="object-contain"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <Badge variant="mint" className="text-[11px] font-bold liquid-glass-lens">
                        {isTamil ? item.badgeTa : item.badgeEn}
                      </Badge>
                      <h2 className="text-xl font-extrabold text-[#164B50] group-hover:text-[#247F83] transition-colors leading-snug">
                        {isTamil ? item.titleTa : item.titleEn}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#587477] leading-relaxed">
                        {isTamil ? item.descTa : item.descEn}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#247F83] pt-1 group-hover:translate-x-1 transition-transform">
                        <span>{isTamil ? item.ctaTa : item.ctaEn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </LiquidGlassSurface>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. POPULAR SPECIALTIES (Dashboard Preview Only — Filtered within Procedures) */}
        <section aria-labelledby="dashboard-specialties-heading" className="space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-[#DCEAEC] pb-3">
            <div>
              <h2
                id="dashboard-specialties-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#164B50] tracking-tight"
              >
                {isTamil ? 'பிரபலமான பல் மருத்துவப் பிரிவுகள்' : 'Popular Specialties'}
              </h2>
              <p className="text-xs sm:text-sm text-[#587477] mt-0.5">
                {isTamil
                  ? 'சிகிச்சை வழிகாட்டிகளில் துறை வாரியாக விரைவாக வடிகட்ட தேர்ந்தெடுக்கவும்.'
                  : 'Jump directly to procedures filtered by specialty within our complete library.'}
              </p>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#247F83] hover:text-[#164B50] transition-colors shrink-0"
            >
              <span>{isTamil ? 'சிகிச்சைகளில் காண்க' : 'Browse All in Procedures'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {specialtyCards.map(({ dept, shortTitleEn, shortTitleTa }) => (
              <Link
                key={dept.slug}
                href={`/explore?dept=${dept.code}#directory`}
                className="group relative aspect-[5/4] rounded-2xl overflow-hidden border border-white/90 shadow-[0_12px_28px_-8px_rgba(22,75,80,0.16)] hover:shadow-[0_20px_40px_-8px_rgba(32,178,170,0.30)] hover:-translate-y-1 transition-all duration-300 bg-[#EAF5F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
              >
                <Image
                  src={getDepartmentImageSrc(dept.slug)}
                  alt={isTamil ? formatTamilDisplayText(dept.nameTa) : dept.nameEn}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 18vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#164B50]/95 via-[#247F83]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-center">
                  <span className="block text-sm font-bold text-white leading-tight drop-shadow-xs">
                    {isTamil ? shortTitleTa : shortTitleEn}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. FEATURED LEARNING CONTENT (Procedure Cards + Validated Educational Video Badges) */}
        <section aria-labelledby="dashboard-featured-heading" className="space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-[#DCEAEC] pb-3">
            <div>
              <h2
                id="dashboard-featured-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#164B50] tracking-tight"
              >
                {isTamil ? 'சிறப்பு கற்றல் வழிகாட்டிகள்' : 'Featured Procedures & Video Guides'}
              </h2>
              <p className="text-xs sm:text-sm text-[#587477] mt-0.5">
                {isTamil
                  ? 'உடற்கூறியல் வரைபடங்கள் மற்றும் சான்றளிக்கப்பட்ட கல்வி வீடியோக்களுடன் கூடிய வழிகாட்டிகள்.'
                  : 'Curated visual guides featuring anatomical cross-sections and clinical educational videos.'}
              </p>
            </div>
            <Link
              href="/explore#directory"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#247F83] hover:text-[#164B50] transition-colors shrink-0"
            >
              <span>{isTamil ? 'அனைத்தும் காண்க' : 'Explore All'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProcedures.map(({ procedure, imageSrc, subtitleEn, subtitleTa }) => {
              const hasVideo = Boolean(procedure.videoId);
              return (
                <Link
                  key={procedure.slug}
                  href={`/procedures/${procedure.slug}`}
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] rounded-3xl"
                >
                  <LiquidGlassSurface
                    variant="secondary"
                    specular
                    refractiveRim
                    className="rounded-3xl overflow-hidden h-40 group-hover:liquid-glass-interactive transition-all duration-300"
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src={imageSrc}
                        alt={isTamil ? formatTamilDisplayText(procedure.titleTa) : procedure.titleEn}
                        fill
                        className="object-cover object-left group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EAF5F8]/72 to-[#EAF5F8]/95" />

                      <div className="relative z-10 h-full flex items-center justify-end p-5">
                        <div className="w-[58%] sm:w-[56%] flex flex-col items-start justify-center gap-2 text-left">
                          <div>
                            <h3 className="text-base font-extrabold text-[#164B50] group-hover:text-[#247F83] transition-colors leading-snug line-clamp-2">
                              {isTamil ? formatTamilDisplayText(procedure.titleTa) : procedure.titleEn}
                            </h3>
                            <p className="text-xs text-[#587477] mt-0.5 line-clamp-2">
                              {isTamil ? subtitleTa : subtitleEn}
                            </p>
                          </div>

                          {hasVideo && (
                            <div className="flex items-center gap-2">
                              <span
                                aria-label={isTamil ? 'கல்வி வீடியோ உள்ளது' : 'Watch educational video'}
                                className="w-8 h-8 rounded-full bg-[#164B50]/90 group-hover:bg-[#20B2AA] text-white flex items-center justify-center shadow-md transition-colors"
                              >
                                <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                              </span>
                              {procedure.videoDurationText && (
                                <span className="text-[11px] font-mono font-bold text-[#164B50]/85">
                                  {procedure.videoDurationText}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </LiquidGlassSurface>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 5. CONTINUE EXPLORING BANNER */}
        <section aria-label={isTamil ? 'மேலும் ஆராயுங்கள்' : 'Continue Exploring'}>
          <LiquidGlassSurface
            variant="primary"
            specular
            refractiveRim
            className="rounded-3xl p-5 sm:p-7"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="flex items-center gap-4 w-full lg:w-auto">
                <div className="relative w-14 h-14 shrink-0">
                  <Image
                    src="/images/dashboard/continue-compass.svg"
                    alt={isTamil ? 'மேலும் ஆராயும் திசைகாட்டி' : 'Explore compass'}
                    fill
                    className="object-contain"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#164B50]">
                    {isTamil ? 'மேலும் ஆராயுங்கள்' : 'Continue Exploring'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#587477]">
                    {isTamil
                      ? 'எங்கள் முழுமையான சிகிச்சை வழிகாட்டிகள் மற்றும் அறிகுறி விளக்கங்களைப் பாருங்கள்.'
                      : 'Dive deeper into our complete collection of procedures, anatomy models, and symptom guides.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                <Link href="/symptoms" className="w-full sm:w-auto">
                  <Button
                    variant="glass"
                    size="md"
                    className="w-full sm:w-auto rounded-full px-5 py-2.5 text-sm font-bold liquid-glass-lens"
                  >
                    {isTamil ? 'அறிகுறிகளை காண்க' : 'Explore Symptoms'}
                  </Button>
                </Link>
                <Link href="/explore" className="w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto rounded-full px-6 py-2.5 text-sm font-bold gap-2 shadow-[0_8px_22px_rgba(32,178,170,0.32)]"
                  >
                    <span>{isTamil ? 'அனைத்து சிகிச்சைகளையும் காண்க' : 'Explore All Procedures'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </LiquidGlassSurface>
        </section>
      </Container>
    </div>
  );
}
