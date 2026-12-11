import { useState } from 'react';
import { ArrowRight, Check, Clock, PhoneCall } from 'lucide-react';
import { PROPERTY_SPECS } from '../data/cleanMatrixData';
import { SafeImage } from './SafeImage';

interface PropertySpecializationsProps {
  onOpenQuote: (presetService?: string) => void;
}

export function PropertySpecializations({ onOpenQuote }: PropertySpecializationsProps) {
  const [activeId, setActiveId] = useState<string>(PROPERTY_SPECS[0].id);
  const activeSpec =
    PROPERTY_SPECS.find((item) => item.id === activeId) ?? PROPERTY_SPECS[0];

  return (
    <section id="specializations" className="bg-white py-20 lg:py-28 text-[#121C16]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-4 border-b border-[#E3E7DF] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
              Property Specializations
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#121C16] sm:text-4xl">
              Protocols Calibrated to Your Property &amp; Footfall
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5950]">
            Select a property category to inspect our equipment checklist, operational window, and
            hygiene standards across Coimbatore.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Vertical Selector */}
          <div
            role="tablist"
            aria-label="Property Specializations"
            className="flex flex-col divide-y divide-[#E3E7DF] rounded-2xl border border-[#E3E7DF] bg-[#F7F8F5] p-2 lg:col-span-5"
          >
            {PROPERTY_SPECS.map((spec) => {
              const selected = spec.id === activeSpec.id;
              return (
                <button
                  key={spec.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(spec.id)}
                  className={`flex w-full items-start justify-between gap-4 rounded-xl px-5 py-5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#347A1F] ${
                    selected
                      ? 'bg-[#13291E] text-white'
                      : 'text-[#121C16] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-xs font-medium ${
                          selected ? 'text-[#7BD658]' : 'text-[#347A1F]'
                        }`}
                      >
                        {spec.index}
                      </span>
                      <h3 className="font-display text-lg font-semibold">{spec.title}</h3>
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        selected ? 'text-[#B8C7BE]' : 'text-[#5A6A60]'
                      }`}
                    >
                      {spec.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                      selected ? 'translate-x-0.5 text-[#7BD658]' : 'text-[#89978E]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E3E7DF] bg-[#F7F8F5] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E3E7DF] bg-white">
                <SafeImage
                  src={activeSpec.image}
                  alt={activeSpec.imageAlt}
                  fallbackTitle={activeSpec.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E7DF] pb-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#347A1F]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{activeSpec.sla}</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#121C16] tabular-nums">
                  {activeSpec.rateHint}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#121C16]">
                {activeSpec.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5950] sm:text-base">
                {activeSpec.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeSpec.checklist.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#243229]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#347A1F]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E3E7DF] pt-6">
              <button
                type="button"
                onClick={() => onOpenQuote(activeSpec.title)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#152D21] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3F2E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book {activeSpec.title}</span>
                <ArrowRight className="h-4 w-4 text-[#7BD658]" aria-hidden="true" />
              </button>

              <a
                href="tel:+919566666199"
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD4C5] bg-white px-4 py-3 text-sm font-medium text-[#121C16] transition-colors hover:bg-[#EAEFE7] whitespace-nowrap shrink-0"
              >
                <PhoneCall className="h-4 w-4 text-[#347A1F]" aria-hidden="true" />
                <span>Call Dispatch</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
