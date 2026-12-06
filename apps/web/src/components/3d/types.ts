// apps/web/src/components/3d/types.ts
// DentalVis — Canonical 3D Anatomy & Phase D Manifest Type Contracts

export type ModelLifecycleState =
  | 'VALIDATED'
  | 'IN_DEVELOPMENT'
  | 'UNAVAILABLE';

export type ClinicalReviewStatus =
  | 'PENDING_CLINICAL_REVIEW'
  | 'AWAITING_CLINICAL_REVIEW'
  | 'EDUCATIONAL_DRAFT'
  | 'CLINICALLY_REVIEWED';

export type ManifestLayerGroupId =
  | 'dental_anatomy'
  | 'alveolar_bone'
  | 'periodontium_soft_tissue'
  | 'pulp_neurovascular_pathology'
  | 'restoration_prosthetics'
  | 'appliances_instruments'
  | string;

export interface CameraPresetConfig {
  id: string;
  labelEn: string;
  labelTa: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface LayerGroupConfig {
  id: ManifestLayerGroupId;
  labelEn: string;
  labelTa: string;
  defaultVisible: boolean;
}

export interface AnatomicalStructure {
  id: string;
  order?: number;
  /** Exact Three.js node name (MESH or GROUP) inside the GLB scene */
  highlightTarget: string;
  /** Preserved alias for backwards compatibility */
  meshName: string;
  targetType: 'MESH' | 'GROUP';
  labelEn: string;
  labelTa: string;
  descriptionEn: string;
  descriptionTa: string;
  layerGroup: ManifestLayerGroupId;
  defaultVisible: boolean;
  colorHint?: string;
  targetCentroid?: [number, number, number];
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
}

export interface SpatialHotspot {
  id: string;
  structureId: string;
  position: [number, number, number];
  titleEn: string;
  titleTa: string;
  contentEn: string;
  contentTa: string;
}

export interface EducationalStepSequence {
  stepNumber: number;
  titleEn: string;
  titleTa: string;
  explanationEn: string;
  explanationTa: string;
  cameraPreset: string;
}

export interface ViewerHints {
  hasBlendTransparency: boolean;
  blendMaterials: string[];
  requiresDeepGroupHighlightTraversal: boolean;
  requiresMaterialCloneBeforeHighlight: boolean;
  recommendedEnvironmentLighting: string;
}

export interface ModelProvenance {
  author: string;
  license: string;
  sourceUrl?: string;
  clinicalCode?: string;
  jawScope?: string;
  phaseCVisualGrade?: string;
  clinicallyApproved?: boolean;
}

export interface Procedure3DConfig {
  procedureSlug: string;
  procedureNumber?: number;
  titleEn?: string;
  titleTa?: string;
  modelAssetPath: string | null;
  previewImagePath?: string | null;
  modelFamily: string;
  modelState: ModelLifecycleState;
  isModelReady: boolean;
  clinicalReviewStatus: ClinicalReviewStatus;
  clinicallyApproved: boolean;
  provenance: ModelProvenance;
  viewerHints: ViewerHints;
  defaultCameraPosition: [number, number, number];
  defaultCameraTarget: [number, number, number];
  cameraPresets: CameraPresetConfig[];
  layerGroups: LayerGroupConfig[];
  structures: AnatomicalStructure[];
  hotspots: SpatialHotspot[];
  educationalSequences: EducationalStepSequence[];
}

export interface DentalVisManifestCameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export interface DentalVisManifestStructure {
  id: string;
  order: number;
  highlightTarget: string;
  targetType: 'MESH' | 'GROUP';
  meshOrGroupName?: string;
  layerGroup: ManifestLayerGroupId;
  procedure: string;
  labelEn: string;
  labelTa: string;
  descriptionEn: string;
  descriptionTa: string;
  targetCentroid: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface DentalVisProcedureManifest {
  schemaVersion: string;
  procedureNumber: number;
  procedureSlug: string;
  clinicalCode: string;
  category: string;
  department: string;
  titleEn: string;
  titleTa: string;
  jawScope: string;
  coordinateSystem?: {
    unit?: string;
    unitsPerMm?: number;
    upAxis?: string;
  };
  assets: {
    glbFile: string;
    glbRelativePath: string;
    webPublicPath: string;
    sourceLabGlbPath?: string;
    previewImage?: string;
    extraPreviews?: string[];
  };
  status: {
    phaseCVisualGrade: string;
    technicalValidationPassed: boolean;
    clinicalApprovalStatus: ClinicalReviewStatus;
    clinicallyApproved: boolean;
  };
  cameraPresets: Record<string, DentalVisManifestCameraPreset>;
  viewerHints: ViewerHints;
  structures: DentalVisManifestStructure[];
}

export interface ModelBoundsInfo {
  center: [number, number, number];
  size: [number, number, number];
  minY: number;
  radius: number;
}
