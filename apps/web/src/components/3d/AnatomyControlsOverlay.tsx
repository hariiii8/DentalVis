// apps/web/src/components/3d/AnatomyControlsOverlay.tsx
// Liquid Glass interactive controls HUD: view presets, pins, auto-rotate, reset,
// fullscreen toggle, bilingual structure chips & info card, and layer visibility drawer.

'use client';

import React, { useState } from 'react';
import {
  RotateCw,
  RefreshCw,
  Layers,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  MapPin,
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { AnatomyViewerState } from './hooks/useAnatomyViewerState';
import type { ProjectedHotspotPosition } from './AnatomyHotspots';
import type { Procedure3DConfig } from './types';

interface AnatomyControlsOverlayProps {
  config: Procedure3DConfig;
  viewerState: AnatomyViewerState;
  projectedHotspots: ProjectedHotspotPosition[];
  isTamil: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function AnatomyControlsOverlay({
  config,
  viewerState,
  projectedHotspots,
  isTamil,
  isFullscreen,
  onToggleFullscreen,
}: AnatomyControlsOverlayProps) {
  const [drawerTab, setDrawerTab] = useState<'structures' | 'layers' | null>('structures');

  const selectedStruct =
    config.structures.find((s) => s.id === viewerState.selectedStructureId) || null;
  const hoveredStruct =
    config.structures.find((s) => s.id === viewerState.hoveredStructureId) || null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-4">
      {/* Projected Spatial Hotspot Pins */}
      {viewerState.showHotspots &&
        projectedHotspots.map((hp) => {
          if (!hp.isVisible) return null;
          const isSelected = viewerState.selectedStructureId === hp.structureId;
          const label = isTamil ? hp.titleTa : hp.titleEn;

          return (
            <button
              key={hp.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                viewerState.selectHotspot(hp.id);
              }}
              style={{
                left: `${hp.xPercent}%`,
                top: `${hp.yPercent}%`,
              }}
              aria-label={label}
              title={label}
              className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#20B2AA]/50 ${
                isSelected
                  ? 'z-10 bg-[#145B59] text-white p-2 shadow-lg scale-125 ring-4 ring-[#5EEAD4]/60'
                  : 'z-10 bg-white/85 hover:bg-white text-[#145B59] p-1.5 shadow-md border border-teal-200/80 hover:scale-110'
              }`}
            >
              <span
                className={`block h-2.5 w-2.5 rounded-full ${
                  isSelected ? 'bg-[#5EEAD4]' : 'bg-[#20B2AA]'
                }`}
              />
            </button>
          );
        })}

      {/* TOP BAR: Camera Presets + Utility Actions */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/75 bg-white/80 px-2.5 py-1.5 shadow-sm backdrop-blur-md">
          <span className="hidden sm:inline px-1 text-[11px] font-bold uppercase tracking-wider text-[#20B2AA]">
            {isTamil ? 'பார்வை:' : 'View:'}
          </span>
          {config.cameraPresets.map((preset) => {
            const active =
              viewerState.activeCameraPreset === preset.id && !viewerState.focusSelectedCamera;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => viewerState.selectCameraPreset(preset.id)}
                className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
                  active
                    ? 'bg-[#145B59] text-white shadow-sm'
                    : 'text-[#145B59] hover:bg-teal-50/90'
                }`}
              >
                {isTamil ? preset.labelTa : preset.labelEn}
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl border border-white/75 bg-white/80 p-1.5 shadow-sm backdrop-blur-md">
          <button
            type="button"
            onClick={viewerState.toggleHotspots}
            title={isTamil ? 'குறியீடுகளைக் காட்டு/மறை' : 'Toggle anatomy pins'}
            aria-label={isTamil ? 'குறியீடுகள்' : 'Toggle pins'}
            className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold transition-colors ${
              viewerState.showHotspots
                ? 'bg-[#20B2AA]/15 text-[#145B59]'
                : 'text-[#587477] hover:bg-white/90'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{isTamil ? 'குறிகள்' : 'Pins'}</span>
          </button>

          <button
            type="button"
            onClick={viewerState.toggleAutoRotate}
            title={isTamil ? 'தானியங்கி சுழற்சி' : 'Toggle auto-rotate'}
            aria-label={isTamil ? 'சுழற்று' : 'Auto-rotate'}
            className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold transition-colors ${
              viewerState.isAutoRotating
                ? 'bg-[#145B59] text-white'
                : 'text-[#145B59] hover:bg-teal-50/90'
            }`}
          >
            <RotateCw className={`h-3.5 w-3.5 ${viewerState.isAutoRotating ? 'animate-spin' : ''}`} />
            <span className="hidden md:inline">{isTamil ? 'சுழற்று' : 'Orbit'}</span>
          </button>

          <button
            type="button"
            onClick={viewerState.resetAll}
            title={isTamil ? 'பார்வையை மீட்டமை' : 'Reset camera and layers'}
            aria-label={isTamil ? 'மீட்டமை' : 'Reset view'}
            className="flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold text-[#145B59] hover:bg-teal-50/90 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{isTamil ? 'மீட்டமை' : 'Reset'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={
              isTamil
                ? isFullscreen
                  ? 'முழுத்திரையிலிருந்து வெளியேறு'
                  : 'முழுத்திரை'
                : isFullscreen
                ? 'Exit fullscreen'
                : 'Fullscreen'
            }
            aria-label={
              isTamil
                ? isFullscreen
                  ? 'முழுத்திரையிலிருந்து வெளியேறு'
                  : 'முழுத்திரை'
                : isFullscreen
                ? 'Exit fullscreen'
                : 'Fullscreen'
            }
            className="flex items-center justify-center rounded-xl p-1.5 text-[#145B59] hover:bg-teal-50/90 transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* MIDDLE AREA: Hover Pill & Selected Structure Info Card */}
      <div className="relative z-40 my-auto flex flex-col items-start gap-2">
        {hoveredStruct && hoveredStruct.id !== selectedStruct?.id && (
          <div className="rounded-xl border border-teal-200/70 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#145B59] shadow-md backdrop-blur-md">
            {isTamil ? hoveredStruct.labelTa : hoveredStruct.labelEn}
          </div>
        )}

        {selectedStruct && (
          <div
            data-testid="structure-info-card"
            className="pointer-events-auto max-w-xs sm:max-w-sm rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-[#20B2AA]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#145B59]">
                  {config.layerGroups.find((l) => l.id === selectedStruct.layerGroup)?.[
                    isTamil ? 'labelTa' : 'labelEn'
                  ] || selectedStruct.layerGroup}
                </span>
                <h4 className="mt-1 text-sm font-extrabold text-[#145B59]">
                  {isTamil ? selectedStruct.labelTa : selectedStruct.labelEn}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => viewerState.selectStructure(null, false)}
                aria-label={isTamil ? 'மூடு' : 'Clear selection'}
                className="rounded-lg p-1 text-[#587477] hover:bg-teal-50 hover:text-[#145B59]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#466366]">
              {isTamil ? selectedStruct.descriptionTa : selectedStruct.descriptionEn}
            </p>
          </div>
        )}
      </div>

      {/* BOTTOM BAR: Collapsible Structures & Layers Inspector + Interaction Hint */}
      <div className="relative z-30 flex flex-col gap-2">
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-2xl border border-white/75 bg-white/85 p-1 shadow-sm backdrop-blur-md">
            <button
              type="button"
              onClick={() => setDrawerTab((t) => (t === 'structures' ? null : 'structures'))}
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-colors ${
                drawerTab === 'structures'
                  ? 'bg-[#145B59] text-white'
                  : 'text-[#145B59] hover:bg-teal-50'
              }`}
            >
              <span>
                {isTamil ? `பாகங்கள் (${config.structures.length})` : `Structures (${config.structures.length})`}
              </span>
              {drawerTab === 'structures' ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerTab((t) => (t === 'layers' ? null : 'layers'))}
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-colors ${
                drawerTab === 'layers'
                  ? 'bg-[#145B59] text-white'
                  : 'text-[#145B59] hover:bg-teal-50'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{isTamil ? 'அடுக்குகள்' : 'Layers'}</span>
            </button>
          </div>

          <span className="hidden lg:inline-flex items-center rounded-full border border-white/75 bg-white/75 px-3 py-1 text-[11px] font-medium text-[#466366] backdrop-blur-md">
            {isTamil
              ? 'சுழற்ற இழுக்கவும் • பெரிதாக்க ஸ்க்ரோல் செய்யவும் • பாகத்தைத் தொடவும்'
              : 'Drag to orbit • Scroll/pinch to zoom • Right-drag to pan • Click anatomy'}
          </span>
        </div>

        {drawerTab === 'structures' && config.structures.length > 0 && (
          <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/75 bg-white/85 p-2 shadow-sm backdrop-blur-md">
            {config.structures.map((struct) => {
              const selected = viewerState.selectedStructureId === struct.id;
              return (
                <button
                  key={struct.id}
                  type="button"
                  onClick={() =>
                    viewerState.selectStructure(selected ? null : struct.id, !selected)
                  }
                  className={`shrink-0 flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-semibold transition-all ${
                    selected
                      ? 'border-[#145B59] bg-[#145B59] text-white shadow-sm'
                      : 'border-teal-100 bg-white/90 text-[#145B59] hover:border-[#20B2AA] hover:bg-teal-50/70'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: selected ? '#5EEAD4' : struct.colorHint || '#20B2AA' }}
                  />
                  <span>{isTamil ? struct.labelTa : struct.labelEn}</span>
                </button>
              );
            })}
          </div>
        )}

        {drawerTab === 'layers' && config.layerGroups.length > 0 && (
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/75 bg-white/85 p-2 shadow-sm backdrop-blur-md">
            {config.layerGroups.map((layer) => {
              const visible = viewerState.visibleLayers[layer.id] ?? true;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => viewerState.toggleLayer(layer.id)}
                  className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    visible
                      ? 'border-teal-200 bg-teal-50/80 text-[#145B59]'
                      : 'border-slate-200 bg-slate-100/70 text-slate-400 line-through'
                  }`}
                >
                  {visible ? <Eye className="h-3.5 w-3.5 text-[#20B2AA]" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>{isTamil ? layer.labelTa : layer.labelEn}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
