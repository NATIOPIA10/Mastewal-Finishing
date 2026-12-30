import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Plus, X } from 'lucide-react';
import { SERVICE_SHOWCASE, SERVICES } from '../data/siteData';
import { Reveal3D, TiltCard } from './Motion3D';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  selectedServices: string[];
  onToggleServiceAndJump: (serviceId: string) => void;
}

const MOBILE_CARD_SHAPES = [
  'rounded-tl-[32px] rounded-tr-[8px] rounded-br-[32px] rounded-bl-[8px]',
  'rounded-t-[40px] rounded-b-[8px]',
  'rounded-tl-[8px] rounded-tr-[38px] rounded-br-[8px] rounded-bl-[38px]',
  'rounded-tl-[36px] rounded-tr-[14px] rounded-br-[36px] rounded-bl-[36px]',
  'rounded-tl-[8px] rounded-tr-[40px] rounded-br-[8px] rounded-bl-[8px]',
  'rounded-tl-[34px] rounded-tr-[34px] rounded-br-[34px] rounded-bl-[8px]',
] as const;

const MOBILE_CATEGORY_LABELS: Record<string, string> = {
  gypsum: 'GYPSUM',
  painting: 'PAINTING',
  tiling: 'TILING & FLOORS',
  'doors-windows': 'DOORS & GLASS',
  kitchen: 'KITCHENS',
  bathrooms: 'BATHROOMS',
};

