import { ArrowRight, PhoneCall } from 'lucide-react';
import { IMAGES } from '../data/cleanMatrixData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenQuote: (presetService?: string) => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[680px] lg:min-h-[820px] flex-col justify-between overflow-hidden bg-[#0E2017] pt-28 pb-12 text-white">
      {/* Full-bleed background photography with measured contrast scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={IMAGES.hero}
          alt="Clean Matrix uniformed facility care team detailing floor-to-ceiling architectural glass in a modern corporate atrium"
          fallbackTitle="Clean Matrix Corporate Facility Care"
          darkFallback
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1912]/95 via-[#0E2017]/80 to-[#0B1912]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1912]/95 via-transparent to-[#0B1912]/60"
        />
      </div>

      {/* Main Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 py-12 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-[#7BD658]">
            Coimbatore Facility Care · German Machinery · Eco-Certified Formulations
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-white"
            style={{ fontSize: 'clamp(2.35rem, 4.5vw, 4rem)', lineHeight: 1.08 }}
          >
            Precision Hygiene for Corporate Spaces &amp; Modern Residences.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D2DDD6] sm:text-lg">
            Mechanized deep cleaning, recurring facility housekeeping, and certified pest control
            across RS Puram, Peelamedu, Saravanampatti, and 15+ Coimbatore hubs—delivered with
            supervisor sign-off on every shift.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenQuote('Mechanized Deep Cleaning')}
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#68C446] px-6 py-3.5 text-sm font-semibold text-[#0B1912] transition-colors duration-150 hover:bg-[#7BD658] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Book a Site Audit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68C446]"
            >
              View Monthly &amp; Deep Clean Plans
            </a>

            <a
              href="tel:+919566666199"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#D2DDD6] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <PhoneCall className="h-4 w-4 text-[#68C446]" aria-hidden="true" />
              <span className="tabular-nums">+91 95666 66199</span>
            </a>
          </div>
        </div>
      </div>

      {/* Grounded Editorial Proof Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-t border-white/15 pt-7 sm:grid-cols-3">
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">
              4.9 / 5.0 Client Rating
            </p>
            <p className="mt-1 text-sm text-[#B8C7BE]">
              Verified across 2,500+ Coimbatore residential &amp; IT park audits
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">
              100% Eco-Certified Chemistry
            </p>
            <p className="mt-1 text-sm text-[#B8C7BE]">
              Diversey biodegradable solutions safe for workspaces, children &amp; pets
            </p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">
              18 Active Coimbatore Hubs
            </p>
            <p className="mt-1 text-sm text-[#B8C7BE]">
              Rapid dispatch across RS Puram, Peelamedu, Saravanampatti &amp; Race Course
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
