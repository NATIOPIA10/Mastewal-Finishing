import { useEffect, useState } from 'react';
import { CalendarClock, ChevronLeft, ChevronRight, Columns2, Expand, Layers, X } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { Reveal3D, TiltCard } from './Motion3D';
import { ResilientImage } from './ResilientImage';

const PROJECT_SHORT_NAMES: Record<string, string> = {
  'bole-bulbula': 'Bole Bulbula',
  'ayat-villa': 'Ayat Villa',
  'kazanchis-apartment': 'Kazanchis',
};

export function ProgressGallery() {
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState(PROJECTS[0].photos.length - 1);
  const [compareMode, setCompareMode] = useState(false);
  const [comparePosition, setComparePosition] = useState(50);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];
  const currentPhoto = project.photos[activeStageIdx] ?? project.photos[0];
  const canCompare = project.photos.length >= 2;
  const beforePhoto = project.photos[0];
  const afterPhoto = project.photos[project.photos.length - 1];
  const missingStageSlots = Math.max(0, 4 - project.photos.length);

  const handleSelectProject = (projectId: string) => {
    const next = PROJECTS.find((p) => p.id === projectId);
    setActiveProjectId(projectId);
    setActiveStageIdx(next ? next.photos.length - 1 : 0);
    setCompareMode(false);
    setComparePosition(50);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        setActiveStageIdx((prev) => (prev + 1) % project.photos.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveStageIdx((prev) => (prev - 1 + project.photos.length) % project.photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, project.photos.length]);

  return (
    <section
      id="progress"
      className="scroll-mt-[68px] sm:scroll-mt-20 py-10 sm:py-10 lg:py-8 lg:min-h-[calc(100svh-5rem)] bg-[#181512] text-[#F6F2EC] border-b border-white/10 flex flex-col justify-center"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Compact header row */}
        <Reveal3D className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-1.5 lg:gap-8 mb-3 lg:mb-4">
          <div>
            <p className="text-[11px] sm:text-xs text-[#E2C194] mb-1">
              Project Progress Photos · Built for Clients Abroad
            </p>
            <h2 className="font-display text-[1.6rem] sm:text-[clamp(1.55rem,2.4vw,2.25rem)] leading-[1.1] tracking-[-0.02em] text-white font-normal">
              Follow every stage from{' '}
              <span className="text-[#E2C194]">shell to handover</span>.
            </h2>
          </div>
          <p className="text-[12.5px] sm:text-sm leading-snug text-white/70 max-w-md lg:text-right">
            Weekly Friday reports sent to clients with engineer notes, active trades,
            and before-and-after comparisons.
          </p>
        </Reveal3D>

        {/* Architectural 3-column project filter rail with live completion progress */}
        <div
          role="tablist"
          aria-label="Select project progress log"
          className="grid grid-cols-3 gap-2 sm:gap-3"
        >
          {PROJECTS.map((item) => {
            const isActive = item.id === project.id;
            const shortName = PROJECT_SHORT_NAMES[item.id] ?? item.name;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectProject(item.id)}
                className={`relative text-left rounded-xl sm:rounded-2xl border overflow-hidden px-2.5 py-2.5 sm:px-4 sm:py-3 transition-all duration-250 cursor-pointer group ${
                  isActive
                    ? 'bg-[#E2C194]/14 border-[#E2C194]/80 text-white shadow-[0_12px_28px_-12px_rgba(226,193,148,0.35)]'
                    : 'bg-white/[0.03] border-white/10 text-white/65 hover:bg-white/[0.06] hover:border-white/25 hover:text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-sm font-medium leading-tight truncate ${
                        isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    >
                      <span className="sm:hidden">{shortName}</span>
                      <span className="hidden sm:inline">{item.name}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-[9.5px] sm:text-[11px] text-white/50 tabular-nums truncate">
                      {item.areaSqm} m²
                      <span className="hidden sm:inline"> · {item.durationWeeks} weeks</span>
                    </p>
                  </div>

                  <span
                    className={`font-mono text-[10px] sm:text-xs font-medium tabular-nums shrink-0 ${
                      isActive ? 'text-[#E2C194]' : 'text-white/45'
                    }`}
                  >
                    {item.completionPercent}%
                  </span>
                </div>

                {/* Integrated bottom progress bar */}
                <div className="mt-2 h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isActive ? 'bg-[#E2C194]' : 'bg-white/30'
                    }`}
                    style={{ width: `${item.completionPercent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean metadata & segmented view switcher row */}
        <div className="py-2.5 lg:py-3 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-white/70 min-w-0">
            <span className="font-medium text-white truncate">{project.location}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline font-mono tabular-nums">{project.durationWeeks} weeks</span>
            <span aria-hidden="true" className="hidden md:inline">·</span>
            <span className="hidden md:inline truncate">{project.clientOrigin}</span>
          </div>

          {canCompare && (
            <div
              role="group"
              aria-label="Gallery view mode"
              className="inline-flex items-center p-0.5 rounded-full bg-white/[0.05] border border-white/12 shrink-0"
            >
              <button
                type="button"
                onClick={() => setCompareMode(false)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  !compareMode
                    ? 'bg-[#E2C194] text-[#181512]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                <span>Stages</span>
              </button>
              <button
                type="button"
                onClick={() => setCompareMode(true)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  compareMode
                    ? 'bg-[#E2C194] text-[#181512]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Columns2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                <span>Compare</span>
              </button>
            </div>
          )}
        </div>

        {/* Balanced single-screen architectural layout */}
        {compareMode && canCompare ? (
          <div
            key={`${project.id}-compare`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch animate-stage-in"
          >
            <div className="lg:col-span-8 flex flex-col">
              <div className="relative aspect-[4/3] lg:aspect-[16/10] w-full max-h-[58svh] overflow-hidden rounded-2xl bg-[#221E1A] select-none border border-white/12 architectural-shadow">
                <ResilientImage
                  src={afterPhoto.image}
                  alt={afterPhoto.alt}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - comparePosition}% 0 0)` }}
                >
                  <ResilientImage
                    src={beforePhoto.image}
                    alt={beforePhoto.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className="absolute inset-y-0 w-0.5 bg-[#E2C194] shadow-sm pointer-events-none"
                  style={{ left: `${comparePosition}%` }}
                />

                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#181512]/80 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/15 pointer-events-none max-w-[44%] truncate">
                  {beforePhoto.stageLabel} ({beforePhoto.weekLabel})
                </div>
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 bg-[#181512]/80 backdrop-blur-md text-[#E2C194] text-[10px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/15 pointer-events-none max-w-[44%] truncate">
                  {afterPhoto.stageLabel} ({afterPhoto.weekLabel})
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <label
                  htmlFor="compare-slider"
                  className="text-xs font-medium text-white/75 whitespace-nowrap shrink-0"
                >
                  Drag to compare
                </label>
                <input
                  id="compare-slider"
                  type="range"
                  min={5}
                  max={95}
                  value={comparePosition}
                  onChange={(e) => setComparePosition(Number(e.target.value))}
                  className="flex-1 accent-[#E2C194] cursor-pointer"
                />
                <span className="font-mono text-xs text-white/90 tabular-nums w-9 text-right">
                  {comparePosition}%
                </span>
              </div>
            </div>

            <TiltCard
              maxTilt={3.5}
              glareOpacity={0.1}
              className="lg:col-span-4 h-full rounded-2xl bg-[#221E1A] border border-white/10 architectural-shadow"
            >
              <div className="p-4 sm:p-6 h-full flex flex-col justify-between gap-4 sm:gap-5">
                <div>
                  <p className="font-mono text-[11px] sm:text-xs text-[#E2C194] mb-1 sm:mb-1.5">
                    Before &amp; After Summary
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-normal text-white">
                    {project.homeType} Transformation
                  </h3>
                  <p className="mt-2 sm:mt-3 text-[13px] sm:text-sm leading-relaxed text-white/75">
                    {project.summary}
                  </p>
                </div>
                <div className="border-t border-white/12 pt-3 sm:pt-4 space-y-1.5 sm:space-y-2 text-xs text-white/70">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Start date</span>
                    <span className="font-mono text-white tabular-nums">{beforePhoto.date}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Latest update</span>
                    <span className="font-mono text-white tabular-nums">{afterPhoto.date}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Total duration</span>
                    <span className="font-mono text-[#E2C194] tabular-nums">{project.durationWeeks} weeks</span>
                  </div>
                  <p className="pt-1 text-[11px] text-white/55">{project.clientOrigin}</p>
                </div>
              </div>
            </TiltCard>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-stretch">
            {/* Left: large, natural-proportion featured photo (approx 4:3 matching native image) */}
            <div className="lg:col-span-7 flex flex-col gap-2.5 lg:gap-0">
              <div
                key={`${project.id}-${currentPhoto.weekLabel}`}
                className="relative aspect-[4/3] w-full max-h-[58svh] lg:max-h-none lg:h-full overflow-hidden rounded-2xl bg-[#221E1A] border border-white/12 architectural-shadow animate-stage-in"
              >
                <ResilientImage
                  src={currentPhoto.image}
                  alt={currentPhoto.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#181512]/72 backdrop-blur-md border border-white/15 text-[10px] sm:text-[11px] font-mono text-white/90 tabular-nums">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      project.completionPercent === 100 ? 'bg-[#E2C194]' : 'bg-emerald-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {project.completionPercent === 100
                      ? 'Completed'
                      : `In Progress · ${project.completionPercent}%`}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181512]/92 via-[#181512]/40 to-transparent px-3.5 py-3 sm:px-5 sm:py-4 flex items-end justify-between gap-2.5 sm:gap-4">
                  <div className="text-white min-w-0">
                    <p className="text-[10.5px] sm:text-xs font-mono text-[#E2C194] tabular-nums">
                      {currentPhoto.weekLabel} · {currentPhoto.date}
                    </p>
                    <p className="text-[13.5px] sm:text-lg font-medium truncate">
                      {currentPhoto.room} — {currentPhoto.stageLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-medium text-white bg-[#181512]/75 backdrop-blur-md hover:bg-[#E2C194] hover:text-[#181512] border border-white/20 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                    aria-label="Open full-size progress photo"
                  >
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Enlarge</span>
                  </button>
                </div>
              </div>

              {/* Mobile-only sleek 4-up stage thumbnail strip right below the featured photo */}
              <div className="lg:hidden grid grid-cols-4 gap-2">
                {project.photos.map((photo, idx) => {
                  const isCurrent = idx === activeStageIdx;
                  return (
                    <button
                      key={`mob-thumb-${photo.weekLabel}`}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#2B2520] ${
                        isCurrent
                          ? 'border-[#E2C194] ring-1 ring-[#E2C194] opacity-100'
                          : 'border-white/15 opacity-65 active:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={photo.image}
                        alt={photo.alt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 py-1 text-left">
                        <p className="font-mono text-[9px] leading-none text-[#E2C194] tabular-nums">
                          {photo.weekLabel.replace('Week ', 'W')}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {Array.from({ length: missingStageSlots }).map((_, idx) => (
                  <div
                    key={`mob-upcoming-${idx}`}
                    className="aspect-[4/3] rounded-xl border border-dashed border-white/15 bg-white/[0.02] flex flex-col items-center justify-center text-center px-1"
                  >
                    <CalendarClock className="w-3.5 h-3.5 text-white/40 mb-0.5" aria-hidden="true" />
                    <p className="font-mono text-[8.5px] text-white/45 leading-none">
                      W0{project.durationWeeks}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: refined engineer note panel stacked over natural 2x2 stage thumbnails */}
            <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
              <TiltCard
                maxTilt={3.5}
                glareOpacity={0.1}
                className="rounded-2xl bg-gradient-to-br from-[#26201A] to-[#1D1915] border border-white/12 overflow-hidden architectural-shadow"
              >
                <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#B98F59] to-[#E2C194] transition-all duration-400 ease-out"
                    style={{
                      width: `${((activeStageIdx + 1) / project.photos.length) * 100}%`,
                    }}
                  />
                </div>
                <div
                  key={`${project.id}-note-${currentPhoto.weekLabel}`}
                  className="p-4 sm:p-5 flex flex-col gap-2.5 sm:gap-3 animate-stage-in"
                >
                  <div className="flex items-start justify-between gap-3 sm:gap-4 pb-2.5 sm:pb-3 border-b border-white/12">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] sm:text-[11px] text-[#E2C194] tabular-nums mb-0.5">
                        {currentPhoto.weekLabel} · {currentPhoto.date}
                      </p>
                      <h3 className="font-display text-lg sm:text-2xl font-normal text-white leading-tight truncate">
                        {currentPhoto.stageLabel}
                      </h3>
                      <p className="text-[11.5px] sm:text-xs text-white/65 mt-0.5">{currentPhoto.room}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 pt-0.5 sm:pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStageIdx(
                            (prev) => (prev - 1 + project.photos.length) % project.photos.length,
                          )
                        }
                        className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 border border-white/20 hover:border-[#E2C194] hover:text-[#E2C194] rounded-full text-white transition-colors cursor-pointer"
                        aria-label="Previous stage photo"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStageIdx((prev) => (prev + 1) % project.photos.length)
                        }
                        className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 border border-white/20 hover:border-[#E2C194] hover:text-[#E2C194] rounded-full text-white transition-colors cursor-pointer"
                        aria-label="Next stage photo"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[13px] sm:text-sm leading-relaxed text-white/75 line-clamp-3">
                    {currentPhoto.engineerNote}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 text-[11px] sm:text-xs">
                    <span className="text-white/60 truncate">{currentPhoto.tradesActive}</span>
                    <span className="font-mono text-[#E2C194] tabular-nums shrink-0">
                      {activeStageIdx + 1} / {project.photos.length}
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Desktop natural 16:10 2x2 thumbnail grid (unchanged) */}
              <div className="hidden lg:grid grid-cols-2 gap-3.5 flex-1 perspective-scene">
                {project.photos.map((photo, idx) => {
                  const isCurrent = idx === activeStageIdx;
                  return (
                    <TiltCard
                      key={photo.weekLabel}
                      maxTilt={5}
                      glareOpacity={0.14}
                      className={`rounded-xl overflow-hidden border transition-all ${
                        isCurrent
                          ? 'border-[#E2C194] ring-1 ring-[#E2C194]'
                          : 'border-white/12 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className="relative block w-full h-full aspect-[16/10] bg-[#2B2520] overflow-hidden cursor-pointer group text-left"
                      >
                        <ResilientImage
                          src={photo.image}
                          alt={photo.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/88 via-[#120F0D]/20 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 px-3 py-2.5">
                          <p className="font-mono text-[10px] text-[#E2C194] tabular-nums">
                            {photo.weekLabel} · {photo.date}
                          </p>
                          <p className="text-xs font-medium text-white truncate">
                            {photo.stageLabel}
                          </p>
                        </div>
                      </button>
                    </TiltCard>
                  );
                })}

                {Array.from({ length: missingStageSlots }).map((_, idx) => (
                  <div
                    key={`upcoming-${idx}`}
                    className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] aspect-[16/10] flex flex-col items-center justify-center px-3 text-center"
                  >
                    <CalendarClock className="w-5 h-5 text-white/45 mb-1.5" aria-hidden="true" />
                    <p className="font-mono text-[10px] text-white/45 tabular-nums">
                      Week 0{project.durationWeeks}
                    </p>
                    <p className="text-xs font-medium text-white/60 mt-0.5">
                      Upcoming Handover
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-size Photo Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#120F0D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} — ${currentPhoto.stageLabel}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full animate-stage-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white mb-3">
              <div>
                <p className="font-mono text-xs text-[#E2C194] tabular-nums">
                  {project.name} · {currentPhoto.weekLabel} · {currentPhoto.date}
                </p>
                <p className="text-sm font-medium">
                  {currentPhoto.room} — {currentPhoto.stageLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[75vh] mx-auto bg-black overflow-hidden rounded-2xl border border-white/15 architectural-shadow">
              <ResilientImage
                src={currentPhoto.image}
                alt={currentPhoto.alt}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 text-white/85">
              <p className="text-xs sm:text-sm max-w-2xl leading-relaxed">
                {currentPhoto.engineerNote}
              </p>
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStageIdx(
                      (prev) => (prev - 1 + project.photos.length) % project.photos.length,
                    )
                  }
                  className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 text-xs font-medium border border-white/25 hover:border-[#E2C194] hover:text-[#E2C194] rounded-full transition-colors cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStageIdx((prev) => (prev + 1) % project.photos.length)
                  }
                  className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 text-xs font-medium border border-white/25 hover:border-[#E2C194] hover:text-[#E2C194] rounded-full transition-colors cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
