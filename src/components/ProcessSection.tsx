import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { Reveal3D, TiltCard } from './Motion3D';

interface ProcessSectionProps {
  onQuoteClick: () => void;
}

export function ProcessSection({ onQuoteClick }: ProcessSectionProps) {
  const [openStep, setOpenStep] = useState<string>(PROCESS_STEPS[0].number);

  const toggleStep = (stepNumber: string) => {
    setOpenStep((prev) => (prev === stepNumber ? '' : stepNumber));
  };

  return (
    <section
      id="process"
      className="py-12 sm:py-20 lg:py-28 bg-[#F4EFE8] text-[#1C1916] border-b border-[#DFD7CC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal3D className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-8 items-end mb-6 sm:mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm text-[#8C6739] font-medium mb-1.5 sm:mb-3">How We Work</p>
            <h2 className="font-display text-[1.75rem] sm:text-[clamp(2rem,3.3vw,3rem)] leading-[1.12] tracking-[-0.02em] text-[#1C1916] font-normal">
              A structured six-step process built for{' '}
              <span className="text-[#8C6739]">peace of mind</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[13.5px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#5C544B]">
              Every milestone is documented, priced upfront, and approved before the
              next trade steps onto the floor—so you can oversee the work comfortably
              from Addis Ababa or abroad.
            </p>
          </div>
        </Reveal3D>

        {/* Mobile-only compact interactive vertical timeline (title-first, tap to expand) */}
        <div className="md:hidden relative">
          <div
            aria-hidden="true"
            className="absolute left-[15px] top-4 bottom-4 w-[1.5px] bg-[#D6CCB9]"
          />

          <div className="space-y-2.5">
            {PROCESS_STEPS.map((step) => {
              const isOpen = openStep === step.number;
              return (
                <div key={`mobile-step-${step.number}`} className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-3.5 w-8 h-8 rounded-full font-mono text-[11px] font-medium tabular-nums flex items-center justify-center border transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#1C1916] border-[#1C1916] text-[#E2C194] shadow-[0_6px_16px_rgba(28,25,22,0.22)]'
                        : 'bg-[#FAF7F2] border-[#C9BEA9] text-[#8C6739]'
                    }`}
                  >
                    {step.number}
                  </span>

                  <div
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'bg-[#FAF7F2] border-[#C9BEA9] architectural-shadow-light'
                        : 'bg-[#FAF7F2]/75 border-[#DFD7CC]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleStep(step.number)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <span className="font-display text-[15.5px] font-medium text-[#1C1916] leading-snug">
                        {step.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C6739] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 space-y-3">
                          <p className="text-[13px] leading-[1.58] text-[#5C544B]">
                            {step.description}
                          </p>
                          <div className="pt-2.5 border-t border-[#DFD7CC]">
                            <p className="text-[11.5px] leading-relaxed text-[#5C544B]">
                              <span className="font-medium text-[#1C1916]">
                                Remote oversight:{' '}
                              </span>
                              {step.remoteNote}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop 3x2 tilt cards grid (unchanged) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch perspective-scene">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal3D
              key={step.number}
              delay={(idx % 3) * 70}
              distance={26}
              rotateX={5}
              className="h-full"
            >
              <TiltCard
                maxTilt={5}
                glareOpacity={0.12}
                className="h-full rounded-2xl border border-[#DFD7CC] bg-[#FAF7F2] architectural-shadow-light"
              >
                <div className="p-7 lg:p-8 flex flex-col justify-between gap-6 h-full">
                  <div>
                    <p className="font-mono text-sm font-medium text-[#8C6739] tabular-nums mb-4">
                      Step {step.number}
                    </p>
                    <h3 className="font-display text-xl font-medium text-[#1C1916] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#5C544B]">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DFD7CC]">
                    <p className="text-xs leading-relaxed text-[#5C544B]">
                      <span className="font-medium text-[#1C1916]">Remote oversight: </span>
                      {step.remoteNote}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>

        <Reveal3D
          delay={100}
          className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4 pt-5 sm:pt-6 border-t border-[#DFD7CC]"
        >
          <p className="text-[12.5px] sm:text-sm text-[#5C544B] leading-relaxed">
            Managing a house or condominium from the US, Europe, or the Middle East? Ask
            for a dedicated WhatsApp progress group.
          </p>
          <button
            type="button"
            onClick={onQuoteClick}
            className="w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white bg-[#1C1916] hover:bg-[#312B25] transition-all duration-200 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer group"
          >
            <span>Book an initial site visit</span>
            <ArrowRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </Reveal3D>
      </div>
    </section>
  );
}
