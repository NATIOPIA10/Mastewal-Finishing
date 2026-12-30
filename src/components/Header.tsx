import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { useScrollProgress } from './Motion3D';

interface HeaderProps {
  onQuoteClick: () => void;
  revealed?: boolean;
}

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How We Work' },
  { href: '#progress', label: 'Progress' },
  { href: '#clients', label: 'Clients' },
] as const;

export function Header({ onQuoteClick, revealed = true }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['top', 'services', 'process', 'progress', 'clients'];
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveHref(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  const handleQuote = () => {
    setMobileOpen(false);
    onQuoteClick();
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,box-shadow,opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          revealed
            ? 'opacity-100 translate-y-0 delay-[900ms]'
            : 'opacity-0 -translate-y-4 delay-0'
        } ${
          scrolled || mobileOpen
            ? 'bg-[#181512]/92 sm:bg-[#181512]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.28)]'
            : 'bg-gradient-to-b from-[#181512]/80 sm:from-[#181512]/70 to-transparent border-b border-transparent'
        }`}
      >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 h-[68px] sm:h-20 flex items-center justify-between gap-3 sm:gap-8">
        <a
          href="#top"
          onClick={() => handleNavClick('#top')}
          className="inline-flex items-center shrink-0 group py-1"
          aria-label="Mastewal Finishing — Home"
        >
          <img
            src="/assets/aistudio/mastewal_logo_branded.png"
            alt="Mastewal Finishing — Building Beauty, Finishing Perfection"
            className="h-12 sm:h-16 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`block h-0.5 mt-0.5 rounded-full transition-all duration-300 origin-left ${
                    isActive
                      ? 'bg-[#E2C194] scale-x-100 opacity-100'
                      : 'bg-[#E2C194] scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuote}
            className="sm:hidden h-8 inline-flex items-center gap-1.5 px-3 text-[11px] font-medium text-[#181512] bg-[#E2C194] active:bg-[#d7b280] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(226,193,148,0.22)]"
          >
            <span>Get Quote</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleQuote}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#181512]/80 backdrop-blur-md hover:bg-[#E2C194] hover:text-[#181512] border border-white/15 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>Request Quote</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 text-white bg-white/[0.06] border border-white/12 hover:bg-white/12 rounded-full transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Subtle architectural scroll-depth hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#B98F59] via-[#E2C194] to-[#F3DEC0] transition-transform duration-75 origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#14110E]/98 backdrop-blur-2xl px-4 pt-2.5 pb-4 max-h-[calc(100dvh-70px)] overflow-y-auto animate-stage-in shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
        >
          <div className="space-y-1">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center justify-between h-11 px-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#E2C194]/12 text-[#E2C194] border border-[#E2C194]/25'
                      : 'text-white/88 border border-transparent active:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-[#E2C194]' : 'text-[#E2C194]/60'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[14px] font-medium truncate">{link.label}</span>
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                      isActive ? 'opacity-100 text-[#E2C194]' : 'opacity-35'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-3 pt-3 border-t border-white/10 space-y-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuote}
                className="flex-1 h-9 inline-flex items-center justify-center gap-1.5 px-4 text-[12px] font-medium text-[#181512] bg-[#E2C194] active:bg-[#d7b280] rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <a
                href="tel:+251911248610"
                className="h-9 inline-flex items-center justify-center gap-1.5 px-4 text-[12px] font-medium text-white/90 bg-white/[0.05] border border-white/14 active:border-[#E2C194] rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3 h-3 text-[#E2C194]" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>

            <p className="text-center font-mono text-[10.5px] text-white/45">
              +251 911 248 610 · Bole, Addis Ababa
            </p>
          </div>
        </nav>
      )}
    </header>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 z-30 bg-black/55 backdrop-blur-[2px]"
        />
      )}
    </>
  );
}
