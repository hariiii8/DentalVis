// apps/web/src/app/explore/ExploreClientView.tsx
// DentalVis 2.0 — Explore Page Interactive Client View with Bilingual Search & Discovery
// Architecture Baseline v1.9.1 — Milestone M6.5: Search & Discovery Completion

'use client';

import React, { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Container, Badge, LiquidGlassSurface, Button } from '@dentalvis/ui';
import { DepartmentDto, ProcedureDetail } from '@dentalvis/common';
import {
  Sparkles,
  Stethoscope,
  Search,
  Info,
  X,
  ArrowUpDown,
  FilterX,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DepartmentCard } from '@/components/DepartmentCard';
import { ProcedureCard } from '@/components/ProcedureCard';
import { matchesProcedureQuery } from '@/lib/procedureSearch';

export interface ExploreClientViewProps {
  departments: DepartmentDto[];
  procedures: ProcedureDetail[];
  departmentCounts: Record<string, number>;
}

export type SortOrder = 'canonical' | 'alpha-asc' | 'alpha-desc';

export default function ExploreClientView({
  departments,
  procedures,
  departmentCounts,
}: ExploreClientViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const isTamil = language === 'ta';

  // Read initial state from URL query parameters (or fall back to defaults)
  const initialQuery = searchParams?.get('q') || '';
  const initialDept = searchParams?.get('dept') || 'ALL';
  const initialSort = (searchParams?.get('sort') as SortOrder) || 'canonical';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedDeptCode, setSelectedDeptCode] = useState<string | 'ALL'>(initialDept);
  const [sortOrder, setSortOrder] = useState<SortOrder>(initialSort);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync URL search parameters cleanly when navigating from Dashboard or browser history
  useEffect(() => {
    const qParam = searchParams?.get('q') || '';
    const deptParam = searchParams?.get('dept') || 'ALL';
    const sortParam = (searchParams?.get('sort') as SortOrder) || 'canonical';

    setSearchQuery(qParam);
    setSelectedDeptCode(deptParam);
    setSortOrder(sortParam);
  }, [searchParams]);

  // Auto-scroll to directory when arriving with an explicit query
  useEffect(() => {
    if (initialQuery.trim()) {
      const dirEl = document.getElementById('directory');
      if (dirEl) {
        dirEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialQuery]);

  // Sync state changes with URL query parameters for back/forward navigation and shareable links
  const updateUrl = useCallback(
    (q: string, dept: string, sort: SortOrder) => {
      const params = new URLSearchParams();
      if (q.trim()) params.set('q', q.trim());
      if (dept !== 'ALL') params.set('dept', dept);
      if (sort !== 'canonical') params.set('sort', sort);

      const qs = params.toString();
      const newPath = qs ? `/explore?${qs}#directory` : '/explore';
      router.replace(newPath, { scroll: false });
    },
    [router]
  );

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    updateUrl(val, selectedDeptCode, sortOrder);
  };

  const handleClearSearchOnly = () => {
    setSearchQuery('');
    updateUrl('', selectedDeptCode, sortOrder);
    searchInputRef.current?.focus();
  };

  const handleDeptChange = (code: string | 'ALL') => {
    setSelectedDeptCode(code);
    updateUrl(searchQuery, code, sortOrder);
  };

  const handleSortChange = (newSort: SortOrder) => {
    setSortOrder(newSort);
    updateUrl(searchQuery, selectedDeptCode, newSort);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedDeptCode('ALL');
    setSortOrder('canonical');
    updateUrl('', 'ALL', 'canonical');
  };

  // Filter and sort procedures deterministically using shared bilingual matcher
  const filteredAndSortedProcedures = useMemo(() => {
    // 1. Filter
    const matched = procedures.filter((proc) => {
      // Specialty Filter (independent of search query)
      if (selectedDeptCode !== 'ALL') {
        const matchesPrimary = proc.primaryDepartmentCode === selectedDeptCode;
        const matchesSecondary = proc.secondaryDepartmentCodes?.includes(selectedDeptCode);
        if (!matchesPrimary && !matchesSecondary) {
          return false;
        }
      }

      // Bilingual Query Filter (English, Tamil, keywords/aliases, whitespace-normalized)
      return matchesProcedureQuery(proc, searchQuery);
    });

    // 2. Deterministic Sorting
    if (sortOrder === 'alpha-asc') {
      return [...matched].sort((a, b) => {
        const nameA = isTamil ? a.titleTa : a.titleEn;
        const nameB = isTamil ? b.titleTa : b.titleEn;
        return nameA.localeCompare(nameB, isTamil ? 'ta' : 'en');
      });
    }

    if (sortOrder === 'alpha-desc') {
      return [...matched].sort((a, b) => {
        const nameA = isTamil ? a.titleTa : a.titleEn;
        const nameB = isTamil ? b.titleTa : b.titleEn;
        return nameB.localeCompare(nameA, isTamil ? 'ta' : 'en');
      });
    }

    // Default: 'canonical' ordering as returned by repository
    return matched;
  }, [procedures, searchQuery, selectedDeptCode, sortOrder, isTamil]);

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedDeptCode !== 'ALL' || sortOrder !== 'canonical';

  return (
    <div className="py-10 space-y-16 relative overflow-hidden">
      {/* Soft Ambient Background Fields for Glass Depth in Mint, Powder Blue and Aqua */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#BFE9E2]/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-20 w-[32rem] h-[32rem] bg-[#20B2AA]/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/4 w-[36rem] h-[36rem] bg-[#DCEFF5]/85 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Page Header: Liquid Glass Hero Introduction Panel with Real Dental Imagery */}
        <LiquidGlassSurface
          variant="primary"
          specular
          refractiveRim
          className="p-8 sm:p-10 mb-10 shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                <Stethoscope className="w-3.5 h-3.5 text-[#20B2AA]" />
                <span>{isTamil ? 'பல் மருத்துவ நடைமுறைகள் & துறைகள்' : 'Dental Procedures & Specialties'}</span>
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-black text-[#164B50] tracking-tight">
                {isTamil ? 'பல் மருத்துவ சிகிச்சைகள்' : 'Explore Dental Procedures'}
              </h1>
              <p className="text-base sm:text-lg text-[#587477] leading-relaxed max-w-3xl">
                {isTamil
                  ? '48 அங்கீகரிக்கப்பட்ட பல் மருத்துவ சிகிச்சைகள் மற்றும் 15 சிறப்புத் துறைகளில் உள்ள நவீன முறைகள், வரைபடங்கள் மற்றும் வழிகாட்டிகளைத் தேடிப் பாருங்கள்.'
                  : 'Search across all 48 canonical dental procedures or filter by clinical specialty to discover visual step-by-step guides, anatomical references, and recovery timelines.'}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/90 shadow-md bg-[#EAF5F8]">
                <Image
                  src="/images/departments/restorative-dentistry.jpg"
                  alt={isTamil ? 'பல் சிகிச்சை காட்சி வழிகாட்டி' : 'Restorative dental procedure visual reference'}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </LiquidGlassSurface>

        {/* Complete Available Procedures Directory (Primary Browsing & Search Experience) */}
        <div className="space-y-8 mb-20 scroll-mt-24" id="directory">
          <LiquidGlassSurface
            variant="secondary"
            specular={false}
            refractiveRim
            className="p-6"
          >
            <div className="space-y-5">
              {/* Header, Search Input and Sorting Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#20B2AA] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isTamil ? 'அனைத்து நடைமுறைகள்' : 'All Published Clinical Guides'}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#164B50]">
                    {isTamil ? 'சிகிச்சை வழிகாட்டி அட்டவணை' : 'Complete Treatment Directory'}
                  </h2>
                  <p className="text-xs text-[#587477] mt-1">
                    {isTamil
                      ? 'துறைசார்ந்த சிகிச்சை விவரங்கள், கால அளவு மற்றும் செயல்முறை விளக்கங்கள்.'
                      : 'Search and filter across our full directory of certified visual educational dental guides.'}
                  </p>
                </div>

                {/* Search Field & Sort Dropdown */}
                <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                  {/* Search Bar */}
                  <div role="search" className="relative flex-1 sm:w-80">
                    <label htmlFor="explore-procedure-search" className="sr-only">
                      {isTamil ? 'சிகிச்சைகளைத் தேடுக' : 'Search dental procedures'}
                    </label>
                    <Search className="w-4 h-4 text-[#247F83] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      ref={searchInputRef}
                      id="explore-procedure-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape' && searchQuery) {
                          handleClearSearchOnly();
                        }
                      }}
                      placeholder={
                        isTamil
                          ? 'சிகிச்சை, துறை அல்லது முக்கிய சொல் தேடுக...'
                          : 'Search procedures, specialties, or keywords...'
                      }
                      className="w-full min-h-[42px] pl-10 pr-10 py-2 rounded-xl text-base sm:text-sm liquid-glass-lens bg-white/85 border border-white text-[#164B50] placeholder-[#587477]/70 focus:outline-none focus:ring-2 focus:ring-[#20B2AA] transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={handleClearSearchOnly}
                        aria-label={isTamil ? 'தேடலை அழி' : 'Clear search'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md hover:bg-slate-200/70 flex items-center justify-center text-[#587477] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Sort Order Selector */}
                  <div className="relative shrink-0">
                    <div className="flex items-center gap-1.5 p-1 rounded-xl liquid-glass-lens border border-white text-xs">
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#20B2AA] ml-1.5 shrink-0" />
                      <select
                        value={sortOrder}
                        onChange={(e) => handleSortChange(e.target.value as SortOrder)}
                        className="bg-transparent text-[#164B50] font-bold text-xs pr-2 py-1.5 focus:outline-none cursor-pointer"
                        aria-label={isTamil ? 'வரிசைப்படுத்து' : 'Sort order'}
                      >
                        <option value="canonical">{isTamil ? 'இயல்புநிலை' : 'Canonical Order'}</option>
                        <option value="alpha-asc">{isTamil ? 'அகராதி வரிசை (A-Z)' : 'Name (A to Z)'}</option>
                        <option value="alpha-desc">{isTamil ? 'அகராதி வரிசை (Z-A)' : 'Name (Z to A)'}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 scrollbar-none relative z-10">
                <button
                  type="button"
                  onClick={() => handleDeptChange('ALL')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] cursor-pointer ${
                    selectedDeptCode === 'ALL'
                      ? 'bg-[#164B50] text-white shadow-xs'
                      : 'liquid-glass-lens text-[#164B50] hover:bg-white/80'
                  }`}
                >
                  {isTamil ? 'அனைத்தும்' : 'All Departments'} ({procedures.length})
                </button>
                {departments
                  .filter((d) => (departmentCounts[d.code] || 0) > 0)
                  .map((dept) => (
                    <button
                      key={dept.code}
                      type="button"
                      onClick={() => handleDeptChange(dept.code)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] cursor-pointer ${
                        selectedDeptCode === dept.code
                          ? 'bg-[#20B2AA] text-white shadow-xs font-bold'
                          : 'liquid-glass-lens text-[#164B50] hover:bg-white/80'
                      }`}
                    >
                      {isTamil ? dept.nameTa : dept.nameEn} ({departmentCounts[dept.code] || 0})
                    </button>
                  ))}
              </div>

              {/* Active Filters Summary Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCEAEC] relative z-10 text-xs">
                <div className="flex items-center gap-2 text-[#587477]" aria-live="polite">
                  <span>
                    {isTamil
                      ? `காட்டப்படும் சிகிச்சைகள்: ${filteredAndSortedProcedures.length} / ${procedures.length}`
                      : `Showing ${filteredAndSortedProcedures.length} of ${procedures.length} procedures`}
                  </span>
                  {selectedDeptCode !== 'ALL' && (
                    <Badge variant="mint" className="text-[11px] font-bold">
                      {departments.find((d) => d.code === selectedDeptCode)?.nameEn || selectedDeptCode}
                    </Badge>
                  )}
                  {searchQuery && (
                    <span className="italic text-[#164B50]">
                      &ldquo;{searchQuery}&rdquo;
                    </span>
                  )}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#247F83] hover:text-[#164B50] hover:underline cursor-pointer"
                  >
                    <FilterX className="w-3.5 h-3.5" />
                    <span>{isTamil ? 'அனைத்து வடிகட்டிகளையும் நீக்கு' : 'Reset All Filters'}</span>
                  </button>
                )}
              </div>
            </div>
          </LiquidGlassSurface>

          {/* Procedure Directory Content or Deliberate Empty State */}
          {filteredAndSortedProcedures.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedProcedures.map((proc) => (
                <ProcedureCard key={proc.slug} procedure={proc} lang={language} />
              ))}
            </div>
          ) : (
            <LiquidGlassSurface
              variant="primary"
              specular={false}
              refractiveRim
              className="p-12 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#20B2AA]/15 text-[#20B2AA] flex items-center justify-center mx-auto">
                <Info className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#164B50]">
                {isTamil ? 'பொருத்தமான சிகிச்சைகள் எதுவும் கிடைக்கவில்லை' : 'No Matching Procedures Found'}
              </h3>
              <p className="text-sm text-[#587477] max-w-lg mx-auto">
                {searchQuery
                  ? isTamil
                    ? `"${searchQuery}" என்ற தேடலுக்கு அல்லது தேர்ந்தெடுக்கப்பட்ட துறைக்கு சிகிச்சைகள் எதுவும் பொருந்தவில்லை.`
                    : `No clinical guides matched "${searchQuery}" with the current filters.`
                  : isTamil
                  ? 'தேர்ந்தெடுக்கப்பட்ட துறைக்கு தற்போது வெளியிடப்பட்ட வழிகாட்டிகள் எதுவும் இல்லை.'
                  : 'No published educational guides matched the selected department filter.'}
              </p>
              <div className="pt-2">
                <Button
                  size="sm"
                  variant="mint"
                  onClick={clearAllFilters}
                  className="font-bold text-[#164B50]"
                >
                  {isTamil ? 'அனைத்து சிகிச்சைகளையும் காண்க' : 'View All Procedures'}
                </Button>
              </div>
            </LiquidGlassSurface>
          )}
        </div>

        {/* 15 Clinical Dental Departments (Specialties Within Procedures) */}
        <div className="space-y-6 pt-4 scroll-mt-24" id="specialties">
          <LiquidGlassSurface
            variant="secondary"
            specular={false}
            refractiveRim
            className="px-6 py-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-[#164B50]">
                  {isTamil ? 'மருத்துவ சிகிச்சை துறைகள் (15 சிறப்பு பிரிவுகள்)' : 'Browse by Clinical Specialty (15 Departments)'}
                </h2>
                <p className="text-xs text-[#587477] mt-1">
                  {isTamil
                    ? 'வேர் கால்வாய், ஈறு சிகிச்சை, பல் சீரமைப்பு, இம்ப்ளான்ட் மற்றும் அறுவை சிகிச்சை துறைகள்.'
                    : 'Organized by formal dental specialty: Endodontics, Periodontics, Implantology, Orthodontics, and Surgery.'}
                </p>
              </div>
              <Badge variant="mint" className="text-xs font-bold liquid-glass-lens relative z-10 self-start sm:self-auto">
                {departments.length} {isTamil ? 'துறைகள்' : 'Specialties'}
              </Badge>
            </div>
          </LiquidGlassSurface>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <DepartmentCard
                key={dept.id}
                department={dept}
                procedureCount={departmentCounts[dept.code] || 0}
                lang={language}
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
