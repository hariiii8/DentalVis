import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExploreCategory } from '@dentalvis/common';
import { LiquidGlassSurface, Badge } from '@dentalvis/ui';
import { ArrowRight, Compass } from 'lucide-react';
import { getCategoryImageSrc } from '@/lib/mediaAssets';

interface CategoryCardProps {
  category: ExploreCategory;
  procedureCount?: number;
  lang?: 'en' | 'ta';
}

export function CategoryCard({ category, procedureCount, lang = 'en' }: CategoryCardProps) {
  const isTamil = lang === 'ta';
  const title = isTamil ? category.titleTa : category.titleEn;
  const secondaryTitle = isTamil ? category.titleEn : category.titleTa;
  const description = isTamil ? category.descriptionTa : category.descriptionEn;
  const imageSrc = getCategoryImageSrc(category.slug);

  return (
    <Link
      href={`/explore/${category.slug}`}
      className="group block h-full focus:outline-none focus:ring-2 focus:ring-[#20B2AA] rounded-3xl"
      aria-label={isTamil ? `${title} பிரிவு` : `${title} category`}
    >
      <LiquidGlassSurface
        variant="secondary"
        specular
        refractiveRim
        className="group-hover:liquid-glass-interactive rounded-3xl h-full overflow-hidden transition-all duration-300 isolate"
      >
        <div className="flex flex-col justify-between h-full">
          {/* Category Visual Header */}
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#F5FAF9] via-[#DDF5F1]/70 to-[#DCEFF5]/60 border-b border-[#C8E7E3]/60">
              <Image
                src={imageSrc}
                alt={isTamil ? `${category.titleTa} விளக்கப்படம்` : `${category.titleEn} category visual`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-xl liquid-glass-lens text-[#20B2AA] flex items-center justify-center shadow-xs">
                <Compass className="w-5 h-5" />
              </div>

              {typeof procedureCount === 'number' && (
                <div className="absolute top-3 right-3">
                  <Badge variant="mint" className="text-[11px] font-bold liquid-glass-lens shadow-xs">
                    {procedureCount}{' '}
                    {isTamil
                      ? procedureCount === 1 ? 'சிகிச்சை' : 'சிகிச்சைகள்'
                      : procedureCount === 1 ? 'Procedure' : 'Procedures'}
                  </Badge>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-7 pb-4 pt-5 relative z-10">
              <h3 className="text-xl font-bold tracking-tight text-[#164B50] group-hover:text-[#247F83] transition-colors leading-snug">
                {title}
              </h3>
              <p className="text-xs font-semibold text-[#20B2AA]/90 mb-2 mt-0.5 line-clamp-1">
                {secondaryTitle}
              </p>
              <p className="line-clamp-3 text-[#587477] text-sm leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-7 pt-0 relative z-10">
            <div className="text-xs font-bold text-[#20B2AA] flex items-center justify-between pt-3 border-t border-[#C8E7E3]/70 group-hover:translate-x-0.5 transition-transform">
              <span>{isTamil ? 'சிகிச்சைகளைக் காண்க' : 'View Procedures'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </LiquidGlassSurface>
    </Link>
  );
}
