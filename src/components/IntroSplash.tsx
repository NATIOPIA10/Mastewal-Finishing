import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnimationEvent } from 'react';

const LOGO_SRC = '/assets/aistudio/mastewal_logo_branded.png';
const IMAGE_WAIT_FALLBACK_MS = 900;
const SPLASH_SAFETY_TIMEOUT_MS = 4000;
const REVEAL_TRIGGER_MS = 1220;
const SKIP_FADE_MS = 620;

type SplashPhase = 'loading' | 'playing' | 'exiting' | 'done';

interface IntroSplashProps {
  onRevealStart?: () => void;
}

export function IntroSplash({ onRevealStart }: IntroSplashProps) {
  const [phase, setPhase] = useState<SplashPhase>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'loading';
  });

  const imgRef = useRef<HTMLImageElement | null>(null);
  const startedRef = useRef(false);
  const revealedRef = useRef(false);
  const prevOverflowRef = useRef('');

  const notifyReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    onRevealStart?.();
  }, [onRevealStart]);

  useEffect(() => {
    if (phase === 'done') {
      notifyReveal();
    }
  }, [phase, notifyReveal]);

  const startPlayback = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setPhase((current) => (current === 'loading' ? 'playing' : current));
  }, []);

  const skipSplash = useCallback(() => {
    notifyReveal();
    setPhase((current) => {
      if (current === 'done' || current === 'exiting') return current;
      return 'exiting';
    });
  }, [notifyReveal]);

  // Lock body scroll only while splash is covering the viewport
  useEffect(() => {
    if (phase === 'done') return;

    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflowRef.current;
    };
  }, [phase === 'done']);

  // Gate the animation start until the logo image is decoded so users never miss the entrance
  useEffect(() => {
    if (phase !== 'loading') return;

    let cancelled = false;
    const img = imgRef.current;

    const trigger = () => {
      if (cancelled) return;
      window.requestAnimationFrame(() => {
        if (!cancelled) startPlayback();
      });
    };

    const fallbackTimer = window.setTimeout(trigger, IMAGE_WAIT_FALLBACK_MS);

    if (img && img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(trigger, trigger);
      } else {
        trigger();
      }
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [phase, startPlayback]);

  // Coordinate hero reveal right as the logo begins softening and the veil opens
  useEffect(() => {
    if (phase !== 'playing') return;

    const revealTimer = window.setTimeout(notifyReveal, REVEAL_TRIGGER_MS);
    const safety = window.setTimeout(() => {
      notifyReveal();
      setPhase('done');
    }, SPLASH_SAFETY_TIMEOUT_MS);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(safety);
    };
  }, [phase, notifyReveal]);

  // Fast exit after user clicks/taps or presses Escape
  useEffect(() => {
    if (phase !== 'exiting') return;

    const exitTimer = window.setTimeout(() => {
      setPhase('done');
    }, SKIP_FADE_MS);

    return () => window.clearTimeout(exitTimer);
  }, [phase]);

  // Allow Escape key to dismiss early
  useEffect(() => {
    if (phase === 'done') return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        skipSplash();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, skipSplash]);

  const handleImageReady = () => {
    const img = imgRef.current;
    if (img && typeof img.decode === 'function') {
      img.decode().then(startPlayback, startPlayback);
    } else {
      startPlayback();
    }
  };

  const handleOverlayAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && phase === 'playing') {
      setPhase('done');
    }
  };

  if (phase === 'done') return null;

  const isPlaying = phase === 'playing';
  const isExiting = phase === 'exiting';

  return (
    <div
      role="presentation"
      onClick={skipSplash}
      className={`fixed inset-0 z-50 flex items-center justify-center px-6 select-none cursor-pointer overflow-hidden ${
        isExiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Left pleated curtain gathering toward the top-left track */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -left-16 w-[calc(50.6%+4rem)] origin-top-left curtain-fabric-left will-change-transform transition-transform duration-[480ms] ease-[cubic-bezier(0.55,0.04,0.18,1)] ${
          isPlaying
            ? 'animate-splash-curtain-left'
            : isExiting
              ? '-translate-x-full scale-x-[0.2]'
              : 'translate-x-0 scale-x-100'
        }`}
      >
        {/* Deepening vertical pleat shadows as the fabric compresses */}
        <span
          className={`absolute inset-0 curtain-fold-depth opacity-25 will-change-[opacity] ${
            isPlaying ? 'animate-splash-curtain-fold' : ''
          }`}
        />
        {/* Soft cast shadow sweeping right across the hero behind the curtain edge */}
        <span
          className={`absolute inset-y-0 left-full w-24 sm:w-40 md:w-48 bg-gradient-to-r from-black/85 via-black/42 to-transparent will-change-[opacity] ${
            isPlaying ? 'opacity-0 animate-splash-split-shadow' : 'opacity-0'
          }`}
        />
        {/* Soft edge darkening along the stitched inner hem */}
        <span
          className={`absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-black/55 to-transparent will-change-[opacity] ${
            isPlaying ? 'opacity-0 animate-splash-split-shadow' : 'opacity-0'
          }`}
        />
        {/* Fine warm champagne trim along the inner curtain hem */}
        <span
          className={`absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#E2C194]/70 to-transparent will-change-[opacity] ${
            isPlaying ? 'animate-splash-seam' : 'opacity-0'
          }`}
        />
      </div>

      {/* Right pleated curtain gathering toward the top-right track */}
      <div
        aria-hidden="true"
        onAnimationEnd={handleOverlayAnimationEnd}
        className={`pointer-events-none absolute inset-y-0 -right-16 w-[calc(50.6%+4rem)] origin-top-right curtain-fabric-right will-change-transform transition-transform duration-[480ms] ease-[cubic-bezier(0.55,0.04,0.18,1)] ${
          isPlaying
            ? 'animate-splash-curtain-right'
            : isExiting
              ? 'translate-x-full scale-x-[0.2]'
              : 'translate-x-0 scale-x-100'
        }`}
      >
        {/* Deepening vertical pleat shadows as the fabric compresses */}
        <span
          className={`absolute inset-0 curtain-fold-depth opacity-25 will-change-[opacity] ${
            isPlaying ? 'animate-splash-curtain-fold' : ''
          }`}
        />
        {/* Soft cast shadow sweeping left across the hero behind the curtain edge */}
        <span
          className={`absolute inset-y-0 right-full w-24 sm:w-40 md:w-48 bg-gradient-to-l from-black/85 via-black/42 to-transparent will-change-[opacity] ${
            isPlaying ? 'opacity-0 animate-splash-split-shadow' : 'opacity-0'
          }`}
        />
        {/* Soft edge darkening along the stitched inner hem */}
        <span
          className={`absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-black/55 to-transparent will-change-[opacity] ${
            isPlaying ? 'opacity-0 animate-splash-split-shadow' : 'opacity-0'
          }`}
        />
        {/* Fine warm champagne trim along the inner curtain hem */}
        <span
          className={`absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#E2C194]/70 to-transparent will-change-[opacity] ${
            isPlaying ? 'animate-splash-seam' : 'opacity-0'
          }`}
        />
      </div>

      {/* Subtle warm champagne center seam right as the curtains unlock */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-[#E2C194]/90 to-transparent origin-center ${
          isPlaying ? 'animate-splash-seam' : 'opacity-0'
        }`}
      />

      {/* Ambient radial champagne glow behind the logo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,193,148,0.22)_0%,rgba(226,193,148,0.06)_28%,rgba(14,12,10,0)_60%)] ${
          isPlaying ? 'animate-splash-glow' : 'opacity-0'
        }`}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`relative will-change-transform ${
            isPlaying
              ? 'animate-splash-logo'
              : isExiting
                ? 'opacity-0 scale-105 transition-all duration-300 ease-out'
                : 'opacity-0'
          }`}
        >
          <img
            ref={imgRef}
            src={LOGO_SRC}
            alt="Mastewal Finishing"
            decoding="sync"
            onLoad={handleImageReady}
            onError={startPlayback}
            className="block w-[min(74vw,480px)] max-h-[48vh] aspect-[1215/906] h-auto object-contain"
          />

          {/* Pre-filtered bold logo layer crossfaded via opacity only during zoom-in */}
          {isPlaying && (
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-contain splash-logo-bold-filter animate-splash-bold will-change-[opacity]"
            />
          )}

          {/* Soft champagne light sweep masked strictly to the opaque logo strokes */}
          {isPlaying && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden splash-logo-mask"
            >
              <div className="h-full w-full bg-gradient-to-r from-transparent via-[#FFF6E5]/85 to-transparent animate-splash-sheen" />
            </div>
          )}
        </div>

        <span
          aria-hidden="true"
          className={`mt-8 sm:mt-10 block h-[1.5px] w-48 sm:w-64 md:w-72 bg-gradient-to-r from-transparent via-[#E2C194] to-transparent origin-center ${
            isPlaying ? 'animate-splash-line' : 'opacity-0 scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}
