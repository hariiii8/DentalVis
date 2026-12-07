'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { LiquidGlassSurface } from '@dentalvis/ui';

export interface GallerySlide {
  id: string;
  imageSrc: string;
  href: string;
  tagEn: string;
  tagTa: string;
  titleEn: string;
  titleTa: string;
}

const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'root-canal-treatment',
    imageSrc: '/images/procedures/root-canal-treatment.jpg',
    href: '/procedures/root-canal-treatment',
    tagEn: 'Endodontics',
    tagTa: 'பல் நரம்பு சிகிச்சை',
    titleEn: 'Root Canal Therapy',
    titleTa: 'வேர் சிகிச்சை (ரூட் கனால்)',
  },
  {
    id: 'dental-crowns',
    imageSrc: '/images/procedures/dental-crowns.jpg',
    href: '/procedures/dental-crowns',
    tagEn: 'Prosthodontics',
    tagTa: 'செயற்கை பல் மருத்துவம்',
    titleEn: 'Ceramic Dental Crowns',
    titleTa: 'செராமிக் பல் தொப்பி',
  },
  {
    id: 'single-dental-implant',
    imageSrc: '/images/procedures/single-dental-implant.jpg',
    href: '/procedures/single-dental-implant',
    tagEn: 'Implantology',
    tagTa: 'பல் இம்ப்ளான்ட்',
    titleEn: 'Single Dental Implant',
    titleTa: 'தனி பல் இம்ப்ளான்ட்',
  },
  {
    id: 'fixed-orthodontic-braces',
    imageSrc: '/images/procedures/fixed-orthodontic-braces.jpg',
    href: '/procedures/fixed-orthodontic-braces',
    tagEn: 'Orthodontics',
    tagTa: 'பல் சீரமைப்பு',
    titleEn: 'Orthodontic Alignment',
    titleTa: 'நிலையான பல் கம்பிகள்',
  },
  {
    id: 'deep-cleaning-scaling',
    imageSrc: '/images/procedures/deep-cleaning-scaling.jpg',
    href: '/procedures/deep-cleaning-scaling',
    tagEn: 'Periodontics',
    tagTa: 'ஈறு சிகிச்சை',
    titleEn: 'Ultrasonic Gum Scaling',
    titleTa: 'ஆழமான பல் சுத்தம்',
  },
  {
    id: 'dental-sealants',
    imageSrc: '/images/procedures/dental-sealants.jpg',
    href: '/procedures/dental-sealants',
    tagEn: 'Preventive Care',
    tagTa: 'தடுப்பு மருத்துவம்',
    titleEn: 'Protective Dental Sealants',
    titleTa: 'பல் பாதுகாப்பு பூச்சு',
  },
];

interface WelcomePhotoGalleryProps {
  isTamil: boolean;
}

