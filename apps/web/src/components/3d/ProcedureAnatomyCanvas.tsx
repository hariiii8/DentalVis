// apps/web/src/components/3d/ProcedureAnatomyCanvas.tsx
// Isolated client-side R3F Canvas with WebGL ErrorBoundary, Suspense lifecycle hooks, and dynamic bounds.

'use client';

import React, { Component, Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { SceneEnvironment } from './SceneEnvironment';
import { CameraManager } from './CameraManager';
import { ModelHost } from './ModelHost';
import { AnatomyHotspots, type ProjectedHotspotPosition } from './AnatomyHotspots';
import type { AnatomyViewerState } from './hooks/useAnatomyViewerState';
import type { ModelBoundsInfo, Procedure3DConfig } from './types';

interface ProcedureAnatomyCanvasProps {
  config: Procedure3DConfig;
  viewerState: AnatomyViewerState;
  onScreenPositions: (positions: ProjectedHotspotPosition[]) => void;
  onModelLoaded: () => void;
  onModelError: (message: string) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; onError: (msg: string) => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Failed to load 3D model.' };
  }

  componentDidCatch(error: Error) {
    this.props.onError(error?.message || 'Failed to initialize 3D scene.');
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function ProcedureAnatomyCanvas({
  config,
  viewerState,
  onScreenPositions,
  onModelLoaded,
  onModelError,
}: ProcedureAnatomyCanvasProps) {
  const [bounds, setBounds] = useState<ModelBoundsInfo | null>(null);

  const activePreset =
    config.cameraPresets.find((p) => p.id === viewerState.activeCameraPreset) ||
    config.cameraPresets[0] || {
      id: 'hero',
      labelEn: 'Overview',
      labelTa: 'முழுப் பார்வை',
      position: config.defaultCameraPosition,
      target: config.defaultCameraTarget,
    };

  const selectedStructure =
    config.structures.find((s) => s.id === viewerState.selectedStructureId) || null;

  useEffect(() => {
    setBounds(null);
  }, [config.procedureSlug, config.modelAssetPath]);

  const handleBoundsReady = useCallback(
    (nextBounds: ModelBoundsInfo) => {
      setBounds(nextBounds);
      onModelLoaded();
    },
    [onModelLoaded]
  );

  const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <CanvasErrorBoundary onError={onModelError} key={config.procedureSlug}>
      <Canvas
        shadows={!isCompactViewport}
        dpr={isCompactViewport ? [1, 1.5] : [1, 2]}
        camera={{
          position: config.defaultCameraPosition,
          fov: 40,
          near: 0.05,
          far: 200,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onPointerMissed={() => viewerState.selectStructure(null, false)}
        className="w-full h-full touch-none select-none cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={['#eef7f9']} />

        <SceneEnvironment bounds={bounds} enableDynamicShadows={!isCompactViewport} />

        <CameraManager
          activePreset={activePreset}
          selectedStructure={selectedStructure}
          focusSelectedCamera={viewerState.focusSelectedCamera}
          transitionNonce={viewerState.cameraTransitionNonce}
          isAutoRotating={viewerState.isAutoRotating}
          bounds={bounds}
        />

        {config.modelAssetPath && config.isModelReady ? (
          <Suspense fallback={null}>
            <ModelHost
              key={config.modelAssetPath}
              modelAssetPath={config.modelAssetPath}
              structures={config.structures}
              viewerHints={config.viewerHints}
              selectedStructureId={viewerState.selectedStructureId}
              hoveredStructureId={viewerState.hoveredStructureId}
              visibleLayers={viewerState.visibleLayers}
              onSelectStructure={(id) => viewerState.selectStructure(id, true)}
              onHoverStructure={viewerState.setHoveredStructure}
              onLoaded={handleBoundsReady}
            />
          </Suspense>
        ) : null}

        <AnatomyHotspots
          hotspots={config.hotspots}
          structures={config.structures}
          visibleLayers={viewerState.visibleLayers}
          showHotspots={viewerState.showHotspots}
          onScreenPositions={onScreenPositions}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
