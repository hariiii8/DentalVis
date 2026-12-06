'use client';

import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container, Badge, Button, LiquidGlassSurface } from '@dentalvis/ui';
import { DepartmentDto, ExploreCategory, ProcedureDetail } from '@dentalvis/common';
import {
  ArrowLeft,
  Stethoscope,
  Compass,
  Info,
  Sparkles,
  Video,
  AlertTriangle,
  Search,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ProcedureCard } from '@/components/ProcedureCard';
import { YouTubeClickToLoadPlayer } from '@/components/YouTubeClickToLoadPlayer';
import { getDepartmentImageSrc, getCategoryImageSrc } from '@/lib/mediaAssets';
import { searchProcedures, normalizeSearchQuery } from '@/lib/procedureSearch';

interface DepartmentViewProps {
  itemType: 'department';
  department: DepartmentDto;
  category?: never;
  relatedProcedures: ProcedureDetail[];
}

interface CategoryViewProps {
  itemType: 'category';
  category: ExploreCategory;
  department?: never;
  relatedProcedures: ProcedureDetail[];
}

type DepartmentOrCategoryClientViewProps = DepartmentViewProps | CategoryViewProps;

export default function DepartmentOrCategoryClientView(props: DepartmentOrCategoryClientViewProps) {
  const { language } = useLanguage();
  const isTamil = language === 'ta';
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  let title = '';
  let secondaryTitle = '';
  let description = '';
  let imageSrc = '';
  let code: string | null = null;

  if (props.itemType === 'department') {
    const { department } = props;
    title = isTamil ? department.nameTa : department.nameEn;
    secondaryTitle = isTamil ? department.nameEn : department.nameTa;
    description = isTamil ? department.descriptionTa : department.descriptionEn;
    imageSrc = getDepartmentImageSrc(department.slug);
    code = department.code;
  } else {
    const { category } = props;
    title = isTamil ? category.titleTa : category.titleEn;
    secondaryTitle = isTamil ? category.titleEn : category.titleTa;
    description = isTamil ? category.descriptionTa : category.descriptionEn;
    imageSrc = getCategoryImageSrc(category.slug);
  }

  const isDepartment = props.itemType === 'department';
  const backHref = isDepartment ? '/explore' : '/explore?view=needs';

  // Category-scoped bilingual search strictly within props.relatedProcedures
  const filteredProcedures = useMemo(() => {
    return searchProcedures(props.relatedProcedures, searchQuery);
  }, [props.relatedProcedures, searchQuery]);

  const hasActiveSearch = normalizeSearchQuery(searchQuery).length > 0;

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="py-10 space-y-12 relative overflow-hidden">
      {/* Background Ambience in Soft Mint & Powder Blue */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#A4E6D5]/45 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[30rem] h-[30rem] bg-[#20B2AA]/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Breadcrumb Navigation Strip */}
        <nav aria-label={isTamil ? 'வழிசெலுத்தல் பாதை' : 'Breadcrumb'} className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#587477] mb-6">
          <Link
            href="/home"
            className="hover:text-[#20B2AA] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#20B2AA] rounded"
          >
            {isTamil ? 'முகப்பு' : 'Home'}
          </Link>
          <span aria-hidden="true" className="text-[#C8E7E3] font-bold">/</span>
          <Link
            href={backHref}
            className="hover:text-[#20B2AA] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#20B2AA] rounded"
          >
            {isTamil ? 'சிகிச்சைகள்' : 'Procedures'}
          </Link>
          <span aria-hidden="true" className="text-[#C8E7E3] font-bold">/</span>
          <span aria-current="page" className="text-[#164B50] font-bold line-clamp-1 max-w-[200px] sm:max-w-none">
            {title}
          </span>
        </nav>

        {/* Back to Categories Action */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl liquid-glass-lens text-sm text-[#164B50] font-bold hover:text-[#247F83] mb-6 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
        >
          <ArrowLeft className="w-4 h-4 text-[#20B2AA]" />
          <span>
            {isTamil ? 'அனைத்து பிரிவுகளுக்கும் திரும்பு' : 'Back to Categories'}
          </span>
        </Link>

        {/* Hero Banner: Deep Liquid Glass Composition */}
        <div className="liquid-glass-primary rounded-3xl p-8 sm:p-10 mb-12 overflow-hidden shadow-md isolate relative">
          <div className="liquid-refractive-rim absolute inset-0 rounded-3xl pointer-events-none" />
          <div className="liquid-specular-sheen absolute inset-0 rounded-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                  {isDepartment ? (
                    <>
                      <Stethoscope className="w-3.5 h-3.5 text-[#20B2AA]" />
                      <span>{isTamil ? 'மருத்துவப் பிரிவு' : 'Specialty Category'}</span>
                    </>
                  ) : (
                    <>
                      <Compass className="w-3.5 h-3.5 text-[#20B2AA]" />
                      <span>{isTamil ? 'சிகிச்சைத் தேவைப் பிரிவு' : 'Care Category'}</span>
                    </>
                  )}
                </Badge>
                {code && (
                  <span className="px-2 py-0.5 rounded-lg liquid-glass-lens text-xs font-black tracking-wider text-[#164B50] uppercase shadow-xs">
                    {code}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-[#164B50] tracking-tight">
                {title}
              </h1>
              <p className="text-sm font-semibold text-[#20B2AA]">
                {secondaryTitle}
              </p>

              <p className="text-base sm:text-lg text-[#587477] leading-relaxed max-w-xl">
                {description}
              </p>

              <div className="liquid-glass-secondary p-3.5 rounded-2xl flex items-center gap-2 text-xs text-[#164B50]">
                <Info className="w-4 h-4 text-[#20B2AA] shrink-0" />
                <span>
                  {isTamil
                    ? 'இப்பிரிவில் உள்ள அனைத்து வழிகாட்டிகளும் மருத்துவ அறிவியலின் அடிப்படையில் எளிமைப்படுத்தப்பட்டவை.'
                    : 'All procedure guides below explain clinical indications, procedural steps, and patient comfort.'}
                </span>
              </div>
            </div>

            {/* Category Visual Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/90 shadow-md bg-gradient-to-br from-[#F5FAF9] to-[#DCEFF5]/60">
                <Image
                  src={imageSrc}
                  alt={isTamil ? `${title} விளக்கப்படம்` : `${title} visual guide`}
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Specialized Emergency Educational Video Banner for Dental Trauma */}
        {((isDepartment && props.department.slug === 'dental-trauma-emergency') ||
          (!isDepartment && props.category.slug === 'dental-trauma-emergency')) && (
          <div className="liquid-glass-primary rounded-3xl p-6 sm:p-8 mb-12 overflow-hidden shadow-md isolate relative">
            <div className="liquid-refractive-rim absolute inset-0 rounded-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                  <Video className="w-3.5 h-3.5 text-[#20B2AA]" />
                  <span>{isTamil ? 'அவசர முதலுதவி வீடியோ' : 'Emergency First Aid Video'}</span>
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-black text-[#164B50] tracking-tight">
                  {isTamil
                    ? 'பல் அதிர்ச்சி முதலுதவி — எலும்பு முறிவுகள் & கழன்ற பற்கள்'
                    : 'Dental Trauma First Aid — Fractures and Knocked-Out Teeth'}
                </h2>
                <p className="text-sm sm:text-base text-[#587477] leading-relaxed">
                  {isTamil
                    ? 'விபத்து அல்லது விளையாட்டின் போது பல் உடைந்துவிட்டால் அல்லது வேரோடு கழன்று விழுந்துவிட்டால் அடுத்த 30 நிமிடங்களுக்குள் செய்ய வேண்டிய முக்கிய முதலுதவி வழிமுறைகளைக் காட்டும் கல்வி வீடியோ.'
                    : 'Critical first-aid protocols for acute dental trauma: handling avulsed teeth by the crown, proper liquid storage mediums (cold milk or saliva), and emergency stabilization steps.'}
                </p>
                <div className="p-3.5 rounded-2xl liquid-glass-secondary flex items-center gap-2 text-xs text-[#164B50]">
                  <AlertTriangle className="w-4 h-4 text-[#20B2AA] shrink-0" />
                  <span>
                    {isTamil
                      ? 'அவசர சிகிச்சையில் நேரம் மிக முக்கியமானது — உடனடியாக பல் மருத்துவரை அணுகவும்.'
                      : 'Time is critical in avulsions: optimal reimplantation window is under 30-60 minutes.'}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <YouTubeClickToLoadPlayer
                  videoId="JvwdVAEKy6w"
                  title={
                    isTamil
                      ? 'பல் அதிர்ச்சி முதலுதவி வழிகாட்டி'
                      : 'Dental Trauma First Aid — Fractures and Knocked-Out Teeth'
                  }
                  thumbnailUrl="/images/departments/dental-trauma-emergency.jpg"
                  durationText="02:03"
                  lang={language}
                />
              </div>
            </div>
          </div>
        )}

        {/* Procedures Section with Category-Scoped Search */}
        <div className="space-y-6">
          <div className="liquid-glass-secondary rounded-2xl p-5 sm:px-6 sm:py-5 isolate relative space-y-4">
            <div className="liquid-refractive-rim absolute inset-0 rounded-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-2xl font-bold text-[#164B50]">
                    {isTamil ? 'இப்பிரிவில் உள்ள சிகிச்சைகள்' : 'Procedures in This Category'}
                  </h2>
                  <Badge variant="mint" className="text-xs font-bold liquid-glass-lens">
                    {props.relatedProcedures.length}{' '}
                    {isTamil
                      ? props.relatedProcedures.length === 1 ? 'சிகிச்சை' : 'சிகிச்சைகள்'
                      : props.relatedProcedures.length === 1 ? 'Procedure' : 'Procedures'}
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-[#587477] mt-1">
                  {isTamil
                    ? 'இப்பிரிவிற்குள் சிகிச்சைகளைத் தேடலாம் அல்லது கீழே உள்ள வழிகாட்டியைத் தேர்ந்தெடுக்கலாம்.'
                    : 'Search within this category or select a procedure guide below to view steps, timelines, and recovery.'}
                </p>
              </div>

              {/* Category-Scoped Search Bar */}
              {props.relatedProcedures.length > 0 && (
                <div role="search" className="relative w-full lg:w-80 shrink-0">
                  <label htmlFor="category-procedure-search" className="sr-only">
                    {isTamil ? 'இப்பிரிவில் உள்ள சிகிச்சைகளைத் தேடுக' : `Search procedures in ${title}`}
                  </label>
                  <Search
                    className="w-4 h-4 text-[#247F83] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="category-procedure-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape' && searchQuery) {
                        handleClearSearch();
                      }
                    }}
                    placeholder={
                      isTamil
                        ? 'இப்பிரிவில் தேடுங்கள்...'
                        : 'Search within this category...'
                    }
                    className="w-full min-h-[42px] pl-10 pr-10 py-2 rounded-xl text-base sm:text-sm liquid-glass-lens bg-white/85 border border-white text-[#164B50] placeholder-[#587477]/70 focus:outline-none focus:ring-2 focus:ring-[#20B2AA] transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      aria-label={isTamil ? 'தேடலை அழி' : 'Clear search'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md hover:bg-slate-200/70 flex items-center justify-center text-[#587477] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {hasActiveSearch && (
              <div
                aria-live="polite"
                className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#DCEAEC] text-xs text-[#587477]"
              >
                <span>
                  {isTamil
                    ? `இப்பிரிவில் காட்டப்படுபவை: ${filteredProcedures.length} / ${props.relatedProcedures.length}`
                    : `Showing ${filteredProcedures.length} of ${props.relatedProcedures.length} procedures in ${title}`}
                </span>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="font-bold text-[#247F83] hover:text-[#164B50] hover:underline cursor-pointer"
                >
                  {isTamil ? 'தேடலை அழி' : 'Clear Search'}
                </button>
              </div>
            )}
          </div>

          {props.relatedProcedures.length === 0 ? (
            <div className="liquid-glass-secondary rounded-3xl p-12 text-center border border-[#C8E7E3]/60">
              <div className="w-12 h-12 rounded-2xl liquid-glass-lens text-[#20B2AA] mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#164B50] mb-1">
                {isTamil ? 'சிகிச்சைகள் தயாரிப்பில் உள்ளன' : 'Curated Guides in Preparation'}
              </h3>
              <p className="text-[#587477] text-sm max-w-md mx-auto">
                {isTamil
                  ? 'இப்பிரிவில் கூடுதல் சிகிச்சைகள் விரைவில் இணைக்கப்படும்.'
                  : 'More educational procedures are coming soon.'}
              </p>
            </div>
          ) : filteredProcedures.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProcedures.map((proc) => (
                <ProcedureCard key={proc.slug} procedure={proc} lang={language} />
              ))}
            </div>
          ) : (
            <LiquidGlassSurface
              variant="primary"
              specular={false}
              refractiveRim
              className="p-10 sm:p-12 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#20B2AA]/15 text-[#20B2AA] flex items-center justify-center mx-auto">
                <Info className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#164B50]">
                {isTamil
                  ? 'இப்பிரிவில் பொருத்தமான சிகிச்சைகள் கிடைக்கவில்லை'
                  : 'No Matching Procedures in This Category'}
              </h3>
              <p className="text-sm text-[#587477] max-w-lg mx-auto">
                {isTamil
                  ? `"${title}" பிரிவில் "${searchQuery}" என்ற தேடலுக்குப் பொருந்தும் சிகிச்சைகள் எதுவும் இல்லை.`
                  : `No procedures in "${title}" matched "${searchQuery}". Try another keyword or view all procedures in this category.`}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Button
                  size="sm"
                  variant="mint"
                  onClick={handleClearSearch}
                  className="font-bold text-[#164B50]"
                >
                  {isTamil ? 'அனைத்தையும் காண்க' : 'Show All in Category'}
                </Button>
                <Link href={backHref}>
                  <Button size="sm" variant="glass" className="font-bold">
                    {isTamil ? 'பிற பிரிவுகளைப் பார்க்க' : 'Browse Other Categories'}
                  </Button>
                </Link>
              </div>
            </LiquidGlassSurface>
          )}
        </div>
      </Container>
    </div>
  );
}
