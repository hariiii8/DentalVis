// apps/web/src/components/3d/procedure3DRegistry.ts
// Centralized registry and on-demand lazy manifest loader for DentalVis interactive 3D models.

import mappingJson from './data/PROCEDURE_MODEL_MAPPING.json';
import { adaptManifestToProcedure3DConfig } from './manifestAdapter';
import type { DentalVisProcedureManifest, Procedure3DConfig } from './types';

export interface ProcedureModelMappingEntry {
  procedureNumber: number;
  slug: string;
  clinicalCode: string;
  category: string;
  modelId: string;
  normalizedGlbFilename: string;
  webModelAssetPath: string;
  packageGlbPath: string;
  packageManifestPath: string;
  packagePreviewPath: string;
  sourceLabGlbPath: string;
  phaseCGrade: string;
  technicalValidationPassed: boolean;
  clinicalReviewStatus: 'PENDING_CLINICAL_REVIEW' | string;
  clinicallyApproved: boolean;
}

const PROCEDURE_MAPPING: Record<string, ProcedureModelMappingEntry> =
  (mappingJson as { procedures: Record<string, ProcedureModelMappingEntry> }).procedures || {};

/**
 * Dynamic manifest importers keep each manifest JSON out of the main bundle
 * and ensure only the requested procedure's manifest & GLB are loaded on demand.
 */
const lazyManifest = (loader: () => Promise<unknown>) =>
  loader as () => Promise<{ default: DentalVisProcedureManifest } | DentalVisProcedureManifest>;

const MANIFEST_IMPORTERS: Record<
  string,
  () => Promise<{ default: DentalVisProcedureManifest } | DentalVisProcedureManifest>
> = {
  'root-canal-treatment': lazyManifest(() => import('./data/manifests/root-canal-treatment.manifest.json')),
  'single-dental-implant': lazyManifest(() => import('./data/manifests/single-dental-implant.manifest.json')),
  'fixed-orthodontic-braces': lazyManifest(() => import('./data/manifests/fixed-orthodontic-braces.manifest.json')),
};

const resolvedConfigCache = new Map<string, Procedure3DConfig>();

export function buildFallback3DConfig(slug: string): Procedure3DConfig {
  const mapped = PROCEDURE_MAPPING[slug];
  return {
    procedureSlug: slug,
    procedureNumber: mapped?.procedureNumber,
    modelAssetPath: null,
    modelFamily: mapped?.category?.toUpperCase() || 'GENERAL_DENTISTRY',
    modelState: 'IN_DEVELOPMENT',
    isModelReady: false,
    clinicalReviewStatus: 'PENDING_CLINICAL_REVIEW',
    clinicallyApproved: false,
    provenance: {
      author: 'DentalVis Clinical Anatomy & 3D Lab',
      license: 'Proprietary / Educational Visual Reference',
      sourceUrl: `https://dentalvis.org/procedures/${slug}`,
      clinicalCode: mapped?.clinicalCode,
      clinicallyApproved: false,
    },
    viewerHints: {
      hasBlendTransparency: false,
      blendMaterials: [],
      requiresDeepGroupHighlightTraversal: false,
      requiresMaterialCloneBeforeHighlight: true,
      recommendedEnvironmentLighting: 'studio_hdri',
    },
    defaultCameraPosition: [0, 1.5, 6.2],
    defaultCameraTarget: [0, 0, 0],
    cameraPresets: [
      { id: 'hero', labelEn: 'Overview', labelTa: 'முழுப் பார்வை', position: [0, 1.5, 6.2], target: [0, 0, 0] },
    ],
    layerGroups: [],
    structures: [],
    hotspots: [],
    educationalSequences: [],
  };
}

/**
 * Returns mapping metadata if a validated GLB model exists for this procedure slug.
 */
export function getProcedureModelMapping(slug: string): ProcedureModelMappingEntry | null {
  return PROCEDURE_MAPPING[slug] || null;
}

/**
 * Checks synchronously whether this procedure has an active manifest importer & GLB asset.
 */
export function hasIntegrated3DModel(slug: string): boolean {
  return Boolean(MANIFEST_IMPORTERS[slug]);
}

/**
 * Lazily loads and adapts the procedure's JSON manifest on demand.
 * Never preloads other procedures' manifests or GLB binaries.
 */
export async function loadProcedure3DConfig(slug: string): Promise<Procedure3DConfig> {
  const cached = resolvedConfigCache.get(slug);
  if (cached) return cached;

  const importer = MANIFEST_IMPORTERS[slug];
  if (!importer) {
    return buildFallback3DConfig(slug);
  }

  const mod = await importer();
  const manifest = ('default' in mod ? mod.default : mod) as DentalVisProcedureManifest;
  const normalized = adaptManifestToProcedure3DConfig(manifest);
  resolvedConfigCache.set(slug, normalized);
  return normalized;
}

/**
 * Synchronous config lookup (returns cached manifest config or safe fallback metadata).
 */
export function getProcedure3DConfig(slug: string): Procedure3DConfig | null {
  if (resolvedConfigCache.has(slug)) {
    return resolvedConfigCache.get(slug) || null;
  }
  if (PROCEDURE_MAPPING[slug] || MANIFEST_IMPORTERS[slug]) {
    return buildFallback3DConfig(slug);
  }
  return buildFallback3DConfig(slug);
}

/**
 * Preserved export compatibility for callers listing mapped 3D configs.
 */
export const CANONICAL_56_3D_CONFIGS: Record<string, Procedure3DConfig> = Object.keys(
  PROCEDURE_MAPPING
).reduce<Record<string, Procedure3DConfig>>((acc, slug) => {
  acc[slug] = buildFallback3DConfig(slug);
  return acc;
}, {});

export function getAllCanonical3DConfigs(): Procedure3DConfig[] {
  return Object.values(CANONICAL_56_3D_CONFIGS);
}
