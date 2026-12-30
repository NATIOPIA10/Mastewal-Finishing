import { useEffect, useState } from 'react';

const SPLASH_DURATION_MS = 3000;

export function IntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setVisible(false);
    }, SPLASH_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#0E0C0A] flex items-center justify-center px-6 animate-splash-overlay pointer-events-auto"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-splash-glow"
        style={{
          background:
            'radial-gradient(circle at center, rgba(226, 193, 148, 0.18) 0%, rgba(14, 12, 10, 0) 56%)',
        }}
      />

      <div className="relative flex flex-col items-center">
        <img
          src="/assets/aistudio/mastewal_logo_branded.png"
          alt="Mastewal Finishing"
          className="h-24 sm:h-32 md:h-36 w-auto object-contain animate-splash-logo will-change-transform"
        />
        <span className="mt-5 block h-[1.5px] w-28 sm:w-36 bg-gradient-to-r from-transparent via-[#E2C194] to-transparent origin-center animate-splash-line" />
      </div>
    </div>
  );
}
