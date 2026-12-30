import { useEffect, useState } from 'react';
import { ArrowRight, Award, Home, Play, ShieldCheck } from 'lucide-react';
import { MEDIA } from '../data/siteData';
import { TiltCard } from './Motion3D';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onQuoteClick: () => void;
  revealed?: boolean;
}

interface HeroSlide {
  id: string;
  image: string;
  mobileImage: string;
  alt: string;
  kicker: string;
  lineOne: string;
  accentWord: string;
  lineThree: string;
  description: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'living',
    image: MEDIA.heroLiving,
    mobileImage: MEDIA.heroMobileLiving,
    alt: 'Finished contemporary living room in Addis Ababa featuring coffered gypsum ceiling with recessed LED cove lighting and limestone porcelain flooring',
    kicker: 'Addis Ababa · Home Finishing',
    lineOne: 'Spaces That',
    accentWord: 'Transform',
    lineThree: 'Into Homes',
    description:
      'Turnkey finishing for houses, apartments, and condominiums across Ethiopia—with transparent quotes and weekly site photos for clients abroad.',
    caption: 'Bole Bulbula 3-Bed Condominium · 112 m²',
  },
  {
    id: 'kitchen',
    image: MEDIA.kitchenCabinets,
    mobileImage: MEDIA.heroMobileKitchen,
    alt: 'Newly completed modern kitchen cabinetry with matte taupe upper cabinets, warm oak lower drawers, and dark granite countertop',
    kicker: 'Custom Cabinetry · Joinery',
    lineOne: 'Kitchens Built',
    accentWord: 'Precisely',
    lineThree: 'For Daily Life',
    description:
      'Moisture-resistant cabinetry, soft-close hardware, and honed granite countertops fabricated from approved shop drawings before installation.',
    caption: 'Custom Taupe & Oak Kitchen · 2–4 Weeks',
  },
  {
    id: 'bathroom',
    image: MEDIA.bathroomFinish,
    mobileImage: MEDIA.heroMobileBathroom,
    alt: 'Modern stone-look porcelain bathroom with frameless walk-in glass shower and floating walnut vanity',
    kicker: 'Wet Areas · Sanitaryware',
    lineOne: 'Bathrooms With',
    accentWord: 'Lasting',
    lineThree: 'Craftsmanship',
    description:
      'Laser-leveled porcelain tiling, flood-tested waterproofing, frameless glass enclosures, and clean gypsum ceilings engineered to prevent leaks.',
    caption: 'Ayat Villa Master En-Suite · Flood-Tested',
  },
  {
    id: 'villa',
    image: MEDIA.villaInterior,
    mobileImage: MEDIA.heroMobileVilla,
    alt: 'Move-in ready dining room and hallway inside a newly finished G+2 Ethiopian villa with oak plank flooring and hardwood doors',
    kicker: 'Diaspora Ready · Turnkey',
    lineOne: 'Finished Homes',
    accentWord: 'Managed',
    lineThree: 'From Abroad',
    description:
      'One dedicated site supervisor coordinates gypsum, painting, flooring, doors, electrical, and plumbing with Friday video progress reports.',
    caption: 'Ayat Zone 5 G+2 Villa · 265 m²',
  },
];

const HERO_STATS = [
  {
    icon: Home,
    value: '140+',
    label: 'Completed Homes',
  },
  {
    icon: Award,
    value: '8',
    label: 'In-House Trades',
  },
  {
    icon: ShieldCheck,
    value: '12 Months',
    label: 'Workmanship Warranty',
  },
] as const;

