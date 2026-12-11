import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/cleanMatrixData';
import { SafeImage } from './SafeImage';

interface AboutAndMetricsProps {
  onOpenQuote: (presetService?: string) => void;
}

const KPI_METRICS = [
  {
    value: '2,500+',
    label: 'Verified Property Audits',
    detail: 'Completed across residences & IT campuses',
    highlighted: false,
  },
  {
    value: '10K+',
    label: 'Mechanized Service Hours',
    detail: 'Single-disc scrubbing & HEPA extraction',
    highlighted: true,
  },
  {
    value: '98%',
    label: 'Supervisor Sign-Off Rate',
    detail: 'First-visit inspection pass score',
    highlighted: false,
  },
  {
    value: '18',
    label: 'Coimbatore Dispatch Hubs',
    detail: 'Dedicated vetted crew coverage',
    highlighted: false,
  },
];

export function AboutAndMetrics({ onOpenQuote }: AboutAndMetricsProps) {
  return (
    <section id="about" className="bg-[#F7F8F5] py-20 lg:py-28 text-[#121C16]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Editorial Eyebrow */}
        <div className="border-b border-[#E3E7DF] pb-4 mb-12 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
            About Clean Matrix
          </span>
          <span className="text-xs font-medium text-[#5A6A60]">
            Peelamedu &amp; RS Puram Headquarters · ISO-Aligned Protocols
          </span>
        </div>

        {/* 2-Column Balanced Split (items-stretch for equal visual height) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#E3E7DF] bg-white">
              <SafeImage
                src={IMAGES.aboutTeam}
                alt="Three uniformed Clean Matrix facility care specialists inside a modern architectural lobby"
                fallbackTitle="Clean Matrix Vetted Care Specialists"
                className="h-full w-full min-h-[320px] object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6 lg:pl-4">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#121C16] sm:text-4xl">
                Experience Mechanized Cleaning Built for Modern Spaces
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#4A5950]">
                Clean Matrix delivers reliable, supervisor-inspected hygiene tailored to your
                facility. Whether managing an overnight IT workspace schedule, an academic campus,
                or a family residence, our background-verified crews pair German single-disc scrubbers
                with biodegradable Diversey solutions so every surface stays spotless.
              </p>

              {/* Hairline-separated principles (no nested card borders) */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E3E7DF] pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#121C16]">
                    Our Operational Standard
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5950]">
                    Keep the same vetted crew for recurring visits, backed by transparent upfront
                    pricing and zero hidden charges.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#121C16]">
                    Our Environmental Pledge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5950]">
                    Food-grade, low-VOC formulations engineered to protect natural stone, electronics,
                    children, and pets.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote('Facility Care Consultation')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#152D21] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3F2E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#347A1F]"
              >
                <span>Schedule Site Inspection</span>
                <ArrowRight className="h-4 w-4 text-[#7BD658]" aria-hidden="true" />
              </button>
              <a
                href="#specializations"
                className="text-sm font-semibold text-[#152D21] underline decoration-[#68C446] decoration-2 underline-offset-4 hover:text-[#347A1F] whitespace-nowrap shrink-0"
              >
                Explore Property Protocols
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column KPI Strip directly below */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_METRICS.map((metric) => (
            <div
              key={metric.label}
              className={`flex flex-col justify-between rounded-2xl p-6 transition-transform duration-150 ${
                metric.highlighted
                  ? 'bg-[#13291E] text-white'
                  : 'border border-[#E3E7DF] bg-white text-[#121C16]'
              }`}
            >
              <div>
                <p
                  className={`text-sm font-medium ${
                    metric.highlighted ? 'text-[#B8C7BE]' : 'text-[#4A5950]'
                  }`}
                >
                  {metric.label}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    metric.highlighted ? 'text-[#89A093]' : 'text-[#6A786F]'
                  }`}
                >
                  {metric.detail}
                </p>
              </div>
              <p
                className={`mt-8 font-display text-4xl font-semibold tracking-tight tabular-nums ${
                  metric.highlighted ? 'text-white' : 'text-[#121C16]'
                }`}
              >
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
