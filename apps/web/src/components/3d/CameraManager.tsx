// apps/web/src/components/3d/CameraManager.tsx
// Full orbit + zoom + pan + smooth preset/structure focus with instant user-drag yield.

'use client';

import React, { useRef, useEffect, useMemo, type ComponentRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { AnatomicalStructure, CameraPresetConfig, ModelBoundsInfo } from './types';

interface CameraManagerProps {
  activePreset: CameraPresetConfig;
  selectedStructure: AnatomicalStructure | null;
  focusSelectedCamera: boolean;
  transitionNonce: number;
  isAutoRotating: boolean;
  bounds?: ModelBoundsInfo | null;
}

export function CameraManager({
  activePreset,
  selectedStructure,
  focusSelectedCamera,
  transitionNonce,
  isAutoRotating,
  bounds,
}: CameraManagerProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  const desiredPosition = useRef(new THREE.Vector3(...activePreset.position));
  const desiredTarget = useRef(new THREE.Vector3(...activePreset.target));
  const isTransitioning = useRef(false);
  const hasInitialized = useRef(false);

  // Compute safe zoom bounds relative to preset camera distance and model size
  const { minDistance, maxDistance } = useMemo(() => {
    const presetVec = new THREE.Vector3(...activePreset.position);
    const targetVec = new THREE.Vector3(...activePreset.target);
    const heroDistance = presetVec.distanceTo(targetVec);
    const modelRadius = bounds?.radius || heroDistance * 0.45;
    return {
      minDistance: Math.max(0.75, Math.min(heroDistance * 0.25, modelRadius * 0.5)),
      maxDistance: Math.max(16, heroDistance * 3.2, modelRadius * 6),
    };
  }, [activePreset.position, activePreset.target, bounds?.radius]);

  // Snap immediately on first mount, smooth lerp on subsequent transitions
  useEffect(() => {
    const useStructFocus =
      focusSelectedCamera &&
      selectedStructure?.cameraPosition &&
      selectedStructure?.cameraTarget;

    const nextPos = useStructFocus
      ? (selectedStructure.cameraPosition as [number, number, number])
      : activePreset.position;
    const nextTgt = useStructFocus
      ? (selectedStructure.cameraTarget as [number, number, number])
      : activePreset.target;

    desiredPosition.current.set(...nextPos);
    desiredTarget.current.set(...nextTgt);

    if (!hasInitialized.current) {
      camera.position.set(...nextPos);
      if (controlsRef.current) {
        controlsRef.current.target.set(...nextTgt);
        controlsRef.current.update();
      }
      hasInitialized.current = true;
      isTransitioning.current = false;
      return;
    }

    isTransitioning.current = true;
  }, [
    activePreset,
    selectedStructure,
    focusSelectedCamera,
    transitionNonce,
    camera,
  ]);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;

    if (isTransitioning.current) {
      const alpha = 1 - Math.exp(-7 * Math.min(delta, 0.05));
      camera.position.lerp(desiredPosition.current, alpha);
      controlsRef.current.target.lerp(desiredTarget.current, alpha);
      controlsRef.current.update();

      if (
        camera.position.distanceTo(desiredPosition.current) < 0.025 &&
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.025
      ) {
        camera.position.copy(desiredPosition.current);
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
        isTransitioning.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.75}
      panSpeed={0.75}
      zoomSpeed={0.9}
      enableZoom
      enablePan
      enableRotate
      minDistance={minDistance}
      maxDistance={maxDistance}
      maxPolarAngle={Math.PI * 0.92}
      minPolarAngle={Math.PI * 0.06}
      autoRotate={isAutoRotating}
      autoRotateSpeed={1.2}
      onStart={() => {
        // Yield immediately when the user drags, pinches, or scrolls
        isTransitioning.current = false;
      }}
    />
  );
}
