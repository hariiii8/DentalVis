'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@dentalvis/ui';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DentalVisLogo } from '@/components/DentalVisLogo';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { WelcomePhotoGallery } from '@/components/WelcomePhotoGallery';

export default function WelcomePage() {
  const { language } = useLanguage();
  const isTamil = language === 'ta';

  return (
    <div className="min-h-screen lg:h-[100svh] w-full overflow-x-hidden overflow-y-auto lg:overflow-y-hidden relative bg-gradient-to-br from-[#F5FAF9] via-[#E8F7F6] to-[#DCEFF5] text-[#164B50] flex flex-col justify-between selection:bg-[#BFE9E2] selection:text-[#145B59]">
      {/* 1. AMBIENT BACKGROUND GLOWS (Non-intrusive) */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#BFE9E2]/40 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#20B2AA]/15 blur-3xl pointer-events-none -z-10" />
      <div className="absolute -bottom-32 left-1/3 w-[32rem] h-[32rem] rounded-full bg-[#DCEFF5]/60 blur-3xl pointer-events-none -z-10" />

      {/* 2. TOP BRANDING BAR (Strictly NO Navigation) */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-4 lg:pt-5 pb-1 flex items-center justify-between shrink-0">
        <DentalVisLogo
          variant="full"
          size="md"
          linkHref={null}
          tagline={isTamil ? 'தெளிவான பல் மருத்துவக் கல்வி' : 'Visual Dental Education'}
        />

        <LanguageSwitch size="md" />
      </header>

      {/* 3. MAIN HERO COMPOSITION (Clean, spacious, uncompressed 2-column layout) */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-2 lg:py-3 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 xl:gap-14 items-center">
          
          {/* LEFT COLUMN: Clean typography and prominent Get Started CTA */}
          <div className="lg:col-span-7 space-y-4 lg:space-y-4 xl:space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full liquid-glass-lens text-[#145B59] text-xs font-bold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#20B2AA]" />
              <span>
                {isTamil
                  ? 'நோயாளி கல்வித் தளம்'
                  : 'Visual Patient Education'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-black text-[#145B59] tracking-tight leading-[1.14] break-words">
              {isTamil ? (
                <>
                  பல் மருத்துவக் கவனிப்பை <br />
                  <span className="bg-gradient-to-r from-[#20B2AA] via-[#145B59] to-[#20B2AA] bg-clip-text text-transparent">
                    தெளிவான அமைதியுடன்
                  </span>{' '}
                  புரிந்துகொள்ளுங்கள்.
                </>
              ) : (
                <>
                  Understand dental care with{' '}
                  <span className="bg-gradient-to-r from-[#20B2AA] via-[#145B59] to-[#20B2AA] bg-clip-text text-transparent">
                    crystal-clear confidence
                  </span>
                  .
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#587477] leading-relaxed max-w-xl font-normal">
              {isTamil
                ? 'டென்டல்விஸ் மூலம் பல் சிகிச்சை முறைகள், வாய் உடற்கூறியல் மற்றும் சிகிச்சை வழிகாட்டல்களை அச்சமின்றி, எளிய காட்சிப் பதிவுகள் மூலம் அறிந்து கொள்ளலாம்.'
                : 'DentalVis demystifies dental procedures, oral health information, and dental anatomy through rich, accessible visual guides. No medical jargon, no intimidation—just genuine clarity before your appointment.'}
            </p>

            {/* Primary Get Started Action */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link href="/home" className="group focus:outline-none shrink-0">
                <Button
                  size="xl"
                  variant="primary"
                  className="w-full sm:w-auto text-base px-8 py-3.5 font-bold shadow-[0_10px_24px_rgba(32,178,170,0.36)]"
                >
                  {isTamil ? 'தொடங்குங்கள் →' : 'Get Started →'}
                </Button>
              </Link>
              <div className="text-xs text-[#587477] flex items-center gap-1.5 font-medium px-2">
                <ShieldCheck className="w-4 h-4 text-[#20B2AA] shrink-0" />
                <span>{isTamil ? '100% இலவச பொது நோயாளி அணுகல்' : 'Open patient access • No registration'}</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Layered Liquid Glass Photo Collage */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#BFE9E2]/45 via-[#20B2AA]/18 to-[#DCEFF5]/65 rounded-3xl blur-2xl transform -rotate-2 scale-95 pointer-events-none" />
            <div className="relative z-10 w-full flex justify-center">
              <WelcomePhotoGallery isTamil={isTamil} />
            </div>
          </div>

        </div>
      </main>

      {/* 4. CLEAN MINIMAL FOOTER (Strictly no navigation links) */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-3 text-center text-xs text-[#587477] shrink-0">
        <p>
          {isTamil
            ? `© ${new Date().getFullYear()} டென்டல்விஸ். காட்சி பல் மருத்துவ வழிகாட்டிகள் கல்வி நோக்கத்திற்கானது மட்டுமே.`
            : `© ${new Date().getFullYear()} DentalVis. Visual dental guides are strictly educational.`}
        </p>
      </footer>
    </div>
  );
}
