// apps/web/src/app/explore/page.tsx
// DentalVis — Category-First Procedures Browsing Server Component (RSC)

import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import {
  CANONICAL_DEPARTMENTS,
  CANONICAL_EXPLORE_CATEGORIES,
  getProcedureRepository,
} from '@dentalvis/common';
import ExploreClientView from './ExploreClientView';

export const dynamic = 'force-dynamic';

interface ExplorePageProps {
  searchParams?: Promise<{
    dept?: string;
    view?: string;
  }>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = (await searchParams) ?? {};
  const repository = getProcedureRepository();

  // Preserve deep links from Dashboard specialty preview cards (?dept=CODE)
  if (params.dept) {
    const matchedDept = await repository.getDepartmentBySlugOrCode(params.dept);
    if (matchedDept) {
      redirect(`/explore/${matchedDept.slug}`);
    }
  }

  // 1. Retrieve visible published procedures strictly to compute category counts
  const visibleProcedures = await repository.getVisibleProcedures();

  // 2. Compute procedure counts per clinical department category
  const departmentCounts: Record<string, number> = {};
  for (const dept of CANONICAL_DEPARTMENTS) {
    const deptProcs = await repository.getVisibleProceduresByDepartment(dept.code);
    departmentCounts[dept.code] = deptProcs.length;
  }

  // 3. Compute procedure counts per patient care need category
  const categoryCounts: Record<string, number> = {};
  for (const cat of CANONICAL_EXPLORE_CATEGORIES) {
    categoryCounts[cat.slug] = visibleProcedures.filter((proc) =>
      proc.exploreCategorySlugs.includes(cat.slug)
    ).length;
  }

  // 4. Pass ONLY category metadata and counts (never dump all 48 procedures on initial /explore)
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-[#587477]">Loading procedure categories...</div>}>
      <ExploreClientView
        departments={CANONICAL_DEPARTMENTS}
        departmentCounts={departmentCounts}
        categories={CANONICAL_EXPLORE_CATEGORIES}
        categoryCounts={categoryCounts}
        totalProceduresCount={visibleProcedures.length}
        initialView={params.view === 'needs' ? 'needs' : 'specialties'}
      />
    </Suspense>
  );
}
