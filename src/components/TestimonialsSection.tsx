import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import { Reveal3D, TiltCard } from './Motion3D';

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const activeItem = TESTIMONIALS[activeIdx] ?? TESTIMONIALS[0];

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="clients"
      className="py-10 sm:py-20 lg:py-24 bg-[#F4EFE8] text-[#1C1916] border-b border-[#DFD7CC] overflow-x-clip"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal3D className="mb-5 sm:mb-12">
          <p className="text-[11px] sm:text-sm text-[#8C6739] font-medium mb-1 sm:mb-3">
            Homeowner Accounts
          </p>
          <h2 className="font-display text-[1.5rem] sm:text-[clamp(1.85rem,2.8vw,2.55rem)] leading-[1.16] tracking-[-0.02em] text-[#1C1916] font-normal max-w-2xl">
            Trusted by families in Addis Ababa and clients managing from{' '}
            <span className="text-[#8C6739]">abroad</span>.
          </h2>
        </Reveal3D>

        {/* Mobile-only compact interactive testimonial card reader */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-2.5">
            <p className="font-mono text-[10.5px] text-[#8C6739] tabular-nums">
              {String(activeIdx + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              <span className="text-[#5C544B] ml-2">Client Stories</span>
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous homeowner account"
                className="w-7 h-7 rounded-full border border-[#CFC4B2] bg-[#FAF7F2] text-[#1C1916] flex items-center justify-center active:bg-[#1C1916] active:text-[#E2C194] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next homeowner account"
                className="w-7 h-7 rounded-full border border-[#CFC4B2] bg-[#FAF7F2] text-[#1C1916] flex items-center justify-center active:bg-[#1C1916] active:text-[#E2C194] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            key={activeItem.author}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = touchStartX.current - endX;
              if (Math.abs(delta) > 42) {
                if (delta > 0) goNext();
                else goPrev();
              }
              touchStartX.current = null;
            }}
            className="min-h-[194px] flex flex-col justify-between rounded-xl border border-[#DFD7CC] bg-[#FAF7F2] p-4 architectural-shadow-light animate-stage-in"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <Quote
                  className="w-4 h-4 text-[#B98F59] stroke-[1.75] shrink-0 opacity-85"
                  aria-hidden="true"
                />
                <p className="text-[10px] font-mono text-[#8C6739] truncate">
                  {activeItem.projectRef}
                </p>
              </div>

              <blockquote className="text-[13px] leading-[1.58] text-[#1C1916]">
                “{activeItem.quote}”
              </blockquote>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E4DCD1] flex items-center gap-2.5">
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-[#1C1916] text-[#E2C194] font-display text-[11px] font-medium flex items-center justify-center shrink-0"
              >
                {getInitials(activeItem.author)}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[#1C1916] leading-tight truncate">
                  {activeItem.author}
                </p>
                <p className="text-[11px] text-[#5C544B] truncate mt-0.5">
                  {activeItem.roleLocation}
                </p>
              </div>
            </div>
          </div>

          <div
            className="mt-3 flex items-center justify-center gap-1.5"
            role="tablist"
            aria-label="Select homeowner account"
          >
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={`client-dot-${item.author}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-label={`Read story from ${item.author}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-5 bg-[#1C1916]' : 'w-1.5 bg-[#C8BCA9]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop 3-column grid (unchanged) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch perspective-scene">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal3D key={item.author} delay={idx * 80} distance={26} rotateX={5} className="h-full">
              <TiltCard
                maxTilt={5}
                glareOpacity={0.12}
                className="h-full rounded-2xl border border-[#DFD7CC] bg-[#FAF7F2] architectural-shadow-light"
              >
                <figure className="flex flex-col justify-between gap-6 p-7 lg:p-8 h-full">
                  <blockquote className="text-[15px] leading-[1.7] text-[#1C1916]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="space-y-0.5 text-sm pt-4 border-t border-[#DFD7CC]">
                    <p className="font-medium text-[#1C1916]">{item.author}</p>
                    <p className="text-[#5C544B]">{item.roleLocation}</p>
                    <p className="text-xs font-mono text-[#8C6739] pt-1">
                      {item.projectRef}
                    </p>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