export function ServicesSection({
  selectedServices,
  onToggleServiceAndJump,
}: ServicesSectionProps) {
  const [detailServiceId, setDetailServiceId] = useState<string | null>(null);

  const detailService = detailServiceId
    ? SERVICES.find((s) => s.id === detailServiceId) ?? null
    : null;
  const detailShowcase = detailServiceId
    ? SERVICE_SHOWCASE.find((item) => item.serviceId === detailServiceId) ?? null
    : null;
  const isDetailSelected = detailService ? selectedServices.includes(detailService.id) : false;

  useEffect(() => {
    if (!detailServiceId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDetailServiceId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailServiceId]);

  return (
    <section
      id="services"
      className="py-12 sm:py-20 lg:py-28 bg-[#181512] text-[#F6F2EC] border-b border-white/10 overflow-x-clip"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <Reveal3D className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-end mb-7 sm:mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm text-[#E2C194] mb-2 sm:mb-3">Scope of Work</p>
            <h2 className="font-display text-[1.85rem] sm:text-[clamp(2rem,3.3vw,3rem)] leading-[1.12] tracking-[-0.02em] text-white font-normal">
              Every finishing trade handled under{' '}
              <span className="text-[#E2C194]">one roof</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] sm:text-base leading-[1.6] sm:leading-[1.65] text-white/75">
              Whether you received a bare condominium slab from a developer or need a
              kitchen and bathroom upgraded, our dedicated crews sequence each trade in
              order to avoid rework, leaks, and cracked finishes.
            </p>
          </div>
        </Reveal3D>

        {/* Mobile-only compact 2-column sculptural corner-masked grid (opens popup on tap) */}
        <div className="md:hidden grid grid-cols-2 gap-x-3 gap-y-5 mb-8">
          {SERVICE_SHOWCASE.map((item, idx) => {
            const isSelected = selectedServices.includes(item.serviceId);
            const shapeClass = MOBILE_CARD_SHAPES[idx % MOBILE_CARD_SHAPES.length];
            const categoryLabel = MOBILE_CATEGORY_LABELS[item.serviceId] ?? 'FINISHING';

            return (
              <Reveal3D
                key={`mobile-${item.id}`}
                delay={(idx % 2) * 50}
                distance={16}
                rotateX={3}
              >
                <button
                  type="button"
                  onClick={() => setDetailServiceId(item.serviceId)}
                  className="w-full text-left flex flex-col cursor-pointer group focus-visible:outline-none"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden bg-[#221E1A] ${shapeClass} transition-transform duration-300 group-active:scale-[0.98]`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-between gap-1.5">
                    <p className="font-mono text-[9px] tracking-[0.06em] uppercase text-[#E2C194] truncate tabular-nums">
                      <span className="mr-1">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{categoryLabel}</span>
                    </p>
                    {isSelected ? (
                      <Check
                        className="w-3 h-3 text-[#E2C194] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowUpRight
                        className="w-3 h-3 text-white/45 group-hover:text-[#E2C194] transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3 className="mt-1 font-display text-[12.5px] leading-[1.25] font-normal text-white/95 group-hover:text-white">
                    {item.title}
                  </h3>
                </button>
              </Reveal3D>
            );
          })}
        </div>

        {/* Desktop balanced 3x2 edge-to-edge architectural service gallery (unchanged) */}
        <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 mb-20 items-stretch perspective-scene">
          {SERVICE_SHOWCASE.map((item, idx) => {
            const isSelected = selectedServices.includes(item.serviceId);
            const matchedService = SERVICES.find((s) => s.id === item.serviceId);

            return (
              <Reveal3D
                key={item.id}
                delay={(idx % 3) * 80}
                distance={30}
                rotateX={5}
                className="h-full"
              >
                <TiltCard
                  maxTilt={5}
                  glareOpacity={0.16}
                  className="h-full rounded-2xl overflow-hidden architectural-shadow border border-white/12 bg-[#221E1A]"
                >
                  <article className="relative aspect-[4/3] w-full h-full overflow-hidden group">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />

                    {/* Crisp top & bottom gradient scrims for effortless text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/90 via-[#120F0D]/20 to-[#120F0D]/25" />
                    <div className="absolute inset-0 bg-[#120F0D]/35 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300" />

                    {/* Top index & duration hairline */}
                    <div className="absolute inset-x-0 top-0 px-5 pt-4 flex items-center justify-between text-xs font-mono text-white/85 tabular-nums">
                      <span className="text-[#E2C194]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {matchedService && (
                        <span>{matchedService.typicalDuration}</span>
                      )}
                    </div>

                    {/* Flush bottom caption that smoothly expands on hover without leaving resting gaps */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end">
                      <h3 className="font-display text-xl sm:text-2xl font-normal text-white leading-snug drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed">
                        {item.subtitle}
                      </p>

                      <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <div className="overflow-hidden">
                          <div className="pt-4 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => onToggleServiceAndJump(item.serviceId)}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#E2C194] border-[#E2C194] text-[#181512]'
                                  : 'bg-white/15 border-white/35 text-white hover:bg-[#E2C194] hover:text-[#181512] hover:border-[#E2C194]'
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Added to quote</span>
                                </>
                              ) : (
                                <span>Include in quote</span>
                              )}
                            </button>

                            {matchedService && (
                              <span className="text-[11px] text-white/75 truncate">
                                {matchedService.scopeDetails.split('·')[0]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal3D>
            );
          })}
        </div>

        {/* Mobile-only compact title-only services list (tap any item to explore details in popup) */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[11px] font-mono text-[#E2C194] uppercase tracking-[0.06em]">
              All 8 Services
            </p>
            <p className="text-[10.5px] text-white/50">Tap to explore details</p>
          </div>
          <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-white/[0.03] overflow-hidden">
            {SERVICES.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <button
                  key={`mobile-row-${service.id}`}
                  type="button"
                  onClick={() => setDetailServiceId(service.id)}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left active:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[11px] text-[#E2C194] tabular-nums shrink-0 w-5">
                      {service.index}
                    </span>
                    <span className="font-display text-[14.5px] font-normal text-white truncate">
                      {service.title}
                    </span>
                  </span>

                  <span className="flex items-center gap-1.5 shrink-0">
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-[#E2C194] text-[#181512] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-white/40" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop clean numbered editorial list of all 8 services (unchanged) */}
        <div className="hidden md:block border-t border-white/12">
          {SERVICES.map((service, idx) => {
            const isSelected = selectedServices.includes(service.id);
            return (
              <Reveal3D key={service.id} delay={idx * 40} distance={18} rotateX={3}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 lg:py-7 px-3 -mx-3 rounded-xl border-b border-white/12 items-start md:items-center transition-colors duration-200 hover:bg-white/[0.03]">
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-sm text-[#E2C194] tabular-nums shrink-0">
                      {service.index}.
                    </span>
                    <h3 className="font-display text-xl font-normal text-white">
                      {service.title}
                    </h3>
                  </div>

                  <div className="md:col-span-6 space-y-1.5 pl-8 md:pl-0">
                    <p className="text-[15px] leading-relaxed text-white/75">
                      {service.summary}
                    </p>
                    <p className="text-xs text-white/55">
                      {service.scopeDetails}
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{service.typicalDuration}</span>
                    </p>
                  </div>

                  <div className="md:col-span-2 pl-8 md:pl-0 md:flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => onToggleServiceAndJump(service.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#E2C194] border-[#E2C194] text-[#181512]'
                          : 'bg-white/5 border-white/20 text-white hover:border-[#E2C194] hover:text-[#E2C194]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add to quote</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </Reveal3D>
            );
          })}
        </div>
      </div>

      {/* Service Detail Popup Modal (mobile explore view) */}
      {detailService && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0B09]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
          onClick={() => setDetailServiceId(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-[#1E1A16] border border-white/15 overflow-hidden architectural-shadow animate-stage-in"
            onClick={(e) => e.stopPropagation()}
          >
            {detailShowcase ? (
              <div className="relative aspect-[4/3] w-full bg-[#2B2520] overflow-hidden">
                <ResilientImage
                  src={detailShowcase.image}
                  alt={detailShowcase.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A16] via-transparent to-[#181512]/40" />
                <button
                  type="button"
                  onClick={() => setDetailServiceId(null)}
                  aria-label="Close service details"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#181512]/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full bg-[#181512]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] text-[#E2C194] tabular-nums">
                  {detailService.index} · {detailService.typicalDuration}
                </span>
              </div>
            ) : (
              <div className="px-5 pt-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#E2C194]/12 border border-[#E2C194]/30 font-mono text-[10px] text-[#E2C194] tabular-nums">
                  {detailService.index} · {detailService.typicalDuration}
                </span>
                <button
                  type="button"
                  onClick={() => setDetailServiceId(null)}
                  aria-label="Close service details"
                  className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="p-5 space-y-4">
              <div>
                <h3
                  id="service-detail-title"
                  className="font-display text-2xl font-normal text-white leading-tight"
                >
                  {detailService.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/78">
                  {detailService.summary}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#E2C194]">
                  Included Scope
                </p>
                <p className="text-xs leading-relaxed text-white/80">
                  {detailService.scopeDetails}
                </p>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onToggleServiceAndJump(detailService.id);
                    setDetailServiceId(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-medium text-[#181512] bg-[#E2C194] active:bg-[#d7b280] transition-colors cursor-pointer"
                >
                  {isDetailSelected ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Added — Go to Quote</span>
                    </>
                  ) : (
                    <>
                      <span>Include in Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setDetailServiceId(null)}
                  className="px-4 py-3 rounded-full text-xs font-medium text-white/80 bg-white/[0.06] border border-white/15 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
