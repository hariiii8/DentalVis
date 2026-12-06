// apps/web/src/components/3d/SceneEnvironment.tsx
// Self-contained clinical studio HDRI reflection rig + lighting + ground shadow for dental materials.

'use client';

import React from 'react';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import type { ModelBoundsInfo } from './types';

interface SceneEnvironmentProps {
  bounds?: ModelBoundsInfo | null;
  enableDynamicShadows?: boolean;
}

export function SceneEnvironment({
  bounds,
  enableDynamicShadows = true,
}: SceneEnvironmentProps) {
  const shadowY = bounds ? bounds.minY - 0.06 : -1.85;
  const shadowScale = bounds ? Math.max(8, Math.ceil(bounds.radius * 3.2)) : 12;

  return (
    <>
      {/* Clean clinical backdrop gradient feel via subtle fog & ambient */}
      <ambientLight intensity={0.45} color="#f8fcfd" />

      {/* Main clinical overhead key light */}
      <directionalLight
        position={[5, 9, 6]}
        intensity={1.35}
        color="#ffffff"
        castShadow={enableDynamicShadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />

      {/* Cool dental operatory fill light */}
      <directionalLight position={[-6, 4, 5]} intensity={0.65} color="#e2f7fb" />

      {/* Warm anatomical rim separation light */}
      <directionalLight position={[0, 4, -7]} intensity={0.7} color="#fff5ee" />

      {/* Self-contained procedural Studio HDRI (zero external network fetches) */}
      <Environment resolution={256} frames={1}>
        {/* Overhead surgical softbox */}
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 8, 3]}
          rotation-x={Math.PI / 2}
          scale={[12, 6, 1]}
          color="#ffffff"
        />
        {/* Primary metallic specular key panel (right front) */}
        <Lightformer
          form="rect"
          intensity={2.0}
          position={[8, 3, 6]}
          rotation-y={-Math.PI / 3}
          scale={[8, 6, 1]}
          color="#f4fbff"
        />
        {/* Cool teal-white secondary fill panel (left) */}
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[-8, 3, 4]}
          rotation-y={Math.PI / 3}
          scale={[8, 6, 1]}
          color="#e4fffa"
        />
        {/* Back halo ring to catch titanium/NiTi edges */}
        <Lightformer
          form="ring"
          intensity={1.2}
          position={[0, 4, -8]}
          scale={10}
          color="#d2f2ff"
        />
        {/* Gentle bottom bounce fill */}
        <Lightformer
          form="rect"
          intensity={0.75}
          position={[0, -6, 0]}
          rotation-x={-Math.PI / 2}
          scale={[14, 14, 1]}
          color="#eef7f8"
        />
      </Environment>

      {/* Soft grounding shadow baked cleanly once the model bounds are ready */}
      {bounds && (
        <ContactShadows
          position={[0, shadowY, 0]}
          opacity={0.28}
          scale={shadowScale}
          blur={2.4}
          frames={1}
          resolution={256}
          far={Math.max(6, shadowScale * 0.6)}
          color="#145B59"
        />
      )}
    </>
  );
}
