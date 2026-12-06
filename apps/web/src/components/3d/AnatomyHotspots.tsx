// apps/web/src/components/3d/AnatomyHotspots.tsx
// Pure Three.js 3D->2D spatial hotspot projector without Drei <Html> overlay bugs.

'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { AnatomicalStructure, SpatialHotspot } from './types';

export interface ProjectedHotspotPosition {
  id: string;
  structureId: string;
  xPercent: number;
  yPercent: number;
  isVisible: boolean;
  titleEn: string;
  titleTa: string;
}

interface AnatomyHotspotsProps {
  hotspots: SpatialHotspot[];
  structures: AnatomicalStructure[];
  visibleLayers: Record<string, boolean>;
  showHotspots: boolean;
  onScreenPositions: (positions: ProjectedHotspotPosition[]) => void;
}

export function AnatomyHotspots({
  hotspots,
  structures,
  visibleLayers,
  showHotspots,
  onScreenPositions,
}: AnatomyHotspotsProps) {
  const { camera } = useThree();
  const tempVec = useRef(new THREE.Vector3());
  const lastSerializedRef = useRef<string>('');

  const structureLayerMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of structures) {
      map.set(s.id, s.layerGroup);
    }
    return map;
  }, [structures]);

  useFrame(() => {
    if (!showHotspots || hotspots.length === 0) {
      if (lastSerializedRef.current !== '') {
        lastSerializedRef.current = '';
        onScreenPositions([]);
      }
      return;
    }

    const projected: ProjectedHotspotPosition[] = [];

    for (const hp of hotspots) {
      const layer = structureLayerMap.get(hp.structureId);
      const layerVisible = layer ? (visibleLayers[layer] ?? true) : true;
      if (!layerVisible) {
        projected.push({
          id: hp.id,
          structureId: hp.structureId,
          xPercent: -100,
          yPercent: -100,
          isVisible: false,
          titleEn: hp.titleEn,
          titleTa: hp.titleTa,
        });
        continue;
      }

      tempVec.current.set(hp.position[0], hp.position[1], hp.position[2]);
      tempVec.current.project(camera);

      const inFront = tempVec.current.z >= -1 && tempVec.current.z <= 1;
      const xPercent = (tempVec.current.x * 0.5 + 0.5) * 100;
      const yPercent = (-tempVec.current.y * 0.5 + 0.5) * 100;
      const insideViewport =
        inFront && xPercent >= 4 && xPercent <= 96 && yPercent >= 8 && yPercent <= 92;

      projected.push({
        id: hp.id,
        structureId: hp.structureId,
        xPercent: Math.round(xPercent * 10) / 10,
        yPercent: Math.round(yPercent * 10) / 10,
        isVisible: insideViewport,
        titleEn: hp.titleEn,
        titleTa: hp.titleTa,
      });
    }

    const key = projected
      .map((p) => `${p.id}:${p.isVisible ? 1 : 0}:${p.xPercent}:${p.yPercent}`)
      .join('|');

    if (key !== lastSerializedRef.current) {
      lastSerializedRef.current = key;
      onScreenPositions(projected);
    }
  });

  return null;
}
