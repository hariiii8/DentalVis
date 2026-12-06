// apps/web/src/components/3d/procedure3DRegistry.ts
// Centralized registry and on-demand lazy manifest loader for all 48 DentalVis interactive 3D models.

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

const lazyManifest = (loader: () => Promise<unknown>) =>
  loader as () => Promise<{ default: DentalVisProcedureManifest } | DentalVisProcedureManifest>;

/**
 * Dynamic manifest importers keep each of the 48 manifests out of the main bundle
 * and ensure only the requested procedure's manifest & GLB are loaded on demand.
 */
const MANIFEST_IMPORTERS: Record<
  string,
  () => Promise<{ default: DentalVisProcedureManifest } | DentalVisProcedureManifest>
> = {
  'root-canal-treatment': lazyManifest(() => import('./data/manifests/root-canal-treatment.manifest.json')),
  'dental-crowns': lazyManifest(() => import('./data/manifests/dental-crowns.manifest.json')),
  'deep-cleaning-scaling': lazyManifest(() => import('./data/manifests/deep-cleaning-scaling.manifest.json')),
  'single-dental-implant': lazyManifest(() => import('./data/manifests/single-dental-implant.manifest.json')),
  'composite-dental-fillings': lazyManifest(() => import('./data/manifests/composite-dental-fillings.manifest.json')),
  'routine-dental-cleaning-polishing': lazyManifest(() => import('./data/manifests/routine-dental-cleaning-polishing.manifest.json')),
  'routine-tooth-extraction': lazyManifest(() => import('./data/manifests/routine-tooth-extraction.manifest.json')),
  'wisdom-tooth-extraction': lazyManifest(() => import('./data/manifests/wisdom-tooth-extraction.manifest.json')),
  'fixed-orthodontic-braces': lazyManifest(() => import('./data/manifests/fixed-orthodontic-braces.manifest.json')),
  'professional-teeth-whitening': lazyManifest(() => import('./data/manifests/professional-teeth-whitening.manifest.json')),
  'dental-sealants': lazyManifest(() => import('./data/manifests/dental-sealants.manifest.json')),
  'topical-fluoride-treatment': lazyManifest(() => import('./data/manifests/topical-fluoride-treatment.manifest.json')),
  'custom-night-guard-bruxism': lazyManifest(() => import('./data/manifests/custom-night-guard-bruxism.manifest.json')),
  'sports-mouthguard-trauma-prevention': lazyManifest(() => import('./data/manifests/sports-mouthguard-trauma-prevention.manifest.json')),
  'inlays-and-onlays': lazyManifest(() => import('./data/manifests/inlays-and-onlays.manifest.json')),
  'direct-composite-bonding': lazyManifest(() => import('./data/manifests/direct-composite-bonding.manifest.json')),
  'pulp-capping': lazyManifest(() => import('./data/manifests/pulp-capping.manifest.json')),
  'endodontic-retreatment': lazyManifest(() => import('./data/manifests/endodontic-retreatment.manifest.json')),
  'apicoectomy': lazyManifest(() => import('./data/manifests/apicoectomy.manifest.json')),
  'internal-tooth-bleaching': lazyManifest(() => import('./data/manifests/internal-tooth-bleaching.manifest.json')),
  'gingival-flap-surgery': lazyManifest(() => import('./data/manifests/gingival-flap-surgery.manifest.json')),
  'gum-grafting': lazyManifest(() => import('./data/manifests/gum-grafting.manifest.json')),
  'crown-lengthening': lazyManifest(() => import('./data/manifests/crown-lengthening.manifest.json')),
  'frenectomy': lazyManifest(() => import('./data/manifests/frenectomy.manifest.json')),
  'socket-preservation-bone-graft': lazyManifest(() => import('./data/manifests/socket-preservation-bone-graft.manifest.json')),
  'alveolar-ridge-augmentation': lazyManifest(() => import('./data/manifests/alveolar-ridge-augmentation.manifest.json')),
  'sinus-lift': lazyManifest(() => import('./data/manifests/sinus-lift.manifest.json')),
  'dental-abscess-management': lazyManifest(() => import('./data/manifests/dental-abscess-management.manifest.json')),
  'implant-supported-bridge': lazyManifest(() => import('./data/manifests/implant-supported-bridge.manifest.json')),
  'full-arch-implant-restoration': lazyManifest(() => import('./data/manifests/full-arch-implant-restoration.manifest.json')),
  'complete-removable-dentures': lazyManifest(() => import('./data/manifests/complete-removable-dentures.manifest.json')),
  'removable-partial-dentures': lazyManifest(() => import('./data/manifests/removable-partial-dentures.manifest.json')),
  'full-mouth-rehabilitation': lazyManifest(() => import('./data/manifests/full-mouth-rehabilitation.manifest.json')),
  'clear-aligners': lazyManifest(() => import('./data/manifests/clear-aligners.manifest.json')),
  'palatal-expander': lazyManifest(() => import('./data/manifests/palatal-expander.manifest.json')),
  'orthodontic-retainers': lazyManifest(() => import('./data/manifests/orthodontic-retainers.manifest.json')),
  'pediatric-pulpotomy': lazyManifest(() => import('./data/manifests/pediatric-pulpotomy.manifest.json')),
  'pediatric-stainless-steel-crowns': lazyManifest(() => import('./data/manifests/pediatric-stainless-steel-crowns.manifest.json')),
  'pediatric-space-maintainers': lazyManifest(() => import('./data/manifests/pediatric-space-maintainers.manifest.json')),
  'porcelain-veneers': lazyManifest(() => import('./data/manifests/porcelain-veneers.manifest.json')),
  'gingival-recontouring': lazyManifest(() => import('./data/manifests/gingival-recontouring.manifest.json')),
  'knocked-out-tooth-avulsion': lazyManifest(() => import('./data/manifests/knocked-out-tooth-avulsion.manifest.json')),
  'emergency-broken-tooth-repair': lazyManifest(() => import('./data/manifests/emergency-broken-tooth-repair.manifest.json')),
  'recement-dislodged-crown-bridge': lazyManifest(() => import('./data/manifests/recement-dislodged-crown-bridge.manifest.json')),
  'nitrous-oxide-inhalation-sedation': lazyManifest(() => import('./data/manifests/nitrous-oxide-inhalation-sedation.manifest.json')),
  'oral-sedation': lazyManifest(() => import('./data/manifests/oral-sedation.manifest.json')),
  'intravenous-dental-sedation': lazyManifest(() => import('./data/manifests/intravenous-dental-sedation.manifest.json')),
  'recurrent-aphthous-ulcer-care': lazyManifest(() => import('./data/manifests/recurrent-aphthous-ulcer-care.manifest.json')),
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
