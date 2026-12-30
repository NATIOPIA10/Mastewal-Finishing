import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnimationEvent } from 'react';

const LOGO_SRC = '/assets/aistudio/mastewal_logo_branded.png';
const IMAGE_WAIT_FALLBACK_MS = 900;
const SPLASH_SAFETY_TIMEOUT_MS = 2500;
const SKIP_FADE_MS = 280;

type SplashPhase = 'loading' | 'playing' | 'exiting' | 'done';

export function IntroSplash() {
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
  const prevOverflowRef = useRef('');

  const startPlayback = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setPhase((current) => (current === 'loading' ? 'playing' : current));
  }, []);

  const skipSplash = useCallback(() => {
    setPhase((current) => {
      if (current === 'done' || current === 'exiting') return current;
      return 'exiting';
    });
  }, []);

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

  // Safety timeout guarantees the splash always unmounts even if an animation event is skipped
  useEffect(() => {
    if (phase !== 'playing') return;

    const safety = window.setTimeout(() => {
      setPhase('done');
    }, SPLASH_SAFETY_TIMEOUT_MS);

    return () => window.clearTimeout(safety);
  }, [phase]);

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
      onAnimationEnd={handleOverlayAnimationEnd}
      className={`fixed inset-0 z-50 bg-[#0E0C0A] flex items-center justify-center px-6 select-none cursor-pointer transition-opacity duration-300 ease-out ${
        isPlaying
          ? 'animate-splash-overlay'
          : isExiting
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,193,148,0.22)_0%,rgba(226,193,148,0.06)_28%,rgba(14,12,10,0)_60%)] ${
          isPlaying ? 'animate-splash-glow' : 'opacity-0'
        }`}
      />

      <div className="relative flex flex-col items-center">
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
