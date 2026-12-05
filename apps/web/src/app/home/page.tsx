'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button, LiquidGlassSurface } from '@dentalvis/ui';
import {
  CANONICAL_DEPARTMENTS,
  getVisibleProcedures,
  ProcedureDetail,
  DepartmentDto,
} from '@dentalvis/common';
import { Search, ArrowRight, Play, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getDepartmentImageSrc, getProcedureImageSrc } from '@/lib/mediaAssets';
import { searchProcedures, normalizeSearchQuery } from '@/lib/procedureSearch';

interface FeaturedSpecialtyConfig {
  code: string;
  shortTitleEn: string;
  shortTitleTa: string;
}

const FEATURED_SPECIALTIES: FeaturedSpecialtyConfig[] = [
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

  // Resolve canonical specialty objects in display order
  const specialtyCards = useMemo(() => {
    return FEATURED_SPECIALTIES.map((cfg) => {
      const dept = CANONICAL_DEPARTMENTS.find((d) => d.code === cfg.code);
      if (!dept) return null;
      return { ...cfg, dept };
    }).filter((item): item is FeaturedSpecialtyConfig & { dept: DepartmentDto } => item !== null);
  }, []);

  // Resolve featured procedure objects cleanly from canonical dataset
  const featuredProcedures = useMemo(() => {
    return FEATURED_LEARNING_CONFIG.map((cfg) => {
      const procedure = visibleProcedures.find((p) => p.slug === cfg.slug);
      if (!procedure) return null;
      return { ...cfg, procedure };
    }).filter((item): item is FeaturedProcedureConfig & { procedure: ProcedureDetail } => item !== null);
  }, [visibleProcedures]);

  const quickAccessItems = [
    {
      href: '/explore#directory',
      imageSrc: '/images/dashboard/quick-procedures.svg',
      titleEn: 'Explore Procedures',
      titleTa: 'சிகிச்சைகளை ஆராயுங்கள்',
      descEn: 'Discover detailed information on dental treatments',
      descTa: 'பல் சிகிச்சைகள் பற்றிய விரிவான தகவல்களைக் காண்க',
    },
    {
      href: '/explore#specialties',
      imageSrc: '/images/dashboard/quick-specialties.svg',
      titleEn: 'Dental Specialties',
      titleTa: 'மருத்துவத் துறைகள்',
      descEn: 'Explore all specialties & subspecialties',
      descTa: 'அனைத்து சிறப்பு பல் துறைகளையும் ஆராயுங்கள்',
    },
    {
      href: '/symptoms',
      imageSrc: '/images/dashboard/quick-symptoms.svg',
      titleEn: 'Symptoms & Conditions',
      titleTa: 'அறிகுறிகள் & நிலைகள்',
      descEn: 'Understand symptoms and find possible causes',
      descTa: 'அறிகுறிகளைப் புரிந்துகொண்டு காரணங்களை அறிக',
    },
    {
      href: '/explore/dental-trauma-emergency',
      imageSrc: '/images/dashboard/quick-emergency.svg',
      titleEn: 'Dental Trauma & Emergencies',
      titleTa: 'அவசர பல் சிகிச்சைகள்',
      descEn: 'Get quick guidance for dental emergencies',
      descTa: 'பல் அவசரநிலைகளுக்கான விரைவான வழிகாட்டல்',
    },
  ];

  return (
    <div className="py-5 sm:py-7 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto space-y-8 relative">
      {/* 1. HERO SECTION: Large Image-Driven Liquid Glass Dental Banner + Prominent Search */}
      <section aria-label={isTamil ? 'முகப்பு அறிமுகம்' : 'Welcome Hero'} className="relative z-20">
        <div className="relative rounded-[28px] border border-white/80 shadow-[0_22px_54px_-14px_rgba(20,91,89,0.28)]">
          {/* Background Image & Teal Glass Scrim Layer (clipped to rounded corners) */}
          <div className="absolute inset-0 rounded-[28px] overflow-hidden bg-[#134E52]">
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
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
            {/* Smooth horizontal readability scrim preserving bright wireframe tooth on right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F494D]/95 via-[#18686D]/82 sm:via-[#18686D]/55 to-[#0F494D]/45 sm:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F494D]/45 via-transparent to-white/10 pointer-events-none" />
          </div>

          {/* Foreground Hero Typography + Liquid Glass Search Bar */}
          <div className="relative z-10 p-6 sm:p-10 lg:px-12 lg:py-11 max-w-2xl space-y-4">
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-tight drop-shadow-xs">
              {isTamil ? 'DentalVis-க்கு வரவேற்கிறோம்' : 'Welcome to DentalVis'}
            </h1>

            <div className="space-y-1.5">
              <p className="text-lg sm:text-xl font-bold text-[#E6F8F6] tracking-tight">
                {isTamil ? 'ஆராயுங்கள். கற்றுக்கொள்ளுங்கள். புரிந்துகொள்ளுங்கள்.' : 'Explore. Learn. Understand.'}
              </p>
              <p className="text-sm sm:text-base text-[#D3EFEF]/95 leading-relaxed max-w-lg font-normal">
                {isTamil
                  ? 'பல் சிகிச்சைகள், உடற்கூறியல் மற்றும் வாய் ஆரோக்கியத்திற்கான உங்கள் முழுமையான வழிகாட்டி.'
                  : 'Your comprehensive guide to dental procedures, anatomy and oral health.'}
              </p>
            </div>

            {/* Prominent Dashboard Search Field with Live Suggestions */}
            <div ref={searchWrapperRef} className="pt-2 relative max-w-lg">
              <form
                onSubmit={handleHeroSearchSubmit}
                role="search"
                className="flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md p-1.5 pl-4 border border-white shadow-[0_14px_34px_rgba(14,75,75,0.28)] focus-within:ring-2 focus-within:ring-[#A4E6D5] transition-all"
              >
                <Search className="w-5 h-5 text-[#587477] shrink-0" aria-hidden="true" />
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
                  className="flex-1 min-w-0 bg-transparent text-[#164B50] placeholder-[#587477]/80 text-base sm:text-sm font-medium focus:outline-none py-1.5"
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
                  className="w-10 h-10 rounded-full bg-[#20B2AA] hover:bg-[#199992] text-white flex items-center justify-center shadow-sm transition-all active:scale-95 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164B50]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Live Instant Results Dropdown */}
              {dropdownOpen && normalizeSearchQuery(heroQuery).length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#F5FAF9]/95 backdrop-blur-2xl border border-white shadow-[0_24px_48px_rgba(20,91,89,0.22)] overflow-hidden z-40">
                  {searchMatches.length > 0 ? (
                    <>
                      <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#247F83] bg-[#EAF5F8]/80 border-b border-[#DCEAEC]">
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
                              className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#DDF5F1]/75 transition-colors"
                            >
                              <div className="relative w-11 h-8 rounded-lg overflow-hidden shrink-0 border border-[#DCEAEC] bg-white">
                                <Image
                                  src={getProcedureImageSrc(proc.slug)}
                                  alt={isTamil ? proc.titleTa : proc.titleEn}
                                  fill
                                  className="object-cover"
                                  sizes="44px"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-[#164B50] truncate">
                                  {isTamil ? proc.titleTa : proc.titleEn}
                                </p>
                                <p className="text-[11px] text-[#587477] truncate">
                                  {isTamil ? proc.titleEn : proc.primaryDepartmentName}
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
                        className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#145B59] bg-[#EAF5F8] hover:bg-[#DDF5F1] border-t border-[#DCEAEC] transition-colors"
                      >
                        <span>
                          {isTamil
                            ? `அனைத்து ${searchMatches.length} முடிவுகளையும் காண்க`
                            : `View all ${searchMatches.length} results in Explore Procedures`}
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

      {/* 2. QUICK ACCESS CARDS (4 Cards Row with 3D Studio Visuals) */}
      <section aria-label={isTamil ? 'விரைவு அணுகல்' : 'Quick Access'} className="relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickAccessItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] rounded-2xl block"
            >
              <LiquidGlassSurface
                variant="secondary"
                specular
                refractiveRim
                className="rounded-2xl p-4 h-full bg-white/75 hover:bg-white/90 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(20,91,89,0.08)] hover:shadow-[0_16px_36px_-8px_rgba(32,178,170,0.22)]"
              >
                <div className="flex items-center gap-3.5 h-full">
                  <div className="relative w-14 h-14 shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={item.imageSrc}
                      alt={isTamil ? item.titleTa : item.titleEn}
                      fill
                      className="object-contain"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] font-bold text-[#164B50] group-hover:text-[#247F83] transition-colors leading-snug">
                      {isTamil ? item.titleTa : item.titleEn}
                    </h2>
                    <p className="text-xs text-[#587477] mt-0.5 line-clamp-2 leading-relaxed">
                      {isTamil ? item.descTa : item.descEn}
                    </p>
                  </div>
                </div>
              </LiquidGlassSurface>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. EXPLORE BY SPECIALTY (6 Image-Driven Specialty Cards) */}
      <section aria-labelledby="dashboard-specialties-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4 border-b border-[#DCEAEC] pb-2.5">
          <div>
            <h2
              id="dashboard-specialties-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#164B50] tracking-tight"
            >
              {isTamil ? 'சிறப்புத் துறை வாரியாக ஆராயுங்கள்' : 'Explore by Specialty'}
            </h2>
          </div>
          <Link
            href="/explore#specialties"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#247F83] hover:text-[#164B50] transition-colors shrink-0"
          >
            <span>{isTamil ? 'அனைத்து துறைகளையும் காண்க' : 'View All Specialties'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
          {specialtyCards.map(({ dept, shortTitleEn, shortTitleTa }) => (
            <Link
              key={dept.slug}
              href={`/explore/${dept.slug}`}
              className="group relative aspect-[5/4] rounded-2xl overflow-hidden border border-white/90 shadow-[0_10px_26px_-8px_rgba(20,91,89,0.14)] hover:shadow-[0_18px_36px_-8px_rgba(32,178,170,0.3)] hover:-translate-y-0.5 transition-all duration-300 bg-[#EAF5F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
            >
              <Image
                src={getDepartmentImageSrc(dept.slug)}
                alt={isTamil ? dept.nameTa : dept.nameEn}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 18vw"
              />
              {/* Bottom Teal Overlay Scrim for High-Contrast Label */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#125B60]/95 via-[#18767A]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-center">
                <span className="block text-sm font-bold text-white leading-tight drop-shadow-xs">
                  {isTamil ? shortTitleTa : shortTitleEn}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED LEARNING CONTENT (3 Horizontal Procedure Cards with Real Visuals & Validated Video Play Badges) */}
      <section aria-labelledby="dashboard-featured-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4 border-b border-[#DCEAEC] pb-2.5">
          <h2
            id="dashboard-featured-heading"
            className="text-xl sm:text-2xl font-extrabold text-[#164B50] tracking-tight"
          >
            {isTamil ? 'சிறப்பு கற்றல் வழிகாட்டிகள்' : 'Featured Learning Content'}
          </h2>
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
                className="group relative h-36 sm:h-40 rounded-2xl overflow-hidden border border-white/95 bg-[#EAF5F8] shadow-[0_10px_28px_-8px_rgba(20,91,89,0.12)] hover:shadow-[0_18px_38px_-8px_rgba(32,178,170,0.28)] hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
              >
                <Image
                  src={imageSrc}
                  alt={isTamil ? procedure.titleTa : procedure.titleEn}
                  fill
                  className="object-cover object-left group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Soft Glass Gradient Fade on Right for Crisp Title + Subtitle + Play Button */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E6F4F6]/70 to-[#EAF5F8]/95" />

                <div className="relative z-10 h-full flex items-center justify-end p-5">
                  <div className="w-[58%] sm:w-[56%] flex flex-col items-start justify-center gap-2 text-left">
                    <div>
                      <h3 className="text-base font-extrabold text-[#164B50] group-hover:text-[#247F83] transition-colors leading-snug line-clamp-2">
                        {isTamil ? procedure.titleTa : procedure.titleEn}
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
                          <span className="text-[11px] font-mono font-bold text-[#164B50]/80">
                            {procedure.videoDurationText}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. CONTINUE EXPLORING BANNER */}
      <section aria-label={isTamil ? 'மேலும் ஆராயுங்கள்' : 'Continue Exploring'}>
        <LiquidGlassSurface
          variant="secondary"
          specular
          refractiveRim
          className="rounded-2xl p-4 sm:p-5 bg-white/80 shadow-[0_10px_28px_-8px_rgba(20,91,89,0.1)]"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0">
                <Image
                  src="/images/dashboard/continue-compass.svg"
                  alt={isTamil ? 'மேலும் ஆராயும் திசைகாட்டி' : 'Explore compass'}
                  fill
                  className="object-contain"
                  sizes="56px"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-extrabold text-[#164B50]">
                  {isTamil ? 'மேலும் ஆராயுங்கள்' : 'Continue Exploring'}
                </h2>
                <p className="text-xs sm:text-sm text-[#587477]">
                  {isTamil
                    ? 'எங்கள் முழுமையான சிகிச்சை வழிகாட்டிகள் மற்றும் கல்வி வளங்களை ஆழமாகப் பாருங்கள்.'
                    : 'Dive deeper into our complete collection of procedures and educational resources.'}
                </p>
              </div>
            </div>

            <Link href="/explore#directory" className="w-full sm:w-auto shrink-0">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto rounded-full px-6 py-2.5 text-sm font-bold gap-2 shadow-[0_8px_20px_rgba(32,178,170,0.32)]"
              >
                <span>{isTamil ? 'அனைத்து சிகிச்சைகளையும் காண்க' : 'Explore All Procedures'}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </LiquidGlassSurface>
      </section>
    </div>
  );
}
