'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  Play,
  Volume2,
  ShieldAlert,
  AlertTriangle,
  ExternalLink,
  RotateCcw,
  Radio,
} from 'lucide-react';
import { Badge } from '@dentalvis/ui';

interface YouTubeClickToLoadPlayerProps {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  durationText?: string;
  disclaimerEn?: string;
  disclaimerTa?: string;
  lang?: 'en' | 'ta';
}

type EmbedErrorKind = 'restricted' | 'unavailable' | 'timeout';

interface EmbedErrorState {
  code?: number;
  kind: EmbedErrorKind;
}

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YOUTUBE_PRIVACY_HOST = 'https://www.youtube-nocookie.com';

/**
 * Formats a duration in seconds to standard MM:SS or H:MM:SS.
 * Example: 32 -> "00:32", 111 -> "01:51", 393 -> "06:33", 3869 -> "1:04:29"
 */
function formatPlayerDuration(seconds: number): string | null {
  if (!seconds || isNaN(seconds) || seconds <= 0) return null;
  const totalSeconds = Math.round(seconds);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function YouTubeClickToLoadPlayer({
  videoId,
  title,
  thumbnailUrl,
  durationText,
  lang = 'en',
}: YouTubeClickToLoadPlayerProps) {
  const isTamil = lang === 'ta';
  const normalizedInitialDuration =
    durationText && durationText.toUpperCase() !== 'LIVE' ? durationText : null;
  const initialIsLive = durationText?.toUpperCase() === 'LIVE';

  const [isPlaying, setIsPlaying] = useState(false);
  const [isEmbedReady, setIsEmbedReady] = useState(false);
  const [embedError, setEmbedError] = useState<EmbedErrorState | null>(null);
  const [liveDuration, setLiveDuration] = useState<string | null>(normalizedInitialDuration);
  const [isLiveStream, setIsLiveStream] = useState<boolean>(initialIsLive);

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerInstanceRef = useRef<any>(null);

  // Reset full player state when navigating across procedure pages
  useEffect(() => {
    setIsPlaying(false);
    setIsEmbedReady(false);
    setEmbedError(null);
    setIsLiveStream(durationText?.toUpperCase() === 'LIVE');
    setLiveDuration(
      durationText && durationText.toUpperCase() !== 'LIVE' ? durationText : null
    );
  }, [videoId, durationText]);

  const destroyPlayerInstance = useCallback(() => {
    if (playerInstanceRef.current) {
      try {
        playerInstanceRef.current.destroy?.();
      } catch {
        // Ignore teardown errors on already unmounted nodes
      }
      playerInstanceRef.current = null;
    }
  }, []);

  const handleStartPlay = () => {
    setEmbedError(null);
    setIsEmbedReady(false);
    setIsPlaying(true);
  };

  const handleResetToPreview = () => {
    destroyPlayerInstance();
    setIsPlaying(false);
    setIsEmbedReady(false);
    setEmbedError(null);
  };

  // Hide visual loading badge cleanly once iframe paints (max 2.5s) while still listening for YT.Player telemetry/onError
  useEffect(() => {
    if (!isPlaying || isEmbedReady || embedError) return;
    const readyTimer = setTimeout(() => {
      setIsEmbedReady(true);
    }, 2000);
    return () => clearTimeout(readyTimer);
  }, [isPlaying, isEmbedReady, embedError]);

  // Synchronize duration, live stream telemetry & YouTube error callbacks only after click consent
  useEffect(() => {
    if (!isPlaying) return;

    let isMounted = true;
    const playerElementId = `yt-player-${videoId}`;

    const syncPlayerTelemetry = (target: any, playerState?: number) => {
      if (!isMounted || !target) return;
      try {
        const videoData = target.getVideoData?.();
        const isLiveFlag = Boolean(videoData?.isLive);
        const durationSec = target.getDuration?.();

        if (isLiveFlag || (playerState === 1 && durationSec === 0)) {
          setIsLiveStream(true);
          setLiveDuration(null);
          return;
        }

        if (typeof durationSec === 'number' && durationSec > 0) {
          const formatted = formatPlayerDuration(durationSec);
          if (formatted) {
            setIsLiveStream(false);
            setLiveDuration(formatted);
          }
        }
      } catch {
        // Ignore cross-origin / private browser restrictions
      }
    };

    const initPlayer = () => {
      if (!window.YT || !window.YT.Player || !isMounted) return;
      if (playerInstanceRef.current) return;

      try {
        playerInstanceRef.current = new window.YT.Player(playerElementId, {
          host: YOUTUBE_PRIVACY_HOST,
          videoId,
          playerVars: {
            autoplay: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: typeof window !== 'undefined' ? window.location.origin : undefined,
          },
          events: {
            onReady: (event: any) => {
              if (!isMounted) return;
              setIsEmbedReady(true);
              syncPlayerTelemetry(event.target);
            },
            onStateChange: (event: any) => {
              if (!isMounted) return;
              setIsEmbedReady(true);
              syncPlayerTelemetry(event.target, event.data);
            },
            onError: (event: any) => {
              if (!isMounted) return;
              const code = typeof event?.data === 'number' ? event.data : undefined;
              // 101 / 150: uploader/age/region embed restriction; 100: removed/private; 2/5: invalid/html5
              const kind: EmbedErrorKind =
                code === 101 || code === 150 ? 'restricted' : 'unavailable';
              destroyPlayerInstance();
              setIsEmbedReady(true);
              setEmbedError({ code, kind });
            },
          },
        });
      } catch {
        // Fallback iframe remains visible
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.getElementById('youtube-iframe-api');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
      }

      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        if (isMounted) initPlayer();
      };
    }

    return () => {
      isMounted = false;
      destroyPlayerInstance();
    };
  }, [isPlaying, videoId, destroyPlayerInstance]);

  const watchOnYouTubeUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;

  return (
    <div
      className="rounded-2xl overflow-hidden border border-teal-100 bg-white shadow-md transition-all"
      data-video-id={videoId}
      data-player-state={embedError ? 'error' : isPlaying ? 'playing' : 'idle'}
    >
      <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
        {embedError ? (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#134E4A] to-[#0D2E32] text-white">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center mb-3 backdrop-blur-md">
              <AlertTriangle className="w-6 h-6 text-amber-300" />
            </div>
            <p className="text-sm sm:text-base font-bold text-white max-w-md">
              {embedError.kind === 'restricted'
                ? isTamil
                  ? 'இந்த வீடியோவை இங்கே உட்பொதித்து இயக்க அனுமதி இல்லை'
                  : 'Embedded playback is restricted for this video'
                : embedError.kind === 'timeout'
                ? isTamil
                  ? 'வீடியோவை ஏற்ற அதிக நேரம் ஆனது'
                  : 'Video player took too long to respond'
                : isTamil
                ? 'இந்த வீடியோ தற்போது கிடைக்கவில்லை'
                : 'This video is currently unavailable'}
            </p>
            <p className="text-xs text-teal-100/85 max-w-md mt-1.5 leading-relaxed">
              {isTamil
                ? 'பதிவேற்றியவர், வயது வரம்பு அல்லது பிராந்தியக் கட்டுப்பாடுகள் காரணமாக யூடியூப் இயக்கத்தைத் தடுத்திருக்கலாம். நேரடியாக யூடியூப்பில் பார்க்க கீழே கிளிக் செய்யவும்.'
                : 'YouTube or the video owner may restrict embedded playback due to sign-in, age, region, or availability settings. You can open it directly on YouTube or return to preview.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
              <a
                href={watchOnYouTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#20B2AA] hover:bg-[#199891] text-white text-xs font-bold shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{isTamil ? 'யூடியூப்பில் பார்க்க' : 'Watch on YouTube'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleResetToPreview}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold border border-white/25 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isTamil ? 'முன்னோட்டத்திற்குத் திரும்பு' : 'Back to Preview'}</span>
              </button>
            </div>
          </div>
        ) : isPlaying ? (
          <div ref={playerContainerRef} className="relative w-full h-full">
            {!isEmbedReady && (
              <div
                aria-live="polite"
                className="pointer-events-none absolute top-3 left-3 z-10 flex items-center"
              >
                <span className="px-3 py-1 rounded-full bg-black/55 text-white text-[11px] font-semibold backdrop-blur-sm border border-white/20">
                  {isTamil ? 'வீடியோ தயாராகிறது...' : 'Loading privacy-enhanced player...'}
                </span>
              </div>
            )}
            <div id={`yt-player-${videoId}`} className="w-full h-full">
              {/* Native privacy-enhanced fallback iframe before YT.Player hydrates or if blocked */}
              <iframe
                src={`${YOUTUBE_PRIVACY_HOST}/embed/${encodeURIComponent(
                  videoId
                )}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`}
                title={title}
                onLoad={() => setIsEmbedReady(true)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full group">
            {/* Thumbnail Image */}
            <Image
              src={thumbnailUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            {/* Liquid Glass Healthcare Scrim Overlay */}
            <div className="absolute inset-0 bg-[#134E4A]/80 backdrop-blur-[2px] flex flex-col justify-between p-3 sm:p-5 lg:p-6">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="mint" className="text-[10px] sm:text-xs">
                  {isTamil ? 'மருத்துவக் கல்வி வீடியோ' : 'Educational Clinical Video'}
                </Badge>
                {isLiveStream ? (
                  <span
                    data-testid="video-duration-badge"
                    className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-bold text-white bg-rose-600/90 backdrop-blur-sm px-2.5 py-0.5 sm:py-1 rounded-full tracking-wide"
                  >
                    <Radio className="w-3 h-3" />
                    <span>{isTamil ? 'நேரலை' : 'LIVE'}</span>
                  </span>
                ) : liveDuration ? (
                  <span
                    data-testid="video-duration-badge"
                    className="text-[11px] sm:text-xs font-mono font-semibold text-white/95 bg-black/50 backdrop-blur-sm px-2.5 py-0.5 sm:py-1 rounded-full tracking-wide"
                  >
                    {liveDuration}
                  </span>
                ) : (
                  <span
                    data-testid="video-duration-badge"
                    className="text-[11px] sm:text-xs font-medium text-white/75 bg-black/35 backdrop-blur-sm px-2.5 py-0.5 sm:py-1 rounded-full"
                  >
                    {isTamil ? 'நேரம் அறியப்படவில்லை' : 'Duration unavailable'}
                  </span>
                )}
              </div>

              {/* Play Button & Consent Trigger */}
              <div className="flex flex-col items-center justify-center my-auto text-center">
                <button
                  type="button"
                  onClick={handleStartPlay}
                  aria-label={isTamil ? `${title} வீடியோவை இயக்கவும்` : `Play video for ${title}`}
                  data-testid="video-play-button"
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white text-[#0D9488] flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-4 focus:ring-teal-400"
                >
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-[#0D9488] ml-0.5 sm:ml-1" />
                </button>
                <p className="text-xs sm:text-sm font-bold text-white mt-2 sm:mt-3 drop-shadow">
                  {isTamil ? 'வீடியோவை இயக்க கிளிக் செய்யவும்' : 'Click to Load & Watch Video'}
                </p>
                <p className="text-[10px] sm:text-[11px] text-teal-100/90 max-w-xs mt-0.5 sm:mt-1 line-clamp-2 sm:line-clamp-none">
                  {isTamil
                    ? 'தனியுரிமை அறிவிப்பு: நீங்கள் கிளிக் செய்யும் போது மட்டுமே யூடியூப் மீடியா ஸ்கிரிப்ட்டுகள் இயக்கப்படும். யூடியூப் தனது சேவையின் கீழ் குக்கீகளைப் பயன்படுத்தக்கூடும்.'
                    : 'Third-party media notice: Video player scripts are loaded only after clicking. YouTube may set cookies and collect usage data according to its privacy policy.'}
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-white/75 text-xs">
                <Volume2 className="w-3.5 h-3.5 text-teal-200" />
                <span>{isTamil ? 'ஆடியோ விளக்கம் சேர்க்கப்பட்டுள்ளது' : 'Audio commentary included'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer bar */}
      <div className="p-3.5 bg-teal-50/70 border-t border-teal-100 flex items-center justify-between gap-2 text-xs text-[#134E4A]">
        <div className="flex items-center gap-2 font-medium">
          <ShieldAlert className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>{isTamil ? 'கல்வி நோக்கம் மட்டுமே' : 'Patient Education Only'}</span>
        </div>
        <span className="text-slate-600 font-medium tabular-nums" data-testid="video-status-text">
          {embedError
            ? isTamil
              ? 'உட்பொதித்தல் வரம்பிடப்பட்டுள்ளது'
              : 'Embed restricted'
            : isPlaying
            ? isLiveStream
              ? isTamil
                ? 'நேரலை இயக்கம்'
                : 'Playing Live'
              : liveDuration
              ? `${isTamil ? 'வீடியோ இயக்கப்படுகிறது' : 'Playing'} · ${liveDuration}`
              : isTamil
              ? 'வீடியோ இயக்கப்படுகிறது'
              : 'Playing YouTube embed'
            : isTamil
            ? 'கிளிக் செய்ய காத்திருக்கிறது'
            : 'Click-to-load active'}
        </span>
      </div>
    </div>
  );
}
