import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  Check,
  DoorOpen,
  FileText,
  Grid3X3,
  Layers,
  PaintRoller,
  Square,
  Trash2,
  Upload,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { ETHIOPIA_LOCATIONS, HOME_TYPES, MEDIA, SERVICES } from '../data/siteData';
import { Reveal3D, TiltCard } from './Motion3D';
import { ResilientImage } from './ResilientImage';

const SERVICE_ICONS: Record<string, typeof Layers> = {
  gypsum: Layers,
  painting: PaintRoller,
  tiling: Grid3X3,
  flooring: Square,
  'doors-windows': DoorOpen,
  kitchen: UtensilsCrossed,
  bathrooms: Bath,
  'electrical-plumbing': Wrench,
};

interface QuoteSectionProps {
  selectedServices: string[];
  onChangeSelectedServices: (services: string[]) => void;
}

interface UploadedPhoto {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
}

interface SavedQuoteRequest {
  reference: string;
  submittedAt: string;
  homeType: string;
  location: string;
  areaSqm: number;
  services: string[];
  photoCount: number;
  clientStatus: 'ethiopia' | 'diaspora';
  preferredChannel: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
}

interface FormErrors {
  location?: string;
  areaSqm?: string;
  services?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  photos?: string;
}

const STORAGE_KEY = 'mastewal_quote_requests_v1';
const MAX_PHOTOS = 8;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function estimateWeeks(areaSqm: number, serviceCount: number): string {
  if (!areaSqm || areaSqm <= 0 || serviceCount === 0) return '—';
  const scopeFactor = Math.max(0.45, serviceCount / SERVICES.length);
  const baseWeeks = areaSqm <= 80 ? 7 : areaSqm <= 130 ? 10 : areaSqm <= 220 ? 14 : 18;
  const adjusted = Math.max(2, Math.round(baseWeeks * scopeFactor));
  return `${adjusted}–${adjusted + 2} weeks`;
}

