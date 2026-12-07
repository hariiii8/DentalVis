// apps/web/src/components/3d/ProcedureAnatomy3D.tsx
// Top-level interactive 3D anatomy viewer container with lazy manifest loading,
// WebGL capability detection, 3D/2D switch, fullscreen mode, loading & error fallback.

'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Box, Image as ImageIcon, Loader2, ShieldAlert } from 'lucide-react';
import { LiquidGlassSurface, Badge } from '@dentalvis/ui';
import { useLanguage } from '@/context/LanguageContext';
import { useWebGLSupport } from './hooks/useWebGLSupport';
import { useAnatomyViewerState } from './hooks/useAnatomyViewerState';
import {
  buildFallback3DConfig,
  hasIntegrated3DModel,
  loadProcedure3DConfig,
} from './procedure3DRegistry';
import { AnatomyControlsOverlay } from './AnatomyControlsOverlay';
import type { ProjectedHotspotPosition } from './AnatomyHotspots';
import type { Procedure3DConfig } from './types';

const ProcedureAnatomyCanvas = dynamic(
  () => import('./ProcedureAnatomyCanvas').then((m) => m.ProcedureAnatomyCanvas),
  { ssr: false }
);

interface ProcedureAnatomy3DProps {
  procedureSlug: string;
  imageSrc: string;
}

