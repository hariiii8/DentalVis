// packages/database/test/visualizationCoverage.test.ts
// Milestone M7.5 / Phase G — Visualization & Interactive Learning Coverage Verification Suite
// Architecture Baseline v1.9.1 (FROZEN)

import { describe, it, expect } from 'vitest';
import {
  CANONICAL_DEPARTMENTS,
  CANONICAL_EXPLORE_CATEGORIES,
  CANONICAL_PROCEDURES,
} from '@dentalvis/common';
import {
  hasIntegrated3DModel,
  loadProcedure3DConfig,
} from '../../apps/web/src/components/3d/procedure3DRegistry';
import * as fs from 'fs';
import * as path from 'path';

describe('M7.5 Visualization & Interactive Learning Verification (Phase G)', () => {
  const modelsDir = path.resolve(process.cwd(), '../../apps/web/public/models');
  const resolvedModelsDir = fs.existsSync(modelsDir)
    ? modelsDir
    : path.resolve(process.cwd(), 'apps/web/public/models');

  const publicImagesDir = path.resolve(process.cwd(), '../../apps/web/public/images');
  const resolvedImagesDir = fs.existsSync(publicImagesDir)
    ? publicImagesDir
    : path.resolve(process.cwd(), 'apps/web/public/images');

  it('verifies all 48 normalized physical GLB assets exist with substantial binary size', async () => {
    expect(fs.existsSync(resolvedModelsDir)).toBe(true);
    const glbs = fs.readdirSync(resolvedModelsDir).filter((f) => f.endsWith('.glb'));
    expect(glbs).toHaveLength(48);

    for (const p of CANONICAL_PROCEDURES) {
      const cfg = await loadProcedure3DConfig(p.slug);
      expect(hasIntegrated3DModel(p.slug)).toBe(true);
      const fullPath = path.resolve(resolvedModelsDir, '..', cfg.modelAssetPath!.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing physical GLB model for ${p.slug}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(150000);
    }
  });

  it('verifies all 48 procedures, 15 specialties, and 6 care topics possess dedicated JPEG illustrations', () => {
    const procImagesDir = path.join(resolvedImagesDir, 'procedures');
    const deptImagesDir = path.join(resolvedImagesDir, 'departments');
    const catImagesDir = path.join(resolvedImagesDir, 'categories');

    for (const p of CANONICAL_PROCEDURES) {
      const jpgPath = path.join(procImagesDir, `${p.slug}.jpg`);
      expect(fs.existsSync(jpgPath), `Missing procedure JPEG for ${p.slug}`).toBe(true);
      expect(fs.statSync(jpgPath).size).toBeGreaterThan(15000);
    }

    for (const d of CANONICAL_DEPARTMENTS) {
      const jpgPath = path.join(deptImagesDir, `${d.slug}.jpg`);
      expect(fs.existsSync(jpgPath), `Missing specialty JPEG for ${d.slug}`).toBe(true);
      expect(fs.statSync(jpgPath).size).toBeGreaterThan(15000);
    }

    for (const c of CANONICAL_EXPLORE_CATEGORIES) {
      const jpgPath = path.join(catImagesDir, `${c.slug}.jpg`);
      expect(fs.existsSync(jpgPath), `Missing care topic JPEG for ${c.slug}`).toBe(true);
      expect(fs.statSync(jpgPath).size).toBeGreaterThan(15000);
    }
  });

  it('verifies 3D camera presets and bilingual structure annotations across all 48 manifests', async () => {
    for (const p of CANONICAL_PROCEDURES) {
      const cfg = await loadProcedure3DConfig(p.slug);
      expect(cfg.clinicallyApproved).toBe(false);
      expect(cfg.clinicalReviewStatus).toBe('PENDING_CLINICAL_REVIEW');

      for (const preset of cfg.cameraPresets) {
        expect(preset.id).toBeDefined();
        expect(preset.labelEn.length).toBeGreaterThan(3);
        expect(preset.labelTa.length).toBeGreaterThan(3);
        expect(preset.position).toHaveLength(3);
        expect(preset.target).toHaveLength(3);

        const dist = Math.hypot(
          preset.position[0] - preset.target[0],
          preset.position[1] - preset.target[1],
          preset.position[2] - preset.target[2]
        );
        expect(dist).toBeGreaterThanOrEqual(1.5);
      }

      for (const s of cfg.structures) {
        expect(s.labelEn.trim().length).toBeGreaterThan(0);
        expect(s.labelTa.trim().length).toBeGreaterThan(0);
        expect(s.descriptionEn.trim().length).toBeGreaterThan(0);
        expect(s.descriptionTa.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
