// apps/web/src/app/explore/ExploreClientView.tsx
// Category-First Procedures Browsing Experience

'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Container, Badge, LiquidGlassSurface } from '@dentalvis/ui';
import { DepartmentDto, ProcedureDetail } from '@dentalvis/common';
import { Stethoscope, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DepartmentCard } from '@/components/DepartmentCard';

export interface ExploreClientViewProps {
  departments: DepartmentDto[];
  procedures: ProcedureDetail[];
  departmentCounts: Record<string, number>;
}

export default function ExploreClientView({
  departments,
  procedures,
  departmentCounts,
}: ExploreClientViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const isTamil = language === 'ta';

  // If navigated directly with ?dept=CODE (e.g. from Popular Specialties on Home),
  // redirect cleanly to that dedicated category route.
  useEffect(() => {
    const deptCode = searchParams?.get('dept');
    if (deptCode) {
      const targetDept = departments.find(
        (d) => d.code.toUpperCase() === deptCode.toUpperCase() || d.slug === deptCode
      );
      if (targetDept) {
        router.replace(`/explore/${targetDept.slug}`);
      }
    }
  }, [searchParams, departments, router]);

  return (
    <div className="py-10 space-y-14 relative overflow-hidden">
      {/* Soft Ambient Background Fields for Liquid Glass Depth */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#A4E6D5]/45 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-20 w-[32rem] h-[32rem] bg-[#20B2AA]/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/4 w-[36rem] h-[36rem] bg-[#DCEFF5]/80 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Page Header: Category-First Procedures Hero */}
        <LiquidGlassSurface
          variant="primary"
          specular
          refractiveRim
          className="p-8 sm:p-10 mb-12 shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                <Stethoscope className="w-3.5 h-3.5 text-[#20B2AA]" />
                <span>{isTamil ? 'சிகிச்சை பிரிவுகள்' : 'Procedure Categories'}</span>
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-black text-[#164B50] tracking-tight">
                {isTamil ? 'பல் மருத்துவ சிகிச்சைப் பிரிவுகள்' : 'Explore Procedure Categories'}
              </h1>
              <p className="text-base sm:text-lg text-[#587477] leading-relaxed max-w-3xl">
                {isTamil
                  ? 'கீழே உள்ள பல் மருத்துவ சிறப்புப் பிரிவுகளில் ஒன்றைத் தேர்ந்தெடுத்து, அப்பிரிவில் உள்ள சிகிச்சைகள், தேடல் வசதி மற்றும் காட்சி வழிகாட்டிகளைப் பாருங்கள்.'
                  : 'Select a dental category below to view procedures in that specialty, search within the category, and explore step-by-step clinical guides.'}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/90 shadow-md bg-[#EAF5F8]">
                <Image
                  src="/images/departments/restorative-dentistry.jpg"
                  alt={isTamil ? 'பல் சிகிச்சை பிரிவுகள்' : 'Restorative dental anatomy reference'}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </LiquidGlassSurface>

        {/* Categories Grid Only — No Individual Procedures Shown Before Category Selection */}
        <div className="space-y-6 scroll-mt-24" id="categories">
          <LiquidGlassSurface
            variant="secondary"
            specular={false}
            refractiveRim
            className="px-6 py-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#20B2AA] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {isTamil
                      ? `${procedures.length} சிகிச்சை வழிகாட்டிகள் • ${departments.length} பிரிவுகள்`
                      : `${procedures.length} Clinical Guides Across ${departments.length} Categories`}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#164B50]">
                  {isTamil ? 'சிகிச்சை பிரிவைத் தேர்ந்தெடுக்கவும்' : 'Choose a Procedure Category'}
                </h2>
                <p className="text-xs text-[#587477] mt-1">
                  {isTamil
                    ? 'ஒவ்வொரு பிரிவிலும் தொடர்புடைய சிகிச்சைகள் மற்றும் தேடல் வசதி தனித்தனியாக உள்ளன.'
                    : 'Open any category card to browse its procedures and search within that category.'}
                </p>
              </div>
              <Badge variant="mint" className="text-xs font-bold liquid-glass-lens relative z-10 self-start sm:self-auto">
                {departments.length} {isTamil ? 'பிரிவுகள்' : 'Categories'}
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