export function ProcedureAnatomy3D({
  procedureSlug,
  imageSrc,
}: ProcedureAnatomy3DProps) {
  const { language } = useLanguage();
  const isTamil = language === 'ta';
  const webgl = useWebGLSupport();

  const [config, setConfig] = useState<Procedure3DConfig>(() =>
    buildFallback3DConfig(procedureSlug)
  );
  const [isManifestLoading, setIsManifestLoading] = useState<boolean>(() =>
    hasIntegrated3DModel(procedureSlug)
  );
  const [isModelLoaded, setIsModelLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>(() =>
    hasIntegrated3DModel(procedureSlug) ? '3d' : '2d'
  );
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspotPosition[]>([]);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);

  // Lazy-load the manifest JSON only for this active procedureSlug
  useEffect(() => {
    let cancelled = false;
    const hasModel = hasIntegrated3DModel(procedureSlug);

    setIsModelLoaded(false);
    setLoadError(null);
    setProjectedHotspots([]);
    setViewMode(hasModel ? '3d' : '2d');

    if (!hasModel) {
      setConfig(buildFallback3DConfig(procedureSlug));
      setIsManifestLoading(false);
      return;
    }

    setIsManifestLoading(true);
    loadProcedure3DConfig(procedureSlug)
      .then((loadedConfig) => {
        if (cancelled) return;
        setConfig(loadedConfig);
        setIsManifestLoading(false);
        if (!loadedConfig.isModelReady) {
          setViewMode('2d');
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err?.message || 'Unable to load 3D configuration.');
        setIsManifestLoading(false);
        setViewMode('2d');
      });

    return () => {
      cancelled = true;
    };
  }, [procedureSlug]);

  // Keep fullscreen state synced with Escape key or browser chrome exit
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes gracefully
    }
  }, []);

  const handleModelLoaded = useCallback(() => {
    setIsModelLoaded(true);
    setLoadError(null);
  }, []);

  const handleModelError = useCallback((msg: string) => {
    setLoadError(msg);
    setIsModelLoaded(false);
  }, []);

  const viewerState = useAnatomyViewerState(config);
  const canRenderWebGL = webgl.isChecking || webgl.isSupported;
  const show3DCanvas =
    viewMode === '3d' &&
    canRenderWebGL &&
    config.isModelReady &&
    Boolean(config.modelAssetPath) &&
    !loadError;

  return (
    <LiquidGlassSurface
      variant="primary"
      className="rounded-3xl p-4 sm:p-6 overflow-hidden border border-white/70"
    >
      {/* Section Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#20B2AA]">
              {isTamil ? 'ஊடாடும் 3D உடற்கூறியல்' : 'Interactive 3D Anatomy'}
            </span>
            {config.isModelReady && (
              <Badge variant="outline" className="border-teal-200 bg-teal-50/70 text-[10px] font-bold text-[#145B59]">
                {isTamil
                  ? 'கல்வி 3D குறிப்பு • மருத்துவ மதிப்பாய்வில் உள்ளது'
                  : 'Educational 3D Reference • Pending Clinical Review'}
              </Badge>
            )}
          </div>
          <h2 className="mt-0.5 text-xl sm:text-2xl font-extrabold text-[#145B59] tracking-tight">
            {isTamil ? 'சிகிச்சை உடற்கூறியல் பார்வை' : 'Procedure Anatomy Explorer'}
          </h2>
          {!isTamil && config.provenance.jawScope && (
            <p className="text-xs text-[#587477] mt-0.5">
              {config.provenance.jawScope}
            </p>
          )}
        </div>

        {/* 3D / 2D Illustration Toggle */}
        <div className="inline-flex items-center rounded-2xl border border-teal-100 bg-white/80 p-1 shadow-sm">
          <button
            type="button"
            disabled={!config.isModelReady || !webgl.isSupported}
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              viewMode === '3d' && config.isModelReady
                ? 'bg-[#145B59] text-white shadow-sm'
                : 'text-[#145B59] hover:bg-teal-50 disabled:opacity-45 disabled:cursor-not-allowed'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>{isTamil ? '3D மாதிரி' : '3D Interactive'}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              viewMode === '2d' || !config.isModelReady
                ? 'bg-[#145B59] text-white shadow-sm'
                : 'text-[#145B59] hover:bg-teal-50'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>{isTamil ? '2D வரைபடம்' : '2D Illustration'}</span>
          </button>
        </div>
      </div>

      {/* Viewer Viewport Stage */}
      <div
        ref={stageRef}
        data-testid="anatomy-3d-stage"
        className={`relative w-full overflow-hidden rounded-2xl border border-teal-100/80 bg-gradient-to-br from-[#eef7f9] via-[#f6fbfc] to-[#e4f3f6] ${
          isFullscreen ? 'h-screen rounded-none' : 'h-[420px] sm:h-[500px] lg:h-[540px]'
        }`}
      >
        {show3DCanvas ? (
          <>
            <ProcedureAnatomyCanvas
              config={config}
              viewerState={viewerState}
              onScreenPositions={setProjectedHotspots}
              onModelLoaded={handleModelLoaded}
              onModelError={handleModelError}
            />

            {(isManifestLoading || !isModelLoaded) && (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#eef7f9]/75 backdrop-blur-sm">
                <Loader2 className="h-8 w-8 animate-spin text-[#20B2AA]" />
                <p className="mt-2.5 text-xs sm:text-sm font-bold text-[#145B59]">
                  {isTamil ? '3D உடற்கூறியல் மாதிரி ஏற்றப்படுகிறது...' : 'Loading 3D anatomical model...'}
                </p>
              </div>
            )}

            {isModelLoaded && (
              <AnatomyControlsOverlay
                config={config}
                viewerState={viewerState}
                projectedHotspots={projectedHotspots}
                isTamil={isTamil}
                isFullscreen={isFullscreen}
                onToggleFullscreen={handleToggleFullscreen}
              />
            )}
          </>
        ) : (
          <div className="relative h-full w-full">
            <Image
              src={imageSrc}
              alt={isTamil ? (config.titleTa || procedureSlug) : (config.titleEn || procedureSlug)}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#145B59]/75 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/40 bg-white/85 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#145B59]">
                <ShieldAlert className="h-4 w-4 text-[#20B2AA] shrink-0" />
                <span>
                  {loadError
                    ? isTamil
                      ? '3D மாதிரி ஏற்ற முடியவில்லை. 2D கல்விப் படம் காட்டப்படுகிறது.'
                      : `3D model unavailable (${loadError}). Showing 2D reference illustration.`
                    : !webgl.isChecking && !webgl.isSupported
                    ? isTamil
                      ? 'உங்கள் உலாவியில் WebGL 3D ஆதரிக்கப்படவில்லை. 2D படம் காட்டப்படுகிறது.'
                      : 'WebGL is unavailable in this browser. Showing 2D reference illustration.'
                    : isTamil
                    ? 'இந்த சிகிச்சைக்கான 3D மாதிரி ஒருங்கிணைப்பு செயலாக்கத்தில் உள்ளது. சரிபார்க்கப்பட்ட 2D வரைபடம் காட்டப்படுகிறது.'
                    : 'Interactive 3D asset is currently being calibrated for this procedure. Showing 2D reference illustration.'}
                </span>
              </div>
              {config.isModelReady && webgl.isSupported && viewMode === '2d' && (
                <button
                  type="button"
                  onClick={() => {
                    setLoadError(null);
                    setViewMode('3d');
                  }}
                  className="rounded-xl bg-[#145B59] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0f4745]"
                >
                  {isTamil ? '3D-க்கு மாறு' : 'Switch to 3D'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </LiquidGlassSurface>
  );
}
