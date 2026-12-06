// apps/web/src/components/3d/manifestAdapter.ts
// Normalizes Phase D JSON manifests into typed Procedure3DConfig objects for the viewer.

import type {
  AnatomicalStructure,
  CameraPresetConfig,
  DentalVisProcedureManifest,
  LayerGroupConfig,
  ManifestLayerGroupId,
  Procedure3DConfig,
  SpatialHotspot,
} from './types';

const LAYER_LABELS: Record<string, { en: string; ta: string }> = {
  dental_anatomy: {
    en: 'Teeth & Enamel',
    ta: 'பற்கள் & எனாமல்',
  },
  alveolar_bone: {
    en: 'Alveolar Bone',
    ta: 'தாடை எலும்பு',
  },
  periodontium_soft_tissue: {
    en: 'Gums & Soft Tissue',
    ta: 'ஈறுகள் & மென் திசு',
  },
  pulp_neurovascular_pathology: {
    en: 'Pulp, Nerves & Pathology',
    ta: 'பல் நரம்பு & பாதிப்பு',
  },
  restoration_prosthetics: {
    en: 'Restorations & Crowns',
    ta: 'சிகிச்சை கட்டமைப்புகள்',
  },
  appliances_instruments: {
    en: 'Appliances & Instruments',
    ta: 'கருவிகள் & கிளிப்புகள்',
  },
};

const PRESET_LABELS: Record<string, { en: string; ta: string }> = {
  hero: { en: 'Overview', ta: 'முழுப் பார்வை' },
  detail: { en: 'Close-Up', ta: 'அருகாமை பார்வை' },
  exploded: { en: 'Exploded', ta: 'பிரிக்கப்பட்ட பார்வை' },
};

const LAYER_COLORS: Record<string, string> = {
  dental_anatomy: '#20B2AA',
  alveolar_bone: '#D9A05B',
  periodontium_soft_tissue: '#E57373',
  pulp_neurovascular_pathology: '#EF5350',
  restoration_prosthetics: '#0D9488',
  appliances_instruments: '#0284C7',
};

function formatPresetFallbackLabel(id: string): string {
  return id
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Converts a Phase D procedure manifest JSON into a complete Procedure3DConfig.
 * Preserves clinical approval status accurately without altering unapproved flags.
 */
export function adaptManifestToProcedure3DConfig(
  manifest: DentalVisProcedureManifest
): Procedure3DConfig {
  const heroPreset =
    manifest.cameraPresets.hero ||
    Object.values(manifest.cameraPresets)[0] || {
      position: [4.5, 2.0, 4.5] as [number, number, number],
      target: [0, 0, 0] as [number, number, number],
    };

  const presetOrder = ['hero', 'detail', 'exploded'];
  const presetEntries = Object.entries(manifest.cameraPresets).sort(([a], [b]) => {
    const ia = presetOrder.indexOf(a);
    const ib = presetOrder.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const cameraPresets: CameraPresetConfig[] = presetEntries.map(([id, preset]) => {
    const known = PRESET_LABELS[id];
    const fallback = formatPresetFallbackLabel(id);
    return {
      id,
      labelEn: known?.en || fallback,
      labelTa: known?.ta || fallback,
      position: preset.position,
      target: preset.target,
    };
  });

  const seenLayers = new Set<ManifestLayerGroupId>();
  const layerGroups: LayerGroupConfig[] = [];
  for (const s of manifest.structures) {
    if (!seenLayers.has(s.layerGroup)) {
      seenLayers.add(s.layerGroup);
      const known = LAYER_LABELS[s.layerGroup];
      const fallback = formatPresetFallbackLabel(s.layerGroup);
      layerGroups.push({
        id: s.layerGroup,
        labelEn: known?.en || fallback,
        labelTa: known?.ta || fallback,
        defaultVisible: true,
      });
    }
  }

  const structures: AnatomicalStructure[] = [...manifest.structures]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((s) => ({
      id: s.id,
      order: s.order,
      highlightTarget: s.highlightTarget,
      meshName: s.highlightTarget,
      targetType: s.targetType || 'MESH',
      labelEn: s.labelEn,
      labelTa: s.labelTa,
      descriptionEn: s.descriptionEn,
      descriptionTa: s.descriptionTa,
      layerGroup: s.layerGroup,
      defaultVisible: true,
      colorHint: LAYER_COLORS[s.layerGroup] || '#20B2AA',
      targetCentroid: s.targetCentroid,
      cameraPosition: s.cameraPosition,
      cameraTarget: s.cameraTarget,
    }));

  const hotspots: SpatialHotspot[] = structures
    .filter((s) => Array.isArray(s.targetCentroid) && s.targetCentroid.length === 3)
    .map((s) => ({
      id: `hp-${s.id}`,
      structureId: s.id,
      position: s.targetCentroid as [number, number, number],
      titleEn: s.labelEn,
      titleTa: s.labelTa,
      contentEn: s.descriptionEn,
      contentTa: s.descriptionTa,
    }));

  return {
    procedureSlug: manifest.procedureSlug,
    procedureNumber: manifest.procedureNumber,
    titleEn: manifest.titleEn,
    titleTa: manifest.titleTa,
    modelAssetPath: manifest.assets.webPublicPath,
    previewImagePath: manifest.assets.previewImage || null,
    modelFamily: manifest.category.toUpperCase(),
    modelState: manifest.status.technicalValidationPassed ? 'VALIDATED' : 'IN_DEVELOPMENT',
    isModelReady: Boolean(manifest.assets?.webPublicPath && manifest.status?.technicalValidationPassed),
    clinicalReviewStatus: manifest.status.clinicalApprovalStatus || 'PENDING_CLINICAL_REVIEW',
    clinicallyApproved: Boolean(manifest.status.clinicallyApproved),
    provenance: {
      author: 'DentalVis Clinical Anatomy & 3D Lab',
      license: 'Proprietary / Educational Visual Reference',
      sourceUrl: `https://dentalvis.org/procedures/${manifest.procedureSlug}`,
      clinicalCode: manifest.clinicalCode,
      jawScope: manifest.jawScope,
      phaseCVisualGrade: manifest.status.phaseCVisualGrade,
      clinicallyApproved: Boolean(manifest.status.clinicallyApproved),
    },
    viewerHints: {
      hasBlendTransparency: Boolean(manifest.viewerHints?.hasBlendTransparency),
      blendMaterials: manifest.viewerHints?.blendMaterials || [],
      requiresDeepGroupHighlightTraversal: Boolean(
        manifest.viewerHints?.requiresDeepGroupHighlightTraversal
      ),
      requiresMaterialCloneBeforeHighlight:
        manifest.viewerHints?.requiresMaterialCloneBeforeHighlight !== false,
      recommendedEnvironmentLighting:
        manifest.viewerHints?.recommendedEnvironmentLighting || 'studio_hdri',
    },
    defaultCameraPosition: heroPreset.position,
    defaultCameraTarget: heroPreset.target,
    cameraPresets,
    layerGroups,
    structures,
    hotspots,
    educationalSequences: [],
  };
}
