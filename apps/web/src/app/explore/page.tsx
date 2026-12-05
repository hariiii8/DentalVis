// apps/web/src/app/explore/page.tsx
// DentalVis 2.0 — Explore Departments & Treatments Server Component (RSC)
// Architecture Baseline v1.9.1 — Phase B4.4: Explore Route Integration

import React, { Suspense } from 'react';
import { CANONICAL_DEPARTMENTS, getProcedureRepository } from '@dentalvis/common';
import ExploreClientView from './ExploreClientView';

export const dynamic = 'force-dynamic';

export default async function ExplorePage() {
  const repository = getProcedureRepository();

  // 1. Retrieve all visible published procedures through repository contract
  const visibleProcedures = await repository.getVisibleProcedures();

  // 2. Compute published procedure counts per clinical department asynchronously
  const departmentCounts: Record<string, number> = {};
  for (const dept of CANONICAL_DEPARTMENTS) {
    const deptProcs = await repository.getVisibleProceduresByDepartment(dept.code);
    departmentCounts[dept.code] = deptProcs.length;
  }

  // 3. Pass serializable DTOs to interactive client view wrapped in Suspense for searchParams
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-[#587477]">Loading procedures...</div>}>
      <ExploreClientView
        departments={CANONICAL_DEPARTMENTS}
        procedures={visibleProcedures}
        departmentCounts={departmentCounts}
      />
    </Suspense>
  );
}
