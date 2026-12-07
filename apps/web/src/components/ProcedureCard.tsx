import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge, LiquidGlassSurface } from '@dentalvis/ui';
import { ProcedureDetail } from '@dentalvis/common';
import { ArrowRight, Box, Clock, Play } from 'lucide-react';
import { getProcedureImageSrc } from '@/lib/mediaAssets';
import { formatTamilDisplayText, getLocalizedDepartmentName } from '@/lib/localization';

interface ProcedureCardProps {
  procedure: ProcedureDetail;
  lang?: 'en' | 'ta';
  coverImagePath?: string;
}

export function ProcedureCard({ procedure, lang = 'en', coverImagePath }: ProcedureCardProps) {
  const isTamil = lang === 'ta';
  const title = isTamil ? formatTamilDisplayText(procedure.titleTa) : procedure.titleEn;
  const summary = isTamil ? procedure.summaryTa : procedure.summaryEn;
  const departmentLabel = getLocalizedDepartmentName(
    procedure.primaryDepartmentCode || procedure.primaryDepartmentName,
    isTamil,
    procedure.primaryDepartmentName
  );
  const imageSrc = coverImagePath || getProcedureImageSrc(procedure.slug);
  const hasVideo = Boolean(procedure.videoId);

  return (
    <LiquidGlassSurface
      variant="secondary"
      specular
      refractiveRim
      className="hover:liquid-glass-interactive rounded-3xl flex flex-col justify-between overflow-hidden transition-all duration-300 isolate group h-full"
    >
      {/* Visual Header with Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#F5FAF9] to-[#DDF5F1]/70 border-b border-[#C8E7E3]/60">
        <Image
          src={imageSrc}
          alt={isTamil ? `${title} விளக்கம்` : `${title} clinical illustration`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5 z-10">
          <div className="flex items-center gap-1.5 min-w-0">
            <Badge variant="glass" className="text-[10px] font-bold uppercase tracking-wider liquid-glass-lens text-[#145B59] shadow-xs truncate max-w-[175px]">
              {departmentLabel}
            </Badge>
            {procedure.has3DModel && (
              <Badge variant="default" className="text-[10px] gap-1 bg-[#20B2AA] text-white shadow-xs shrink-0">
                <Box className="w-3 h-3" />
                <span>3D</span>
              </Badge>
            )}
          </div>
          {hasVideo && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#164B50]/85 text-white text-[10px] font-semibold backdrop-blur-sm shadow-xs shrink-0"
              title={isTamil ? 'கல்வி வீடியோ உள்ளது' : 'Educational video available'}
            >
              <Play className="w-2.5 h-2.5 fill-white" />
              <span>{procedure.videoDurationText || (isTamil ? 'வீடியோ' : 'Video')}</span>
            </span>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-7 pb-4 pt-5 relative z-10 flex-1">
        <h3 className="text-xl font-bold tracking-tight text-[#145B59] group-hover:text-[#20B2AA] transition-colors line-clamp-1 mb-2">
          {title}
        </h3>
        <p className="line-clamp-3 text-[#587477] text-sm leading-relaxed">
          {summary}
        </p>
      </div>

      <div className="p-6 sm:p-7 pt-0 relative z-10">
        <div className="flex items-center justify-between text-xs text-[#587477] pt-4 border-t border-[#C8E7E3]/70">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#20B2AA]" />
            <span>
              {isTamil ? `~${procedure.durationMinutes} நிமிடங்கள்` : `~${procedure.durationMinutes} mins`}
            </span>
          </div>

          <Link
            href={`/procedures/${procedure.slug}`}
            className="inline-flex items-center gap-1 font-bold text-[#20B2AA] group-hover:translate-x-0.5 transition-transform"
            aria-label={isTamil ? `${title} பற்றிய விவரங்கள்` : `View details for ${title}`}
          >
            <span>{isTamil ? 'விவரங்களை காண்க' : 'View Guide'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </LiquidGlassSurface>
  );
}
