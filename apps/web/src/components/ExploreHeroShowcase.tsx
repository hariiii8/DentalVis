'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroShowcaseItem {
  slug: string;
  imageSrc: string;
  titleEn: string;
  titleTa: string;
  specialtyEn: string;
  specialtyTa: string;
}

const HERO_SHOWCASE_ITEMS: HeroShowcaseItem[] = [
  {
    slug: 'root-canal-treatment',
    imageSrc: '/images/procedures/root-canal-treatment.jpg',
    titleEn: 'Root Canal Treatment',
    titleTa: 'வேர் சிகிச்சை',
    specialtyEn: 'Endodontics',
    specialtyTa: 'பல் நரம்பு சிகிச்சை',
  },
  {
    slug: 'dental-crowns',
    imageSrc: '/images/procedures/dental-crowns.jpg',
    titleEn: 'Dental Crowns',
    titleTa: 'பல் தொப்பி சிகிச்சை',
    specialtyEn: 'Restorative Dentistry',
    specialtyTa: 'மறுசீரமைப்பு பல் மருத்துவம்',
  },
  {
    slug: 'single-dental-implant',
    imageSrc: '/images/procedures/single-dental-implant.jpg',
    titleEn: 'Single Dental Implant',
    titleTa: 'தனி பல் இம்ப்ளான்ட்',
    specialtyEn: 'Dental Implantology',
    specialtyTa: 'பல் இம்ப்ளான்ட் மருத்துவம்',
  },
  {
    slug: 'fixed-orthodontic-braces',
    imageSrc: '/images/procedures/fixed-orthodontic-braces.jpg',
    titleEn: 'Fixed Orthodontic Braces',
    titleTa: 'நிலையான பல் கம்பிகள்',
    specialtyEn: 'Orthodontics',
    specialtyTa: 'பல் சீரமைப்பு மருத்துவம்',
  },
  {
    slug: 'routine-dental-cleaning-polishing',
    imageSrc: '/images/procedures/routine-dental-cleaning-polishing.jpg',
    titleEn: 'Routine Dental Cleaning & Polishing',
    titleTa: 'வழக்கமான பல் சுத்தம் & பாலிஷ்',
    specialtyEn: 'Preventive Dentistry',
    specialtyTa: 'தடுப்பு பல் மருத்துவம்',
  },
  {
    slug: 'porcelain-veneers',
    imageSrc: '/images/procedures/porcelain-veneers.jpg',
    titleEn: 'Porcelain Veneers',
    titleTa: 'போர்சிலின் வெனீர்கள்',
    specialtyEn: 'Cosmetic Dentistry',
    specialtyTa: 'அழகியல் பல் மருத்துவம்',
  },
  {
    slug: 'clear-aligners',
    imageSrc: '/images/procedures/clear-aligners.jpg',
    titleEn: 'Clear Aligners',
    titleTa: 'கண்ணுக்குத் தெரியாத சீரமைப்பிகள்',
    specialtyEn: 'Orthodontics',
    specialtyTa: 'பல் சீரமைப்பு மருத்துவம்',
  },
  {
    slug: 'composite-dental-fillings',
    imageSrc: '/images/procedures/composite-dental-fillings.jpg',
    titleEn: 'Composite Dental Fillings',
    titleTa: 'காம்போசிட் பல் அடைப்பு',
    specialtyEn: 'Restorative Dentistry',
    specialtyTa: 'மறுசீரமைப்பு பல் மருத்துவம்',
  },
];

interface ExploreHeroShowcaseProps {
  isTamil: boolean;
}

export function ExploreHeroShowcase({ isTamil }: ExploreHeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const count = HERO_SHOWCASE_ITEMS.length;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, count]);

  const currentItem = HERO_SHOWCASE_ITEMS[activeIndex]!;
  const nextIndex = (activeIndex + 1) % count;

  // Keep only previous, current, and next slides mounted for progressive loading and smooth crossfade
  const mountedIndices = new Set([
    (activeIndex - 1 + count) % count,
    activeIndex,
    nextIndex,
  ]);

  return (
    <div
      className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/90 shadow-md bg-[#EAF5F8] group isolate"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      data-explore-hero-showcase="true"
      data-active-slug={currentItem.slug}
    >
      {HERO_SHOWCASE_ITEMS.map((item, idx) => {
        if (!mountedIndices.has(idx)) return null;
        const isActive = idx === activeIndex;
        const title = isTamil ? item.titleTa : item.titleEn;

        return (
          <div
            key={item.slug}
            aria-hidden={!isActive}
            style={{
              opacity: isActive ? 1 : 0,
              transform:
                prefersReducedMotion
                  ? 'none'
                  : isActive
                  ? 'scale(1)'
                  : 'scale(1.035)',
              transition: prefersReducedMotion
                ? 'none'
                : 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="absolute inset-0 will-change-[opacity,transform]"
          >
            <Image
              src={item.imageSrc}
              alt={title}
              fill
              priority={idx === 0}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        );
      })}

      {/* Soft top-bottom scrims for legibility without altering clinical tones */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D2E32]/45 via-[#0D2E32]/15 to-transparent pointer-events-none"
      />

      {/* Unobtrusive Bilingual Label Overlay (strictly active language) */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex items-end justify-between gap-3">
        <Link
          href={`/procedures/${currentItem.slug}`}
          className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl liquid-glass-lens shadow-sm hover:bg-white/95 transition-colors max-w-[80%] group/pill focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#20B2AA] shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#20B2AA] truncate">
              {isTamil ? currentItem.specialtyTa : currentItem.specialtyEn}
            </p>
            <p className="text-xs sm:text-sm font-bold text-[#145B59] truncate">
              {isTamil ? currentItem.titleTa : currentItem.titleEn}
            </p>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#145B59] shrink-0 opacity-75 group-hover/pill:opacity-100 group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5 transition-transform" />
        </Link>

        {/* Minimal indicator pips */}
        <div
          className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full liquid-glass-lens"
          aria-label={isTamil ? 'செயல்முறை காட்சி குறிகாட்டி' : 'Procedure showcase progress'}
        >
          {HERO_SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={isTamil ? item.titleTa : item.titleEn}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B2AA] ${
                idx === activeIndex
                  ? 'w-4 bg-[#20B2AA]'
                  : 'w-1.5 bg-[#164B50]/30 hover:bg-[#20B2AA]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
