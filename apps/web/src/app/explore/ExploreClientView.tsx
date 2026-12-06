// apps/web/src/app/explore/ExploreClientView.tsx
// DentalVis — Category-First Procedures Browsing Client View

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Container, Badge, LiquidGlassSurface } from '@dentalvis/ui';
import { DepartmentDto, ExploreCategory } from '@dentalvis/common';
import { Stethoscope, Compass, Layers } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DepartmentCard } from '@/components/DepartmentCard';
import { CategoryCard } from '@/components/CategoryCard';

export interface ExploreClientViewProps {
  departments: DepartmentDto[];
  departmentCounts: Record<string, number>;
  categories: ExploreCategory[];
  categoryCounts: Record<string, number>;
  totalProceduresCount: number;
  initialView?: 'specialties' | 'needs';
}

export default function ExploreClientView({
  departments,
  departmentCounts,
  categories,
  categoryCounts,
  totalProceduresCount,
  initialView = 'specialties',
}: ExploreClientViewProps) {
  const { language } = useLanguage();
  const isTamil = language === 'ta';
  const [activeGrouping, setActiveGrouping] = useState<'specialties' | 'needs'>(initialView);

  return (
    <div className="py-10 space-y-12 relative overflow-hidden">
      {/* Ambient Optical Background Fields */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#A4E6D5]/45 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-20 w-[32rem] h-[32rem] bg-[#20B2AA]/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/4 w-[36rem] h-[36rem] bg-[#DCEFF5]/80 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Page Header: Liquid Glass Introduction Panel with Real Dental Visual */}
        <LiquidGlassSurface
          variant="primary"
          specular
          refractiveRim
          className="p-8 sm:p-10 mb-10 shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                <Layers className="w-3.5 h-3.5 text-[#20B2AA]" />
                <span>
                  {isTamil ? 'பிரிவு வாரியான சிகிச்சை வழிகாட்டிகள்' : 'Category-First Procedure Browser'}
                </span>
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-black text-[#164B50] tracking-tight">
                {isTamil ? 'பல் மருத்துவ சிகிச்சை பிரிவுகள்' : 'Explore Procedure Categories'}
              </h1>
              <p className="text-base sm:text-lg text-[#587477] leading-relaxed max-w-3xl">
                {isTamil
                  ? `${totalProceduresCount} அங்கீகரிக்கப்பட்ட பல் சிகிச்சைகளை எளிதில் கண்டறிய கீழே உள்ள ஒரு மருத்துவப் பிரிவு அல்லது சிகிச்சைத் தேவையைத் தேர்ந்தெடுக்கவும். ஒவ்வொரு பிரிவுக்குள்ளும் தேடல் வசதி உள்ளது.`
                  : `Select a dental specialty or treatment category below to explore and search across all ${totalProceduresCount} canonical procedure guides without overwhelming lists.`}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/90 shadow-md bg-[#EAF5F8]">
                <Image
                  src="/images/departments/restorative-dentistry.jpg"
                  alt={isTamil ? 'பல் சிகிச்சை பிரிவுகள் காட்சி வழிகாட்டி' : 'Restorative dental procedure visual reference'}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </LiquidGlassSurface>

        {/* Category Grouping Selector & Section Header */}
        <div className="space-y-8">
          <LiquidGlassSurface
            variant="secondary"
            specular={false}
            refractiveRim
            className="p-5 sm:px-6 sm:py-5"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#164B50]">
                  {activeGrouping === 'specialties'
                    ? isTamil
                      ? `மருத்துவத் துறைப் பிரிவுகள் (${departments.length})`
                      : `Clinical Specialty Categories (${departments.length})`
                    : isTamil
                    ? `சிகிச்சைத் தேவைப் பிரிவுகள் (${categories.length})`
                    : `Care & Condition Categories (${categories.length})`}
                </h2>
                <p className="text-xs sm:text-sm text-[#587477] mt-1">
                  {activeGrouping === 'specialties'
                    ? isTamil
                      ? 'அனைத்து 48 சிகிச்சைகளும் அவற்றின் அங்கீகரிக்கப்பட்ட பல் மருத்துவத் துறைகளின் கீழ் தொகுக்கப்பட்டுள்ளன.'
                      : 'Choose a clinical specialty card below to view and search its dedicated dental procedures.'
                    : isTamil
                    ? 'உங்கள் பல் தேவை அல்லது அறிகுறிக்கு ஏற்ப சிகிச்சைப் பிரிவைத் தேர்ந்தெடுக்கவும்.'
                    : 'Browse procedures grouped by common dental concerns, pain, gum care, or smile goals.'}
                </p>
              </div>

              {/* Liquid Glass Category Grouping Toggle */}
              <div
                role="tablist"
                aria-label={isTamil ? 'பிரிவு வகை தேர்வு' : 'Category grouping view'}
                className="inline-grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl liquid-glass-lens border border-white/90 self-start md:self-auto shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGrouping === 'specialties'}
                  onClick={() => setActiveGrouping('specialties')}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
                    activeGrouping === 'specialties'
                      ? 'bg-gradient-to-r from-[#20B2AA] to-[#164B50] text-white shadow-sm'
                      : 'text-[#164B50] hover:bg-white/60'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>{isTamil ? `துறைகள் (${departments.length})` : `Specialties (${departments.length})`}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGrouping === 'needs'}
                  onClick={() => setActiveGrouping('needs')}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
                    activeGrouping === 'needs'
                      ? 'bg-gradient-to-r from-[#20B2AA] to-[#164B50] text-white shadow-sm'
                      : 'text-[#164B50] hover:bg-white/60'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>{isTamil ? `தேவைகள் (${categories.length})` : `Care Topics (${categories.length})`}</span>
                </button>
              </div>
            </div>
          </LiquidGlassSurface>

          {/* Category Cards Grid ONLY — Never render all 48 individual procedures here */}
          {activeGrouping === 'specialties' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="specialties">
              {departments.map((dept) => (
                <DepartmentCard
                  key={dept.id}
                  department={dept}
                  procedureCount={departmentCounts[dept.code] || 0}
                  lang={language}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="care-categories">
              {categories.map((cat) => (
                <CategoryCard
                  key={cat.id}
                  category={cat}
                  procedureCount={categoryCounts[cat.slug] || 0}
                  lang={language}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