export function WelcomePhotoGallery({ isTamil }: WelcomePhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [userInteracting, setUserInteracting] = useState(false);

  const count = GALLERY_SLIDES.length;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const temporarilyPauseAutoRotate = useCallback(() => {
    setUserInteracting(true);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => {
      setUserInteracting(false);
    }, 8000);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const goNext = useCallback(() => {
    temporarilyPauseAutoRotate();
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count, temporarilyPauseAutoRotate]);

  const goPrev = useCallback(() => {
    temporarilyPauseAutoRotate();
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count, temporarilyPauseAutoRotate]);

  const selectSlide = useCallback(
    (idx: number) => {
      temporarilyPauseAutoRotate();
      setActiveIndex(idx);
    },
    [temporarilyPauseAutoRotate]
  );

  // Auto-rotate subtly unless paused by interaction or reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isHovered || isFocused || userInteracting) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isHovered, isFocused, userInteracting, count]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  // Compute relative circular distance from activeIndex for stacked layout
  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const activeSlide = GALLERY_SLIDES[activeIndex]!;

  return (
    <div
      className="w-full max-w-[460px] mx-auto select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      aria-roledescription="carousel"
      aria-label={
        isTamil ? 'பல் சிகிச்சை காட்சித் தொகுப்பு' : 'Interactive Dental Procedure Photo Gallery'
      }
    >
      {/* Layered Overlapping Collage Stage */}
      <div
        className="relative h-[300px] sm:h-[340px] lg:h-[370px] w-full flex items-center justify-center touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {GALLERY_SLIDES.map((slide, idx) => {
          const offset = getRelativeOffset(idx);
          const absOffset = Math.abs(offset);
          const isFront = offset === 0;

          // Position & rotation curves creating a balanced, tactile collage stack
          // Background cards spread noticeably outward on desktop hover ("fan out")
          const fanMultiplier = isHovered && !prefersReducedMotion ? 1.55 : 1;
          const translateX =
            offset === 0 ? 0 : offset * 20 * fanMultiplier;
          const translateY =
            offset === 0
              ? isHovered && !prefersReducedMotion
                ? -6
                : 0
              : absOffset * 8 + (offset > 0 ? 4 : -3);
          const rotateDeg =
            offset === 0
              ? 0
              : offset * 5.6 * (isHovered && !prefersReducedMotion ? 1.25 : 1);
          const scale = isFront
            ? isHovered && !prefersReducedMotion
              ? 1.02
              : 1
            : Math.max(0.76, 1 - absOffset * 0.085);
          const zIndex = 30 - absOffset * 5;
          const opacity = absOffset > 2 ? 0.56 : 1 - absOffset * 0.07;

          const labelTitle = isTamil ? slide.titleTa : slide.titleEn;
          const labelTag = isTamil ? slide.tagTa : slide.tagEn;

          return (
            <div
              key={slide.id}
              data-gallery-card={slide.id}
              data-active={isFront ? 'true' : 'false'}
              style={{
                zIndex,
                opacity,
                transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                transition: prefersReducedMotion
                  ? 'none'
                  : 'transform 560ms cubic-bezier(0.22, 1.12, 0.36, 1), opacity 420ms ease, box-shadow 420ms ease',
              }}
              className="absolute inset-x-4 sm:inset-x-6 top-3 bottom-3 will-change-transform"
            >
              <LiquidGlassSurface
                variant={isFront ? 'floating' : 'secondary'}
                specular={isFront}
                refractiveRim
                className={`h-full w-full p-2.5 sm:p-3 rounded-[26px] ${
                  isFront
                    ? 'shadow-[0_24px_52px_-14px_rgba(20,91,89,0.28)] ring-1 ring-white/95'
                    : 'shadow-[0_14px_30px_-10px_rgba(22,75,80,0.18)] cursor-pointer hover:brightness-[1.03]'
                }`}
              >
                <div
                  role={isFront ? undefined : 'button'}
                  tabIndex={isFront ? undefined : 0}
                  aria-label={
                    isFront
                      ? undefined
                      : isTamil
                      ? `${labelTitle} படத்தை முன் கொண்டு வாருங்கள்`
                      : `Bring ${labelTitle} to front`
                  }
                  onClick={() => {
                    if (!isFront) selectSlide(idx);
                  }}
                  onKeyDown={(e) => {
                    if (!isFront && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      selectSlide(idx);
                    }
                  }}
                  className="relative h-full w-full rounded-[20px] overflow-hidden bg-[#EAF5F8] border border-white/85 group"
                >
                  <Image
                    src={slide.imageSrc}
                    alt={labelTitle}
                    fill
                    priority={idx <= 1}
                    className={`object-cover ${
                      isFront && !prefersReducedMotion
                        ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                        : ''
                    }`}
                    sizes="(max-width: 768px) 85vw, 380px"
                  />

                  {/* Subtle top-right depth pill only on front card */}
                  {isFront && (
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full liquid-glass-lens text-[11px] font-bold text-[#145B59] shadow-sm">
                        <Layers className="w-3 h-3 text-[#20B2AA] shrink-0" />
                        <span className="truncate">{labelTag}</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full liquid-glass-lens text-[11px] font-bold text-[#145B59] tabular-nums shadow-sm">
                        {activeIndex + 1} / {count}
                      </span>
                    </div>
                  )}

                  {/* Clean Liquid Glass bottom caption overlay linking directly to the procedure */}
                  {isFront && (
                    <div className="absolute inset-x-3 bottom-3 z-20">
                      <Link
                        href={slide.href}
                        className="w-full rounded-2xl p-3 sm:p-3.5 liquid-glass-lens flex items-center justify-between gap-3 group/link focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] shadow-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#20B2AA]">
                            {isTamil ? 'காட்சி வழிகாட்டி' : 'Visual Guide'}
                          </p>
                          <p className="text-sm sm:text-base font-bold text-[#164B50] truncate group-hover/link:text-[#20B2AA] transition-colors">
                            {labelTitle}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-[#145B59] bg-white/85 px-2.5 py-1 rounded-xl border border-white group-hover/link:bg-[#20B2AA] group-hover/link:text-white transition-colors">
                          {isTamil ? 'பார்க்க' : 'View'}
                        </span>
                      </Link>
                    </div>
                  )}
                </div>
              </LiquidGlassSurface>
            </div>
          );
        })}
      </div>

      {/* Liquid Glass Gallery Controls Strip */}
      <div className="mt-4 flex items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={goPrev}
          aria-label={isTamil ? 'முந்தைய படம்' : 'Previous visual guide'}
          data-gallery-prev="true"
          className="h-9 w-9 rounded-full liquid-glass-lens flex items-center justify-center text-[#164B50] hover:bg-white/90 hover:text-[#20B2AA] active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-lens"
          role="tablist"
          aria-label={isTamil ? 'பட வரிசை தேர்வி' : 'Gallery slide selector'}
        >
          {GALLERY_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={isTamil ? slide.titleTa : slide.titleEn}
                onClick={() => selectSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
                  active
                    ? 'w-6 bg-gradient-to-r from-[#20B2AA] to-[#145B59]'
                    : 'w-2 bg-[#164B50]/25 hover:bg-[#20B2AA]/55'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={isTamil ? 'அடுத்த படம்' : 'Next visual guide'}
          data-gallery-next="true"
          className="h-9 w-9 rounded-full liquid-glass-lens flex items-center justify-center text-[#164B50] hover:bg-white/90 hover:text-[#20B2AA] active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Screen-reader live region without visual noise */}
      <span className="sr-only" aria-live="polite">
        {isTamil ? activeSlide.titleTa : activeSlide.titleEn}
      </span>
    </div>
  );
}
