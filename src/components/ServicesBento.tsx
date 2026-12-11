import { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck, KeyRound } from 'lucide-react';
import { CORE_SERVICES } from '../data/cleanMatrixData';
import { SafeImage } from './SafeImage';

interface ServicesBentoProps {
  onOpenQuote: (presetService?: string) => void;
}

type ServiceFilter = 'all' | 'commercial' | 'residential';

export function ServicesBento({ onOpenQuote }: ServicesBentoProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');

  const visibleServices = CORE_SERVICES.filter((service) => {
    if (filter === 'all') return true;
    return service.category === filter;
  });

  return (
    <section id="services" className="bg-[#0E2017] py-20 lg:py-28 text-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header Row + Functional Segmented Filter */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7BD658] uppercase">
              Core Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Mechanized Cleaning &amp; Certified Pest Control
            </h2>
          </div>

          {/* Functional Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter cleaning capabilities"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#152D21] p-1"
          >
            {[
              { id: 'all' as const, label: 'All Capabilities' },
              { id: 'commercial' as const, label: 'Commercial & Campus' },
              { id: 'residential' as const, label: 'Residential & Pest' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68C446] ${
                    active
                      ? 'bg-[#68C446] text-[#0B1912]'
                      : 'text-[#C8D6CD] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const isWide = service.spanWide && filter === 'all';
            const hasImage = Boolean(service.image);

            if (isWide && hasImage) {
              return (
                <article
                  key={service.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#152D21] lg:col-span-2 md:flex-row"
                >
                  <div className="relative h-64 w-full shrink-0 overflow-hidden md:h-auto md:w-[46%]">
                    <SafeImage
                      src={service.image!}
                      alt={service.imageAlt || service.title}
                      fallbackTitle={service.title}
                      darkFallback
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                    <div>
                      <span className="font-mono text-xs font-medium text-[#7BD658]">
                        {service.index}. Capability
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C8D6CD]">
                        {service.summary}
                      </p>
                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-[#E5EDE8]">
                            <Check className="h-4 w-4 shrink-0 text-[#68C446]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(service.title)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#68C446] px-4 py-2.5 text-xs font-semibold text-[#0B1912] transition-colors duration-150 hover:bg-[#7BD658] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Request Service Quote</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            }

            if (hasImage) {
              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#152D21]"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <SafeImage
                        src={service.image!}
                        alt={service.imageAlt || service.title}
                        fallbackTitle={service.title}
                        darkFallback
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 lg:p-7">
                      <span className="font-mono text-xs font-medium text-[#7BD658]">
                        {service.index}. Capability
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#C8D6CD]">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-white/10 px-6 py-4 lg:px-7">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7BD658] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Get Quote for {service.title.split(' ')[0]}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            }

            // Typographic & Vector-accented card for slots beyond the 6-image budget
            const Icon = service.id === 'pest-management' ? ShieldCheck : KeyRound;
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-white/10 bg-[#13261C] p-7 lg:p-8 ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#7BD658]">
                      {service.index}. Specialized Protocol
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#1B3829]">
                      <Icon className="h-5 w-5 text-[#68C446]" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C8D6CD]">
                    {service.summary}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-[#E5EDE8]">
                        <Check className="h-4 w-4 shrink-0 text-[#68C446]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs text-[#9AB0A2]">
                    Available across all 18 Coimbatore service zones
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7BD658] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Inspection</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
