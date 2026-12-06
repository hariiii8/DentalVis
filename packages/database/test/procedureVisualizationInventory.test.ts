// packages/database/test/procedureVisualizationInventory.test.ts
// Phase E/G — Procedure Visualization Completion Verification Suite
// Validates all 48 canonical procedures, lazy manifest loading, normalized GLBs, and clinical review status.

import { describe, it, expect } from 'vitest';
import { CANONICAL_PROCEDURES } from '@dentalvis/common';
import {
  getProcedure3DConfig,
  hasIntegrated3DModel,
  loadProcedure3DConfig,
} from '../../apps/web/src/components/3d/procedure3DRegistry';
import * as fs from 'fs';
import * as path from 'path';

describe('M6.4 Procedure Visualization Inventory & Integrity (48-Model Phase G)', () => {
  it('contains exactly 48 canonical dental procedures in common package', () => {
    expect(CANONICAL_PROCEDURES).toBeDefined();
    expect(CANONICAL_PROCEDURES.length).toBe(48);
  });

  it('every canonical procedure has an integrated 3D manifest importer and resolves on demand', async () => {
    for (const proc of CANONICAL_PROCEDURES) {
      expect(hasIntegrated3DModel(proc.slug), `Missing importer for ${proc.slug}`).toBe(true);
      const syncCfg = getProcedure3DConfig(proc.slug);
      expect(syncCfg?.procedureSlug).toBe(proc.slug);

      const config = await loadProcedure3DConfig(proc.slug);
      expect(config.procedureSlug).toBe(proc.slug);
      expect(config.isModelReady).toBe(true);
      expect(config.modelState).toBe('VALIDATED');
      expect(config.cameraPresets.length).toBeGreaterThanOrEqual(2);
      expect(config.layerGroups.length).toBeGreaterThanOrEqual(1);
      expect(config.structures.length).toBeGreaterThanOrEqual(2);
      expect(config.hotspots.length).toBeGreaterThanOrEqual(2);
      expect(config.clinicallyApproved).toBe(false);
      expect(config.clinicalReviewStatus).toBe('PENDING_CLINICAL_REVIEW');
    }
  });

  it('correctly maps all 48 physical GLB models and verifies their existence on disk', async () => {
    const modelsDir = path.resolve(process.cwd(), '../../apps/web/public/models');
    const resolvedDir = fs.existsSync(modelsDir)
      ? modelsDir
      : path.resolve(process.cwd(), 'apps/web/public/models');
    expect(fs.existsSync(resolvedDir)).toBe(true);

    for (const proc of CANONICAL_PROCEDURES) {
      const cfg = await loadProcedure3DConfig(proc.slug);
      expect(cfg.modelAssetPath).toMatch(/^\/models\/procedure-\d{2}-.+\.glb$/);
      const relativeAsset = cfg.modelAssetPath!.replace(/^\//, '');
      const fullPath = path.resolve(resolvedDir, '..', relativeAsset);
      expect(fs.existsSync(fullPath), `Missing GLB asset for ${proc.slug} at ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(100000);
    }
  });

  it('enforces calibrated camera preset coordinates without zero distance', async () => {
    for (const proc of CANONICAL_PROCEDURES) {
      const cfg = await loadProcedure3DConfig(proc.slug);
      expect(cfg.defaultCameraPosition).toBeDefined();
      expect(cfg.defaultCameraPosition.length).toBe(3);
      const dist = Math.hypot(...cfg.defaultCameraPosition);
      expect(dist).toBeGreaterThanOrEqual(2.5);
    }
  });
});