export function Hero({ onQuoteClick, revealed = true }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSlideChanged, setHasSlideChanged] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 900);
          setScrollOffset(y);
          rafId = 0;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setHasSlideChanged(true);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const slide = HERO_SLIDES[activeIndex];

  const parallaxY = scrollOffset * 0.16;
  const parallaxScale = 1 + scrollOffset * 0.00018;

  return (
    <section
      id="top"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[100svh] w-full flex overflow-hidden bg-[#181512]"
    >
      {/* Left / primary 3D parallax architectural vista */}
      <div className="relative flex-1 flex flex-col justify-between overflow-hidden min-w-0">
        <div
          className={`absolute inset-0 will-change-[transform,filter] transition-[transform,filter] duration-[2400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? 'scale-100 brightness-100 delay-[80ms]' : 'scale-[1.1] brightness-[0.82]'
          }`}
        >
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(0, ${parallaxY.toFixed(1)}px, 0) scale(${parallaxScale.toFixed(4)})`,
            }}
          >
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  mobileSrc={item.mobileImage}
                  alt={item.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover object-center ${isActive ? 'animate-hero-zoom' : ''}`}
                />
              </div>
            );
          })}
          </div>
        </div>

        {/* Multi-layer warm espresso-taupe directional scrim */}
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#14110E]/88 via-[#1E1914]/56 to-[#14110E]/20" />
        <div className="absolute inset-0 sm:hidden bg-gradient-to-b from-[#14110E]/74 via-transparent to-[#14110E]/84" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#14110E]/80 via-[#14110E]/30 to-transparent" />

        {/* Main editorial hero content choreographed right through the curtain opening */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-[88px] sm:pt-32 lg:pt-36 pb-4 sm:pb-10 flex-1 flex flex-col justify-between sm:justify-center">
          <div
            key={slide.id}
            className={`max-w-xl flex-1 sm:flex-none flex flex-col justify-between sm:block ${
              hasSlideChanged ? 'animate-hero-text' : ''
            }`}
          >
            <div>
              <div
                className={`inline-flex items-center px-2.5 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full bg-white/12 backdrop-blur-xl border border-white/18 text-[10px] sm:text-xs font-medium text-white/90 mb-3 sm:mb-6 shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed
                    ? 'opacity-100 translate-y-0 delay-[480ms]'
                    : 'opacity-0 translate-y-4 delay-0'
                }`}
              >
                {slide.kicker}
              </div>

              <h1 className="font-display text-[1.95rem] sm:text-[clamp(2.7rem,5.2vw,4.7rem)] leading-[1.06] sm:leading-[1.03] tracking-[-0.025em] text-white font-normal drop-shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
                <span
                  className={`block transition-[opacity,transform] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed
                      ? 'opacity-100 translate-y-0 delay-[620ms]'
                      : 'opacity-0 translate-y-7 delay-0'
                  }`}
                >
                  {slide.lineOne}
                </span>
                <span
                  className={`block text-[#E2C194] transition-[opacity,transform] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed
                      ? 'opacity-100 translate-y-0 delay-[780ms]'
                      : 'opacity-0 translate-y-7 delay-0'
                  }`}
                >
                  {slide.accentWord}
                </span>
                <span
                  className={`block transition-[opacity,transform] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed
                      ? 'opacity-100 translate-y-0 delay-[940ms]'
                      : 'opacity-0 translate-y-7 delay-0'
                  }`}
                >
                  {slide.lineThree}
                </span>
              </h1>

              <p
                className={`mt-3 sm:mt-6 text-[13px] sm:text-[17px] leading-[1.52] sm:leading-[1.6] text-white/85 max-w-[300px] sm:max-w-md transition-[opacity,transform] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed
                    ? 'opacity-100 translate-y-0 delay-[1080ms]'
                    : 'opacity-0 translate-y-5 delay-0'
                }`}
              >
                {slide.description}
              </p>
            </div>

            <div
              className={`mt-6 sm:mt-8 flex flex-row flex-wrap items-center justify-between sm:justify-start gap-2.5 sm:gap-5 transition-[opacity,transform] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed
                  ? 'opacity-100 translate-y-0 delay-[1220ms]'
                  : 'opacity-0 translate-y-5 delay-0'
              }`}
            >
              <button
                type="button"
                onClick={onQuoteClick}
                className="w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-4 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-sm font-medium text-[#181512] sm:text-white bg-[#E2C194] sm:bg-[#181512]/85 sm:backdrop-blur-md hover:bg-[#E2C194] hover:text-[#181512] border border-[#E2C194] sm:border-white/18 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_14px_34px_rgba(0,0,0,0.35)] group"
              >
                <span>Explore Quote Options</span>
                <ArrowRight
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#progress"
                className="w-auto inline-flex items-center justify-center gap-2 sm:gap-3 py-1 sm:py-0 text-xs sm:text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 group"
              >
                <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/16 backdrop-blur-xl border border-white/25 flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:bg-[#E2C194]/25 group-hover:border-[#E2C194]">
                  <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-white ml-0.5" aria-hidden="true" />
                </span>
                <span>See Progress</span><span className="hidden sm:inline"> Photos</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: 3D tilted frosted glass stats card + slide indicators */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pb-5 sm:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
          <div
            className={`w-full sm:w-auto transition-[opacity,transform] duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? 'opacity-100 translate-y-0 scale-100 delay-[1280ms]'
                : 'opacity-0 translate-y-6 scale-[0.96] delay-0'
            }`}
          >
            <TiltCard
              maxTilt={5}
              glareOpacity={0.14}
              className="rounded-2xl architectural-shadow w-full sm:w-auto sm:min-w-[420px]"
            >
              <div className="inline-grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-[#261F19]/68 sm:bg-[#261F19]/60 backdrop-blur-xl border border-white/18 overflow-hidden w-full">
                {HERO_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="px-1.5 sm:px-6 py-2.5 sm:py-5 flex flex-col items-center text-center"
                    >
                      <Icon
                        className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#E2C194] stroke-[1.6] mb-1 sm:mb-2"
                        aria-hidden="true"
                      />
                      <p className="font-display text-[15px] sm:text-2xl font-medium text-white tabular-nums leading-none">
                        {stat.value}
                      </p>
                      <p className="mt-1 sm:mt-1.5 text-[9.5px] sm:text-xs text-white/75 leading-tight">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </TiltCard>
          </div>

          <div
            className={`flex flex-col items-center sm:items-end gap-1.5 sm:gap-2 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? 'opacity-100 translate-y-0 delay-[1440ms]'
                : 'opacity-0 translate-y-4 delay-0'
            }`}
          >
            <p className="sm:hidden text-[10px] text-white/75 font-medium text-center truncate max-w-full">
              {slide.caption}
            </p>

            <div
              className="flex items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-black/35 sm:bg-black/30 backdrop-blur-md border border-white/10"
              role="tablist"
              aria-label="Hero showcase slides"
            >
              {HERO_SLIDES.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-label={`Show slide ${idx + 1}: ${item.caption}`}
                    onClick={() => {
                      setHasSlideChanged(true);
                      setActiveIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-8 bg-[#E2C194]' : 'w-2 bg-white/55 hover:bg-white/90'
                    }`}
                  />
                );
              })}
            </div>

            <p className="hidden sm:block text-xs text-white/80 font-medium whitespace-nowrap">
              {slide.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