function loadSavedRequests(): SavedQuoteRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function QuoteSection({
  selectedServices,
  onChangeSelectedServices,
}: QuoteSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [homeType, setHomeType] = useState<string>(HOME_TYPES[0]);
  const [location, setLocation] = useState('');
  const [areaSqm, setAreaSqm] = useState('');
  const [clientStatus, setClientStatus] = useState<'ethiopia' | 'diaspora'>('ethiopia');
  const [preferredChannel, setPreferredChannel] = useState('WhatsApp Video');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<SavedQuoteRequest | null>(null);
  const [savedRequests, setSavedRequests] = useState<SavedQuoteRequest[]>(() => loadSavedRequests());

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const photosRef = useRef<UploadedPhoto[]>([]);
  const formCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => {
    return () => {
      photosRef.current.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
    };
  }, []);

  const parsedArea = Number(areaSqm);
  const timelineEstimate = useMemo(
    () => estimateWeeks(parsedArea, selectedServices.length),
    [parsedArea, selectedServices.length],
  );

  const toggleService = (serviceId: string) => {
    const exists = selectedServices.includes(serviceId);
    const next = exists
      ? selectedServices.filter((id) => id !== serviceId)
      : [...selectedServices, serviceId];
    onChangeSelectedServices(next);
    if (next.length > 0 && errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const selectAllTurnkey = () => {
    if (selectedServices.length === SERVICES.length) {
      onChangeSelectedServices([]);
    } else {
      onChangeSelectedServices(SERVICES.map((s) => s.id));
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const incoming = Array.from(fileList);
    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setErrors((prev) => ({
        ...prev,
        photos: `You can attach up to ${MAX_PHOTOS} photos per quote request.`,
      }));
      return;
    }

    const accepted: UploadedPhoto[] = [];
    let rejectionMessage: string | undefined;

    for (const file of incoming) {
      if (accepted.length >= remainingSlots) {
        rejectionMessage = `Only the first ${MAX_PHOTOS} photos were kept.`;
        break;
      }
      if (!file.type.startsWith('image/')) {
        rejectionMessage = 'Please upload image files only (JPG, PNG, HEIC, or WebP).';
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        rejectionMessage = 'Each photo must be smaller than 10 MB.';
        continue;
      }
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        sizeLabel: formatBytes(file.size),
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length > 0) {
      setPhotos((prev) => [...prev, ...accepted]);
    }
    setErrors((prev) => ({ ...prev, photos: rejectionMessage }));
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const removePhoto = (photoId: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === photoId);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== photoId);
    });
    setErrors((prev) => ({ ...prev, photos: undefined }));
  };

  const validateStepOne = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!location.trim()) {
      nextErrors.location = 'Enter the neighborhood or city in Ethiopia.';
    }
    if (!areaSqm.trim() || Number.isNaN(parsedArea) || parsedArea < 15 || parsedArea > 5000) {
      nextErrors.areaSqm = 'Enter a realistic size between 15 and 5,000 m².';
    }
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one finishing service.';
    }
    return nextErrors;
  };

  const validateStepTwo = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    return nextErrors;
  };

  const scrollCardIntoView = () => {
    if (formCardRef.current) {
      const top = formCardRef.current.getBoundingClientRect().top + window.scrollY - 104;
      if (window.scrollY > top + 40) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const handleNextStep = () => {
    const stepErrors = validateStepOne();
    setErrors((prev) => ({
      ...prev,
      location: stepErrors.location,
      areaSqm: stepErrors.areaSqm,
      services: stepErrors.services,
    }));
    if (Object.keys(stepErrors).length > 0) return;
    setStep(2);
    scrollCardIntoView();
  };

  const handleBackStep = () => {
    setStep(1);
    scrollCardIntoView();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1) {
      handleNextStep();
      return;
    }

    const stepOneErrors = validateStepOne();
    if (Object.keys(stepOneErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepOneErrors }));
      setStep(1);
      return;
    }

    const stepTwoErrors = validateStepTwo();
    setErrors((prev) => ({
      ...prev,
      fullName: stepTwoErrors.fullName,
      phone: stepTwoErrors.phone,
      email: stepTwoErrors.email,
    }));
    if (Object.keys(stepTwoErrors).length > 0) return;

    const referenceNum = Math.floor(1000 + Math.random() * 9000);
    const serviceNames = selectedServices
      .map((id) => SERVICES.find((s) => s.id === id)?.title)
      .filter((title): title is string => Boolean(title));

    const record: SavedQuoteRequest = {
      reference: `MF-2026-${referenceNum}`,
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      homeType,
      location: location.trim(),
      areaSqm: Math.round(parsedArea),
      services: serviceNames,
      photoCount: photos.length,
      clientStatus,
      preferredChannel: clientStatus === 'diaspora' ? preferredChannel : 'Phone / Site Visit',
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
    };

    const updated = [record, ...savedRequests].slice(0, 5);
    setSavedRequests(updated);
    setSubmittedQuote(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota limitations in restricted browser contexts.
    }

    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
  };

  const startNewRequest = () => {
    setSubmittedQuote(null);
    setStep(1);
    setLocation('');
    setAreaSqm('');
    setNotes('');
    setErrors({});
  };

  return (
    <section
      id="quote"
      className="relative scroll-mt-[68px] sm:scroll-mt-20 py-10 sm:py-16 lg:py-24 bg-[#14110E] text-[#F6F2EC] border-b border-white/10 overflow-hidden"
    >
      {/* Subtle architectural photo ambience behind deep espresso frosted veil */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <ResilientImage
          src={MEDIA.heroLiving}
          alt=""
          className="w-full h-full object-cover opacity-[0.14] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#14110E]/92 via-[#191511]/86 to-[#12100E]/96" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(226, 193, 148, 0.11), transparent 44%), radial-gradient(circle at 85% 78%, rgba(185, 143, 89, 0.08), transparent 48%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Compact mobile-only heading so the form starts immediately above the summary */}
        <div className="lg:hidden mb-4">
          <p className="text-[11px] text-[#E2C194] mb-1">Request a Quote</p>
          <h2 className="font-display text-[1.55rem] leading-[1.1] tracking-[-0.025em] text-white font-normal">
            Tell us about your{' '}
            <span className="text-[#E2C194]">property</span>.
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-[1.45] text-white/70">
            Two quick steps—our estimating team responds within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-10 lg:gap-12 xl:gap-14 items-start">
          {/* Left column: editorial heading + dark glass live estimate summary */}
          <div className="order-2 lg:order-1 lg:col-span-4 space-y-6 lg:space-y-7 lg:sticky lg:top-28">
            <div className="hidden lg:block">
              <p className="text-sm text-[#E2C194] mb-2.5">Request a Quote</p>
              <h2 className="font-display text-[clamp(2rem,3vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-white font-normal">
                Tell us about your{' '}
                <span className="text-[#E2C194]">property</span>.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/72">
                Share your home type, scope, current photos, and contact preference in
                two quick steps. Our estimating team responds within 24 hours.
              </p>
            </div>

            <TiltCard
              maxTilt={4}
              glareOpacity={0.12}
              className="rounded-xl sm:rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/12 p-4 sm:p-6 space-y-2 sm:space-y-3 text-xs sm:text-sm architectural-shadow"
            >
              <div className="flex items-center justify-between pb-2 sm:pb-2.5 border-b border-white/10">
                <p className="font-mono text-[10.5px] sm:text-[11px] text-[#E2C194]">Live Estimate Summary</p>
                <p className="font-mono text-[10.5px] sm:text-[11px] text-white/50 tabular-nums">
                  Step {step} / 2
                </p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/60">Property type</span>
                <span className="font-medium text-white">{homeType}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/60">Location</span>
                <span className="font-medium text-white truncate max-w-[190px]">
                  {location.trim() || '—'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/60">Floor area</span>
                <span className="font-mono text-white tabular-nums">
                  {parsedArea > 0 ? `${Math.round(parsedArea)} m²` : '—'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/60">Services selected</span>
                <span className="font-mono text-white tabular-nums">
                  {selectedServices.length} of {SERVICES.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/60">Photos attached</span>
                <span className="font-mono text-white tabular-nums">
                  {photos.length} / {MAX_PHOTOS}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2 sm:pt-3 border-t border-white/10">
                <span className="text-white/65">Estimated duration</span>
                <span className="font-mono text-[#E2C194] font-medium tabular-nums">
                  {timelineEstimate}
                </span>
              </div>
              <p className="pt-0.5 sm:pt-1 text-[10.5px] sm:text-xs leading-relaxed text-white/50">
                Final pricing and schedule are confirmed after inspecting site conditions
                and reviewing preferred material grades.
              </p>
            </TiltCard>

            {savedRequests.length > 0 && (
              <div className="border-t border-white/12 pt-5 space-y-3">
                <p className="text-xs font-medium text-[#E2C194]">
                  Recent quote requests saved on this device
                </p>
                <div className="space-y-3">
                  {savedRequests.slice(0, 3).map((item) => (
                    <div
                      key={item.reference}
                      className="text-xs text-white/70 pb-3 border-b border-white/10 last:border-b-0 last:pb-0 space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-white font-medium">
                        <span className="font-mono tabular-nums">{item.reference}</span>
                        <span className="font-mono text-white/50 font-normal">
                          {item.submittedAt}
                        </span>
                      </div>
                      <p>
                        {item.homeType} · {item.areaSqm} m² · {item.location}
                      </p>
                      <p>
                        {item.services.length} services
                        {item.photoCount > 0 ? ` · ${item.photoCount} photos attached` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: cohesive dark frosted-glass 2-part wizard */}
          <Reveal3D delay={80} distance={26} rotateX={3} className="order-1 lg:order-2 lg:col-span-8">
            <div ref={formCardRef}>
              {submittedQuote ? (
                <div className="bg-[#1F1B17]/82 backdrop-blur-xl text-white border border-white/12 rounded-xl sm:rounded-3xl p-4 sm:p-10 space-y-4 sm:space-y-6 architectural-shadow animate-stage-in">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#E2C194]">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#E2C194] text-[#181512] flex items-center justify-center">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.75]" aria-hidden="true" />
                    </span>
                    <span>Quote request recorded</span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-3xl font-normal text-white">
                      Thank you, {submittedQuote.fullName}.
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] leading-relaxed text-white/75">
                      Reference{' '}
                      <span className="font-mono text-[#E2C194] font-medium">
                        {submittedQuote.reference}
                      </span>{' '}
                      has been saved locally for your records. For immediate follow-up
                      from our Addis Ababa office, you can also reach us via WhatsApp or
                      email.
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 sm:grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-2.5 sm:gap-y-4 py-4 sm:py-6 border-y border-white/12 text-xs sm:text-sm">
                    <div>
                      <dt className="text-white/55">Home type</dt>
                      <dd className="font-medium text-white mt-0.5">{submittedQuote.homeType}</dd>
                    </div>
                    <div>
                      <dt className="text-white/55">Location</dt>
                      <dd className="font-medium text-white mt-0.5">{submittedQuote.location}</dd>
                    </div>
                    <div>
                      <dt className="text-white/55">Floor area</dt>
                      <dd className="font-mono font-medium text-white mt-0.5 tabular-nums">
                        {submittedQuote.areaSqm} m²
                      </dd>
                    </div>
                    <div>
                      <dt className="text-white/55">Attached photos</dt>
                      <dd className="font-mono font-medium text-white mt-0.5 tabular-nums">
                        {submittedQuote.photoCount}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-white/55">Requested services</dt>
                      <dd className="font-medium text-[#E2C194] mt-0.5 leading-relaxed">
                        {submittedQuote.services.join(' · ')}
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-white/55">Preferred contact</dt>
                      <dd className="font-medium text-white mt-0.5">
                        {submittedQuote.preferredChannel} ({submittedQuote.phone})
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-white/55">Email</dt>
                      <dd className="font-medium text-white mt-0.5 break-all">{submittedQuote.email}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={startNewRequest}
                      className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-[13px] sm:text-sm font-medium text-[#181512] bg-[#E2C194] hover:bg-[#d7b280] rounded-full transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                      <span>Submit another inquiry</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedQuote(null);
                        setStep(2);
                      }}
                      className="text-xs sm:text-sm font-medium text-white/70 hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      Edit previous details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[#1F1B17]/82 backdrop-blur-xl text-white border border-white/12 rounded-xl sm:rounded-3xl overflow-hidden architectural-shadow"
                >
                  {/* Integrated Glass 2-Part Step Header */}
                  <div className="px-3.5 sm:px-8 lg:px-10 pt-3.5 pb-3 sm:pt-6 sm:pb-5 bg-white/[0.03] border-b border-white/10">
                    <div className="flex items-center justify-between gap-2 sm:gap-4 mb-2.5 sm:mb-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex items-center gap-1.5 sm:gap-3 text-left group cursor-pointer min-w-0"
                      >
                        <span
                          className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-mono font-medium transition-all shrink-0 ${
                            step === 1
                              ? 'bg-[#E2C194] text-[#181512] shadow-[0_6px_18px_rgba(226,193,148,0.3)]'
                              : 'bg-[#E2C194]/20 text-[#E2C194] border border-[#E2C194]/40'
                          }`}
                        >
                          {step === 2 ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" aria-hidden="true" /> : '01'}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[9.5px] sm:text-[11px] font-mono text-[#E2C194] leading-none mb-0.5 sm:mb-1">
                            Part 1 of 2
                          </p>
                          <p
                            className={`text-[11.5px] sm:text-sm font-medium leading-none truncate ${
                              step === 1 ? 'text-white' : 'text-white/65 group-hover:text-white'
                            }`}
                          >
                            Property &amp; Scope
                          </p>
                        </div>
                      </button>

                      <div className="hidden sm:block flex-1 h-[1px] bg-white/12 max-w-[180px] relative overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-[#E2C194] transition-all duration-400 ease-out"
                          style={{ width: step === 1 ? '0%' : '100%' }}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="flex items-center gap-1.5 sm:gap-3 text-left group cursor-pointer min-w-0"
                      >
                        <span
                          className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-mono font-medium transition-all shrink-0 ${
                            step === 2
                              ? 'bg-[#E2C194] text-[#181512] shadow-[0_6px_18px_rgba(226,193,148,0.3)]'
                              : 'bg-white/[0.06] text-white/55 border border-white/15 group-hover:border-[#E2C194]/60'
                          }`}
                        >
                          02
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[9.5px] sm:text-[11px] font-mono leading-none mb-0.5 sm:mb-1 ${
                              step === 2 ? 'text-[#E2C194]' : 'text-white/45'
                            }`}
                          >
                            Part 2 of 2
                          </p>
                          <p
                            className={`text-[11.5px] sm:text-sm font-medium leading-none truncate ${
                              step === 2 ? 'text-white' : 'text-white/60 group-hover:text-white'
                            }`}
                          >
                            Photos &amp; Contact
                          </p>
                        </div>
                      </button>
                    </div>

                    <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#B98F59] to-[#E2C194] transition-all duration-400 ease-out"
                        style={{ width: step === 1 ? '50%' : '100%' }}
                      />
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="p-3.5 sm:p-8 lg:p-10">
                    {step === 1 ? (
                      <div key="quote-step-1" className="space-y-4 sm:space-y-7 animate-stage-in">
                        {/* Segmented Home Type Selector */}
                        <div>
                          <label className="block text-xs sm:text-sm font-medium text-white mb-2 sm:mb-2.5">
                            Home type
                          </label>
                          <div className="flex flex-wrap gap-1.5 sm:p-1.5 sm:rounded-2xl sm:bg-white/[0.04] sm:border sm:border-white/10 w-full sm:w-fit max-w-full">
                            {HOME_TYPES.map((type) => {
                              const active = homeType === type;
                              return (
                                <button
                                  key={type}
                                  type="button"
                                  onClick={() => setHomeType(type)}
                                  className={`h-8 sm:h-auto px-3 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-medium rounded-full sm:rounded-xl border sm:border-0 transition-all whitespace-nowrap shrink-0 cursor-pointer text-center ${
                                    active
                                      ? 'bg-[#E2C194] border-[#E2C194] text-[#181512] shadow-[0_4px_12px_rgba(226,193,148,0.24)] sm:shadow-[0_6px_16px_rgba(226,193,148,0.22)]'
                                      : 'bg-white/[0.04] sm:bg-transparent border-white/14 text-white/75 hover:text-white hover:bg-white/[0.08] sm:hover:bg-white/[0.06]'
                                  }`}
                                >
                                  {type}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Location & Size in m2 */}
                        <div className="grid grid-cols-12 gap-2.5 sm:gap-5">
                          <div className="col-span-8 sm:col-span-8">
                            <label
                              htmlFor="quote-location"
                              className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                            >
                              Property location
                            </label>
                            <input
                              id="quote-location"
                              type="text"
                              list="ethiopia-locations"
                              value={location}
                              onChange={(e) => {
                                setLocation(e.target.value);
                                if (errors.location) {
                                  setErrors((prev) => ({ ...prev, location: undefined }));
                                }
                              }}
                              placeholder="e.g., Bole Bulbula"
                              className="w-full h-10 sm:h-12 px-3 sm:px-4 text-[13px] sm:text-sm bg-white/[0.05] border border-white/14 focus:border-[#E2C194] focus:bg-white/[0.08] rounded-xl text-white placeholder:text-white/38 transition-colors"
                            />
                            <datalist id="ethiopia-locations">
                              {ETHIOPIA_LOCATIONS.map((loc) => (
                                <option key={loc} value={loc} />
                              ))}
                            </datalist>
                            {errors.location && (
                              <p className="mt-1 text-[11px] sm:text-xs text-[#F4A29E]">{errors.location}</p>
                            )}
                          </div>

                          <div className="col-span-4 sm:col-span-4">
                            <label
                              htmlFor="quote-area"
                              className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                            >
                              Size in m²
                            </label>
                            <div className="relative">
                              <input
                                id="quote-area"
                                type="number"
                                min={15}
                                max={5000}
                                inputMode="decimal"
                                value={areaSqm}
                                onChange={(e) => {
                                  setAreaSqm(e.target.value);
                                  if (errors.areaSqm) {
                                    setErrors((prev) => ({ ...prev, areaSqm: undefined }));
                                  }
                                }}
                                placeholder="112"
                                className="w-full h-10 sm:h-12 pl-3 sm:pl-4 pr-8 sm:pr-11 text-[13px] sm:text-sm font-mono tabular-nums bg-white/[0.05] border border-white/14 focus:border-[#E2C194] focus:bg-white/[0.08] rounded-xl text-white placeholder:text-white/38 transition-colors"
                              />
                              <span className="pointer-events-none absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 text-[11px] sm:text-xs font-mono text-[#E2C194]">
                                m²
                              </span>
                            </div>
                            {errors.areaSqm && (
                              <p className="mt-1 text-[11px] sm:text-xs text-[#F4A29E]">{errors.areaSqm}</p>
                            )}
                          </div>
                        </div>

                        {/* Dark Glass 4x2 Services Needed Selector */}
                        <div className="pt-4 sm:pt-6 border-t border-white/10">
                          <div className="flex items-center justify-between gap-2 sm:gap-3 mb-2.5 sm:mb-4">
                            <div className="flex items-baseline gap-2 sm:gap-2.5 min-w-0">
                              <label className="text-xs sm:text-sm font-medium text-white shrink-0">
                                Services needed
                              </label>
                              <span className="font-mono text-[10px] sm:text-xs text-[#E2C194] tabular-nums whitespace-nowrap">
                                {selectedServices.length}/{SERVICES.length}
                                <span className="hidden sm:inline"> selected</span>
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={selectAllTurnkey}
                              className={`h-7 sm:h-auto px-2.5 sm:px-3.5 sm:py-1.5 rounded-full text-[10.5px] sm:text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                selectedServices.length === SERVICES.length
                                  ? 'bg-[#E2C194]/18 border-[#E2C194]/60 text-[#E2C194]'
                                  : 'bg-white/[0.04] border-white/15 text-white/75 hover:border-[#E2C194] hover:text-white'
                              }`}
                            >
                              {selectedServices.length === SERVICES.length
                                ? 'Clear all'
                                : 'All 8 services'}
                            </button>
                          </div>

                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                            {SERVICES.map((service) => {
                              const active = selectedServices.includes(service.id);
                              const Icon = SERVICE_ICONS[service.id] ?? Layers;
                              return (
                                <button
                                  key={service.id}
                                  type="button"
                                  onClick={() => toggleService(service.id)}
                                  aria-pressed={active}
                                  className={`relative px-2.5 py-2 sm:p-4 rounded-xl sm:rounded-2xl border text-left flex flex-row sm:flex-col items-center sm:items-stretch sm:justify-between gap-2 sm:gap-4 min-h-[52px] sm:min-h-[124px] transition-all duration-200 cursor-pointer group ${
                                    active
                                      ? 'bg-[#E2C194] border-[#E2C194] text-[#181512] shadow-[0_10px_22px_-10px_rgba(226,193,148,0.45)] sm:shadow-[0_14px_28px_-12px_rgba(226,193,148,0.45)] sm:-translate-y-0.5'
                                      : 'bg-white/[0.04] border-white/12 text-white hover:bg-white/[0.08] hover:border-[#E2C194]/50 sm:hover:-translate-y-0.5'
                                  }`}
                                >
                                  {/* Mobile-only compact horizontal layout */}
                                  <span
                                    className={`sm:hidden w-6 h-6 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                                      active
                                        ? 'bg-[#181512]/12 text-[#181512]'
                                        : 'bg-[#E2C194]/14 text-[#E2C194]'
                                    }`}
                                  >
                                    <Icon className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                                  </span>

                                  <div className="sm:hidden min-w-0 flex-1 space-y-0.5">
                                    <p
                                      className={`text-[10.5px] font-medium leading-[1.2] line-clamp-2 ${
                                        active ? 'text-[#181512]' : 'text-white'
                                      }`}
                                    >
                                      {service.title}
                                    </p>
                                    <p
                                      className={`font-mono text-[8.5px] leading-none tabular-nums truncate ${
                                        active ? 'text-[#181512]/70' : 'text-white/45'
                                      }`}
                                    >
                                      {service.typicalDuration}
                                    </p>
                                  </div>

                                  <span
                                    className={`sm:hidden w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                                      active
                                        ? 'bg-[#181512] border-[#181512] text-[#E2C194]'
                                        : 'border-white/25 text-transparent bg-transparent'
                                    }`}
                                  >
                                    <Check className="w-2.5 h-2.5 stroke-[2.75]" aria-hidden="true" />
                                  </span>

                                  {/* Desktop layout (unchanged) */}
                                  <div className="hidden sm:flex items-start justify-between gap-2 w-full">
                                    <span
                                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                                        active
                                          ? 'bg-[#181512]/12 text-[#181512]'
                                          : 'bg-[#E2C194]/14 text-[#E2C194] group-hover:bg-[#E2C194]/22'
                                      }`}
                                    >
                                      <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                                    </span>

                                    <span
                                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                                        active
                                          ? 'bg-[#181512] border-[#181512] text-[#E2C194]'
                                          : 'border-white/25 text-transparent bg-transparent'
                                      }`}
                                    >
                                      <Check className="w-3 h-3 stroke-[2.75]" aria-hidden="true" />
                                    </span>
                                  </div>

                                  <div className="hidden sm:block space-y-1">
                                    <p
                                      className={`text-sm font-medium leading-snug ${
                                        active ? 'text-[#181512]' : 'text-white'
                                      }`}
                                    >
                                      {service.title}
                                    </p>
                                    <p
                                      className={`font-mono text-[11px] tabular-nums ${
                                        active ? 'text-[#181512]/70' : 'text-white/50'
                                      }`}
                                    >
                                      {service.typicalDuration}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          {errors.services && (
                            <p className="mt-2 text-[11px] sm:text-xs text-[#F4A29E]">{errors.services}</p>
                          )}
                        </div>

                        <div className="pt-3.5 sm:pt-5 border-t border-white/10 flex flex-row items-center justify-between gap-3 sm:gap-4">
                          <p className="text-[11px] sm:text-xs text-white/55 leading-snug">
                            <span className="sm:hidden">Step 2: photos &amp; contact</span>
                            <span className="hidden sm:inline">
                              Next: attach optional room photos and add your contact details.
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="h-10 sm:h-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-7 sm:py-3.5 text-[12.5px] sm:text-sm font-medium text-[#181512] bg-[#E2C194] hover:bg-[#d7b280] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_20px_rgba(226,193,148,0.22)] sm:shadow-[0_10px_24px_rgba(226,193,148,0.22)] group"
                          >
                            <span>
                              Next<span className="hidden sm:inline">: Photos &amp; Contact</span>
                            </span>
                            <ArrowRight
                              className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div key="quote-step-2" className="space-y-4 sm:space-y-7 animate-stage-in">
                        {/* Part 1 summary recap strip */}
                        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-xl bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs">
                          <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 sm:gap-y-1 text-white/70">
                            <span className="font-medium text-white">{homeType}</span>
                            <span aria-hidden="true">·</span>
                            <span>{location.trim()}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-[#E2C194]">
                              {Math.round(parsedArea)} m²
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{selectedServices.length} services</span>
                          </div>
                          <button
                            type="button"
                            onClick={handleBackStep}
                            className="font-medium text-[#E2C194] hover:underline underline-offset-4 cursor-pointer shrink-0"
                          >
                            Edit Part 1
                          </button>
                        </div>

                        {/* Dark Glass Photo Dropzone */}
                        <div>
                          <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                            <label
                              htmlFor="quote-photos"
                              className="text-xs sm:text-sm font-medium text-white"
                            >
                              Site or floor plan photos
                            </label>
                            <span className="text-[10.5px] sm:text-xs font-mono text-white/55 tabular-nums">
                              {photos.length} / {MAX_PHOTOS} optional
                            </span>
                          </div>

                          <div
                            onDragOver={(e) => {
                              e.preventDefault();
                              setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                            className={`border border-dashed rounded-xl sm:rounded-2xl p-3 sm:p-6 text-center transition-colors ${
                              isDragging
                                ? 'border-[#E2C194] bg-[#E2C194]/10'
                                : 'border-white/22 bg-white/[0.03] hover:border-[#E2C194]/70'
                            }`}
                          >
                            <input
                              ref={fileInputRef}
                              id="quote-photos"
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handleFileChange}
                              className="sr-only"
                            />
                            <Upload className="w-4 h-4 sm:w-5 sm:h-5 mx-auto text-[#E2C194] mb-1.5 sm:mb-2" aria-hidden="true" />
                            <p className="text-xs sm:text-sm text-white/90">
                              Drop room photos or floor plans, or{' '}
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="font-medium text-[#E2C194] underline underline-offset-4 cursor-pointer"
                              >
                                browse files
                              </button>
                            </p>
                            <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs text-white/50">
                              JPG, PNG, HEIC, or WebP · Up to 10 MB per photo
                            </p>
                          </div>

                          {errors.photos && (
                            <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-[#F4A29E]">{errors.photos}</p>
                          )}

                          {photos.length > 0 && (
                            <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {photos.map((photo) => (
                                <div
                                  key={photo.id}
                                  className="border border-white/12 rounded-xl overflow-hidden bg-[#181512]"
                                >
                                  <div className="aspect-[4/3] w-full bg-[#2B2520] overflow-hidden">
                                    <img
                                      src={photo.previewUrl}
                                      alt={`Uploaded preview of ${photo.name}`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="p-2 flex items-center justify-between gap-2">
                                    <div className="min-w-0">
                                      <p className="text-[11px] font-medium text-white truncate">
                                        {photo.name}
                                      </p>
                                      <p className="text-[10px] font-mono text-white/50">
                                        {photo.sizeLabel}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removePhoto(photo.id)}
                                      className="p-1 text-white/55 hover:text-[#F4A29E] shrink-0 cursor-pointer"
                                      aria-label={`Remove ${photo.name}`}
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Contact Details */}
                        <div className="pt-4 sm:pt-6 border-t border-white/10 space-y-3.5 sm:space-y-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                            <span className="text-xs sm:text-sm font-medium text-white">
                              Where are you currently based?
                            </span>
                            <div className="grid grid-cols-2 w-full sm:inline-flex sm:w-auto border border-white/15 rounded-full overflow-hidden p-0.5 sm:p-1 bg-white/[0.04]">
                              <button
                                type="button"
                                onClick={() => setClientStatus('ethiopia')}
                                className={`px-3 sm:px-4 py-1.5 text-[11.5px] sm:text-xs font-medium rounded-full transition-colors cursor-pointer text-center ${
                                  clientStatus === 'ethiopia'
                                    ? 'bg-[#E2C194] text-[#181512]'
                                    : 'text-white/70 hover:text-white'
                                }`}
                              >
                                In Ethiopia
                              </button>
                              <button
                                type="button"
                                onClick={() => setClientStatus('diaspora')}
                                className={`px-3 sm:px-4 py-1.5 text-[11.5px] sm:text-xs font-medium rounded-full transition-colors cursor-pointer text-center ${
                                  clientStatus === 'diaspora'
                                    ? 'bg-[#E2C194] text-[#181512]'
                                    : 'text-white/70 hover:text-white'
                                }`}
                              >
                                Living Abroad<span className="hidden sm:inline"> (Diaspora)</span>
                              </button>
                            </div>
                          </div>

                          {clientStatus === 'diaspora' && (
                            <div>
                              <label
                                htmlFor="quote-channel"
                                className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                              >
                                Preferred update channel
                              </label>
                              <select
                                id="quote-channel"
                                value={preferredChannel}
                                onChange={(e) => setPreferredChannel(e.target.value)}
                                className="w-full sm:w-72 h-10 sm:h-12 px-3 sm:px-3.5 text-[13px] sm:text-sm bg-[#27221D] border border-white/14 focus:border-[#E2C194] rounded-xl text-white"
                              >
                                <option value="WhatsApp Video">WhatsApp Video &amp; Weekly Photos</option>
                                <option value="Telegram">Telegram Group &amp; Photos</option>
                                <option value="Zoom Walkthrough">Zoom Walkthrough &amp; Email Report</option>
                                <option value="Email Report">Email PDF Photo Reports</option>
                              </select>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                            <div>
                              <label
                                htmlFor="quote-name"
                                className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                              >
                                Full name
                              </label>
                              <input
                                id="quote-name"
                                type="text"
                                value={fullName}
                                onChange={(e) => {
                                  setFullName(e.target.value);
                                  if (errors.fullName) {
                                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                                  }
                                }}
                                placeholder="Selamawit Tadesse"
                                className="w-full h-10 sm:h-12 px-3 sm:px-4 text-[13px] sm:text-sm bg-white/[0.05] border border-white/14 focus:border-[#E2C194] focus:bg-white/[0.08] rounded-xl text-white placeholder:text-white/38 transition-colors"
                              />
                              {errors.fullName && (
                                <p className="mt-1 text-[11px] sm:text-xs text-[#F4A29E]">{errors.fullName}</p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="quote-phone"
                                className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                              >
                                Phone or WhatsApp
                              </label>
                              <input
                                id="quote-phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => {
                                  setPhone(e.target.value);
                                  if (errors.phone) {
                                    setErrors((prev) => ({ ...prev, phone: undefined }));
                                  }
                                }}
                                placeholder="+251 911 000 000"
                                className="w-full h-10 sm:h-12 px-3 sm:px-4 text-[13px] sm:text-sm font-mono bg-white/[0.05] border border-white/14 focus:border-[#E2C194] focus:bg-white/[0.08] rounded-xl text-white placeholder:text-white/38 transition-colors"
                              />
                              {errors.phone && (
                                <p className="mt-1 text-[11px] sm:text-xs text-[#F4A29E]">{errors.phone}</p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="quote-email"
                              className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                            >
                              Email address
                            </label>
                            <input
                              id="quote-email"
                              type="email"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) {
                                  setErrors((prev) => ({ ...prev, email: undefined }));
                                }
                              }}
                              placeholder="name@example.com"
                              className="w-full h-10 sm:h-12 px-3 sm:px-4 text-[13px] sm:text-sm bg-white/[0.05] border border-white/14 focus:border-[#E2C194] focus:bg-white/[0.08] rounded-xl text-white placeholder:text-white/38 transition-colors"
                            />
                            {errors.email && (
                              <p className="mt-1 text-[11px] sm:text-xs text-[#F4A29E]">{errors.email}</p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="quote-notes"
                              className="block text-xs sm:text-sm font-medium text-white mb-1 sm:mb-1.5"
                            >
                              Target move-in date or notes (optional)
                            </label>
                            <textarea
                              id="quote-notes"
                              rows={2}
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              placeholder="Current condition (bare concrete, plaster started, etc.) or key holder details."
                              className="w-full p-3 sm:p-4 text-[13px] sm:text-sm bg-white/[0.05] border border-white/14 focus:border-[#E2C194] focus:bg-white/[0.08] rounded-xl text-white placeholder:text-white/38 transition-colors resize-y sm:min-h-[96px]"
                            />
                          </div>
                        </div>

                        <div className="pt-3.5 sm:pt-5 border-t border-white/10 flex flex-row items-center justify-between gap-2.5 sm:gap-4">
                          <button
                            type="button"
                            onClick={handleBackStep}
                            className="h-10 sm:h-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 sm:py-3 text-[12.5px] sm:text-sm font-medium text-white/85 bg-white/[0.05] border border-white/18 hover:border-[#E2C194] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                            <span>Back</span>
                          </button>

                          <button
                            type="submit"
                            className="h-10 sm:h-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-7 sm:py-3.5 text-[12.5px] sm:text-sm font-medium text-[#181512] bg-[#E2C194] hover:bg-[#d7b280] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_20px_rgba(226,193,148,0.22)] sm:shadow-[0_10px_24px_rgba(226,193,148,0.22)] group"
                          >
                            <span>
                              Submit Quote<span className="hidden sm:inline"> Request</span>
                            </span>
                            <ArrowRight
                              className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
