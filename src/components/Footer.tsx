import { ArrowRight, ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';

const COMPANY_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How We Work' },
  { href: '#progress', label: 'Progress Photos' },
  { href: '#clients', label: 'Client Stories' },
] as const;

const SERVICE_LINKS = [
  'Gypsum & Ceiling',
  'Painting & Finishes',
  'Tiling',
  'Flooring',
  'Doors & Windows',
  'Kitchen Cabinets',
  'Bathrooms',
  'Electrical & Plumbing',
] as const;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#100E0C] text-[#EAE5DD] border-t border-white/10">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Mobile-only compact executive footer */}
        <div className="sm:hidden py-7 space-y-5">
          {/* Brand + primary actions */}
          <div className="space-y-3.5">
            <a
              href="#top"
              className="inline-flex items-center shrink-0"
              aria-label="Mastewal Finishing — Back to top"
            >
              <img
                src="/assets/aistudio/mastewal_logo_branded.png"
                alt="Mastewal Finishing — Building Beauty, Finishing Perfection"
                className="h-14 w-auto object-contain"
              />
            </a>

            <p className="text-[12px] leading-[1.55] text-white/62 max-w-[320px]">
              Turning unfinished homes across Ethiopia into move-in ready spaces with
              transparent quotes and weekly progress photos.
            </p>

            <div className="flex items-center gap-2">
              <a
                href="#quote"
                className="h-8 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full text-[11px] font-medium text-[#181512] bg-[#E2C194] active:bg-[#d7b280] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href="tel:+251911248610"
                className="h-8 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full text-[11px] font-medium text-white/90 bg-white/[0.05] border border-white/14 active:border-[#E2C194] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3 h-3 text-[#E2C194]" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </div>

          {/* Balanced navigation links */}
          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#E2C194]">
              Company
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-white/75">
              {COMPANY_LINKS.map((link) => (
                <li key={`mobile-${link.href}`}>
                  <a href={link.href} className="active:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Balanced 2x4 services grid */}
          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#E2C194]">
              Finishing Services
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[12px] text-white/75">
              {SERVICE_LINKS.map((name) => (
                <li key={`mobile-${name}`}>
                  <a
                    href="#services"
                    className="active:text-white transition-colors truncate block"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact Addis Ababa office card */}
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#E2C194]">
              Addis Ababa Office
            </p>
            <div className="flex items-start gap-2 text-[11.5px] text-white/72">
              <MapPin className="w-3.5 h-3.5 text-[#E2C194] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug">
                Bole Sub-City, Woreda 03, Cameroon St, Addis Ababa
              </span>
            </div>
            <div className="pt-1.5 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <a
                href="tel:+251911248610"
                className="inline-flex items-center gap-1.5 font-mono text-white/90"
              >
                <Phone className="w-3 h-3 text-[#E2C194] shrink-0" aria-hidden="true" />
                <span>+251 911 248 610</span>
              </a>
              <a
                href="mailto:info@mastewalfinishing.et"
                className="inline-flex items-center gap-1.5 text-white/75 truncate"
              >
                <Mail className="w-3 h-3 text-[#E2C194] shrink-0" aria-hidden="true" />
                <span className="truncate">info@mastewalfinishing.et</span>
              </a>
            </div>
            <div className="flex items-center gap-1.5 text-[10.5px] text-white/50">
              <Clock className="w-3 h-3 text-[#E2C194]/80 shrink-0" aria-hidden="true" />
              <span>Mon – Sat · 08:30 – 17:30 EAT</span>
            </div>
          </div>

          {/* Mobile legal bar */}
          <div className="pt-3.5 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] text-white/55">
                © {new Date().getFullYear()} Mastewal Finishing
              </p>
              <button
                type="button"
                onClick={scrollToTop}
                className="h-6 inline-flex items-center gap-1 px-2 rounded-full border border-white/14 bg-white/[0.04] text-[10px] text-white/75 active:border-[#E2C194] active:text-[#E2C194] transition-colors shrink-0 cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="w-2.5 h-2.5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[10.5px] text-white/40">
              Serving Addis Ababa · Hawassa · Adama · Bahir Dar
            </p>
          </div>
        </div>

        {/* Tablet & Desktop footer (unchanged) */}
        <div className="hidden sm:grid py-10 lg:py-12 sm:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 lg:gap-10">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center shrink-0 group"
              aria-label="Mastewal Finishing — Back to top"
            >
              <img
                src="/assets/aistudio/mastewal_logo_branded.png"
                alt="Mastewal Finishing — Building Beauty, Finishing Perfection"
                className="h-28 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </a>

            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              Turning unfinished houses, apartments, and condominiums across Ethiopia
              into move-in ready homes with transparent quotes and weekly progress
              photos.
            </p>

            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#181512] bg-[#E2C194] hover:bg-[#d7b280] transition-colors whitespace-nowrap shrink-0 group"
            >
              <span>Request a Finishing Quote</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Navigation links */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <p className="text-xs font-medium text-[#E2C194]">Company</p>
            <ul className="space-y-2 text-sm text-white/75">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#E2C194]">Finishing Services</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/75">
              {SERVICE_LINKS.map((name) => (
                <li key={name}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors truncate block"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Addis Ababa contact details */}
          <div className="col-span-2 lg:col-span-3 space-y-3 pt-4 border-t border-white/10 lg:pt-0 lg:border-t-0">
            <p className="text-xs font-medium text-[#E2C194]">Addis Ababa Office</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E2C194] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">
                  Bole Sub-City, Woreda 03, Cameroon St, Addis Ababa, Ethiopia
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E2C194] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+251911248610"
                  className="font-mono text-white/90 hover:text-[#E2C194] transition-colors"
                >
                  +251 911 248 610
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E2C194] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@mastewalfinishing.et"
                  className="hover:text-[#E2C194] transition-colors truncate"
                >
                  info@mastewalfinishing.et
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E2C194] shrink-0" aria-hidden="true" />
                <span className="text-xs text-white/60">
                  Mon – Sat · 08:30 – 17:30 EAT
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet compact bottom legal bar (desktop/tablet) */}
        <div className="hidden sm:flex py-4 border-t border-white/10 flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Mastewal Finishing. All rights reserved.</p>

          <p className="text-xs text-white/55">
            Serving Addis Ababa, Hawassa, Adama &amp; Bahir Dar
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#E2C194] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
