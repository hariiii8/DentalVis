// apps/web/src/components/3d/ModelHost.tsx
// Production GLB loader with material cloning, BLEND depthWrite handling,
// recursive GROUP+MESH highlighting/visibility, click-to-inspect, and GPU disposal.

'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import type { AnatomicalStructure, ModelBoundsInfo, ViewerHints } from './types';

interface ModelHostProps {
  modelAssetPath: string;
  structures: AnatomicalStructure[];
  viewerHints?: ViewerHints;
  selectedStructureId: string | null;
  hoveredStructureId: string | null;
  visibleLayers: Record<string, boolean>;
  onSelectStructure: (structureId: string | null) => void;
  onHoverStructure: (structureId: string | null) => void;
  onLoaded?: (bounds: ModelBoundsInfo) => void;
}

interface OriginalMaterialProps {
  emissive: THREE.Color;
  emissiveIntensity: number;
}

function collectDescendantMeshes(root: THREE.Object3D): THREE.Mesh[] {
  const meshes: THREE.Mesh[] = [];
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      meshes.push(obj as THREE.Mesh);
    }
  });
  return meshes;
}

export function ModelHost({
  modelAssetPath,
  structures,
  viewerHints,
  selectedStructureId,
  hoveredStructureId,
  visibleLayers,
  onSelectStructure,
  onHoverStructure,
  onLoaded,
}: ModelHostProps) {
  const gltf = useGLTF(modelAssetPath);
  const groupRef = useRef<THREE.Group>(null);
  const originalMatPropsRef = useRef<Map<string, OriginalMaterialProps>>(new Map());

  // Clone scene + clone per-mesh materials so highlight mutations never leak across shared materials.
  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const blendSet = new Set(viewerHints?.blendMaterials || []);
    const originalProps = new Map<string, OriginalMaterialProps>();

    clone.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;

      const cloneMat = (mat: THREE.Material): THREE.Material => {
        const clonedMat = mat.clone();
        const stdMat = clonedMat as THREE.MeshStandardMaterial;

        if (
          clonedMat.transparent ||
          (viewerHints?.hasBlendTransparency && blendSet.has(clonedMat.name))
        ) {
          clonedMat.transparent = true;
          clonedMat.depthWrite = false;
          mesh.renderOrder = 2;
        } else {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }

        if (stdMat.emissive) {
          originalProps.set(clonedMat.uuid, {
            emissive: stdMat.emissive.clone(),
            emissiveIntensity: stdMat.emissiveIntensity ?? 0,
          });
        }
        return clonedMat;
      };

      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map(cloneMat);
      } else if (mesh.material) {
        mesh.material = cloneMat(mesh.material);
      }
    });

    originalMatPropsRef.current = originalProps;
    return clone;
  }, [gltf.scene, viewerHints?.hasBlendTransparency, viewerHints?.blendMaterials]);

  // Index structure ID -> resolved meshes, and mesh UUID -> best-matching structure
  // (preferring direct MESH targets over parent GROUP targets when nested).
  const { structureMeshesMap, meshToStructureMap, meshLayerMap } = useMemo(() => {
    const structMeshes = new Map<string, THREE.Mesh[]>();
    const meshToStruct = new Map<string, AnatomicalStructure>();
    const meshLayer = new Map<string, string>();

    // Process GROUP structures first so specific MESH targets overwrite if nested inside a group.
    const sortedForPriority = [...structures].sort((a, b) => {
      if (a.targetType === b.targetType) return 0;
      return a.targetType === 'GROUP' ? -1 : 1;
    });

    for (const s of sortedForPriority) {
      const targetName = s.highlightTarget || s.meshName;
      const node = clonedScene.getObjectByName(targetName);
      if (!node) continue;

      const meshes = collectDescendantMeshes(node);
      structMeshes.set(s.id, meshes);
      for (const m of meshes) {
        meshToStruct.set(m.uuid, s);
        meshLayer.set(m.uuid, s.layerGroup);
      }
    }

    return {
      structureMeshesMap: structMeshes,
      meshToStructureMap: meshToStruct,
      meshLayerMap: meshLayer,
    };
  }, [clonedScene, structures]);

  // Compute scene bounding box and notify parent canvas on mount/model switch
  useEffect(() => {
    const box = new THREE.Box3().setFromObject(clonedScene);
    const centerVec = new THREE.Vector3();
    const sizeVec = new THREE.Vector3();
    box.getCenter(centerVec);
    box.getSize(sizeVec);

    const bounds: ModelBoundsInfo = {
      center: [centerVec.x, centerVec.y, centerVec.z],
      size: [sizeVec.x, sizeVec.y, sizeVec.z],
      minY: Number.isFinite(box.min.y) ? box.min.y : -1.5,
      radius: Math.max(0.5, sizeVec.length() * 0.5),
    };
    onLoaded?.(bounds);
  }, [clonedScene, onLoaded]);

  // Update layer visibility & highlight emissive state cleanly across MESH and GROUP descendants
  useEffect(() => {
    const selectedMeshUuids = new Set<string>();
    const hoveredMeshUuids = new Set<string>();

    if (selectedStructureId) {
      const meshes = structureMeshesMap.get(selectedStructureId) || [];
      for (const m of meshes) selectedMeshUuids.add(m.uuid);
    }
    if (hoveredStructureId) {
      const meshes = structureMeshesMap.get(hoveredStructureId) || [];
      for (const m of meshes) hoveredMeshUuids.add(m.uuid);
    }

    clonedScene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;

      const layerId = meshLayerMap.get(mesh.uuid);
      if (layerId !== undefined) {
        mesh.visible = visibleLayers[layerId] ?? true;
      } else {
        mesh.visible = true;
      }

      const isSelected = selectedMeshUuids.has(mesh.uuid);
      const isHovered = !isSelected && hoveredMeshUuids.has(mesh.uuid);

      const applyHighlight = (mat: THREE.Material) => {
        const stdMat = mat as THREE.MeshStandardMaterial;
        const orig = originalMatPropsRef.current.get(mat.uuid);
        if (!stdMat.emissive || !orig) return;

        if (isSelected) {
          stdMat.emissive.set('#20B2AA');
          stdMat.emissiveIntensity = Math.max(orig.emissiveIntensity, 0.42);
        } else if (isHovered) {
          stdMat.emissive.set('#20B2AA');
          stdMat.emissiveIntensity = Math.max(orig.emissiveIntensity, 0.2);
        } else {
          stdMat.emissive.copy(orig.emissive);
          stdMat.emissiveIntensity = orig.emissiveIntensity;
        }
      };

      if (Array.isArray(mesh.material)) {
        mesh.material.forEach(applyHighlight);
      } else if (mesh.material) {
        applyHighlight(mesh.material);
      }
    });
  }, [
    clonedScene,
    structureMeshesMap,
    meshLayerMap,
    selectedStructureId,
    hoveredStructureId,
    visibleLayers,
  ]);

  // GPU resource disposal on model change or unmount
  useEffect(() => {
    return () => {
      clonedScene.traverse((child) => {
        if (!(child as THREE.Mesh).isMesh) return;
        const mesh = child as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      });
      useGLTF.clear(modelAssetPath);
      document.body.style.cursor = 'auto';
    };
  }, [clonedScene, modelAssetPath]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    // Ignore drag-releases so orbiting never accidentally triggers selection
    if (e.delta > 6) return;
    e.stopPropagation();

    const mesh = e.object as THREE.Mesh;
    const matched = meshToStructureMap.get(mesh.uuid);
    if (matched) {
      onSelectStructure(matched.id);
    }
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const mesh = e.object as THREE.Mesh;
    const matched = meshToStructureMap.get(mesh.uuid);
    if (matched) {
      document.body.style.cursor = 'pointer';
      onHoverStructure(matched.id);
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    onHoverStructure(null);
  };

  return (
    <group
      ref={groupRef}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <primitive object={clonedScene} />
    </group>
  );
}
