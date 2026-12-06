// apps/web/src/components/3d/hooks/useAnatomyViewerState.ts
// Centralized interactive state for the DentalVis 3D viewer.

'use client';

import { useState, useCallback, useEffect } from 'react';
import { Procedure3DConfig } from '../types';

export interface AnatomyViewerState {
  activeCameraPreset: string;
  cameraTransitionNonce: number;
  visibleLayers: Record<string, boolean>;
  selectedStructureId: string | null;
  hoveredStructureId: string | null;
  activeHotspotId: string | null;
  focusSelectedCamera: boolean;
  isAutoRotating: boolean;
  showHotspots: boolean;
  selectCameraPreset: (presetId: string) => void;
  toggleLayer: (layerId: string) => void;
  setLayerVisibility: (layerId: string, visible: boolean) => void;
  selectStructure: (structureId: string | null, focusCamera?: boolean) => void;
  setHoveredStructure: (structureId: string | null) => void;
  selectHotspot: (hotspotId: string | null) => void;
  toggleAutoRotate: () => void;
  toggleHotspots: () => void;
  resetAll: () => void;
}

function buildDefaultVisibility(config: Procedure3DConfig | null): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  if (config?.layerGroups) {
    for (const lg of config.layerGroups) {
      initial[lg.id] = lg.defaultVisible !== false;
    }
  }
  return initial;
}

export function useAnatomyViewerState(config: Procedure3DConfig | null): AnatomyViewerState {
  const defaultPreset = config?.cameraPresets?.[0]?.id || 'hero';

  const [activeCameraPreset, setActiveCameraPreset] = useState<string>(defaultPreset);
  const [cameraTransitionNonce, setCameraTransitionNonce] = useState<number>(0);
  const [visibleLayers, setVisibleLayers] = useState<Record<string, boolean>>(() =>
    buildDefaultVisibility(config)
  );
  const [selectedStructureId, setSelectedStructureId] = useState<string | null>(null);
  const [hoveredStructureId, setHoveredStructureId] = useState<string | null>(null);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [focusSelectedCamera, setFocusSelectedCamera] = useState<boolean>(false);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(false);
  const [showHotspots, setShowHotspots] = useState<boolean>(false);

  useEffect(() => {
    setActiveCameraPreset(config?.cameraPresets?.[0]?.id || 'hero');
    setVisibleLayers(buildDefaultVisibility(config));
    setSelectedStructureId(null);
    setHoveredStructureId(null);
    setActiveHotspotId(null);
    setFocusSelectedCamera(false);
    setCameraTransitionNonce((n) => n + 1);
  }, [config?.procedureSlug, config?.isModelReady, config?.layerGroups?.length]);

  const selectCameraPreset = useCallback((presetId: string) => {
    setActiveCameraPreset(presetId);
    setFocusSelectedCamera(false);
    setCameraTransitionNonce((n) => n + 1);
  }, []);

  const toggleLayer = useCallback((layerId: string) => {
    setVisibleLayers((prev) => ({
      ...prev,
      [layerId]: !(prev[layerId] ?? true),
    }));
  }, []);

  const setLayerVisibility = useCallback((layerId: string, visible: boolean) => {
    setVisibleLayers((prev) => ({
      ...prev,
      [layerId]: visible,
    }));
  }, []);

  const selectStructure = useCallback(
    (structureId: string | null, focusCamera = true) => {
      setSelectedStructureId(structureId);
      setFocusSelectedCamera(Boolean(structureId && focusCamera));
      if (!structureId) {
        setActiveHotspotId(null);
        return;
      }

      if (config) {
        const matchedStruct = config.structures.find((s) => s.id === structureId);
        if (matchedStruct) {
          setVisibleLayers((prev) => ({
            ...prev,
            [matchedStruct.layerGroup]: true,
          }));
        }
        const matchedHotspot = config.hotspots.find((h) => h.structureId === structureId);
        setActiveHotspotId(matchedHotspot ? matchedHotspot.id : null);
      }
      if (focusCamera) {
        setCameraTransitionNonce((n) => n + 1);
      }
    },
    [config]
  );

  const selectHotspot = useCallback(
    (hotspotId: string | null) => {
      setActiveHotspotId(hotspotId);
      if (hotspotId && config) {
        const hp = config.hotspots.find((h) => h.id === hotspotId);
        if (hp) {
          setSelectedStructureId(hp.structureId);
          const matchedStruct = config.structures.find((s) => s.id === hp.structureId);
          if (matchedStruct) {
            setVisibleLayers((prev) => ({
              ...prev,
              [matchedStruct.layerGroup]: true,
            }));
          }
          setFocusSelectedCamera(true);
          setCameraTransitionNonce((n) => n + 1);
        }
      }
    },
    [config]
  );

  const toggleAutoRotate = useCallback(() => {
    setIsAutoRotating((prev) => !prev);
  }, []);

  const toggleHotspots = useCallback(() => {
    setShowHotspots((prev) => !prev);
  }, []);

  const resetAll = useCallback(() => {
    setActiveCameraPreset(config?.cameraPresets?.[0]?.id || 'hero');
    setVisibleLayers(buildDefaultVisibility(config));
    setSelectedStructureId(null);
    setHoveredStructureId(null);
    setActiveHotspotId(null);
    setFocusSelectedCamera(false);
    setIsAutoRotating(false);
    setCameraTransitionNonce((n) => n + 1);
  }, [config]);

  return {
    activeCameraPreset,
    cameraTransitionNonce,
    visibleLayers,
    selectedStructureId,
    hoveredStructureId,
    activeHotspotId,
    focusSelectedCamera,
    isAutoRotating,
    showHotspots,
    selectCameraPreset,
    toggleLayer,
    setLayerVisibility,
    selectStructure,
    setHoveredStructure: setHoveredStructureId,
    selectHotspot,
    toggleAutoRotate,
    toggleHotspots,
    resetAll,
  };
}
