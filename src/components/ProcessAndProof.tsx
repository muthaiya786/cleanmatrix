import { TESTIMONIALS } from '../data/cleanMatrixData';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Select Service or Request Audit',
    description:
      'Choose a residential package or schedule a complimentary site walkthrough for offices, campuses, and turnkey handovers.',
  },
  {
    step: '02',
    title: 'Instant Quote & Supervisor Dispatch',
    description:
      'Receive a transparent itemised estimate, verified crew manifest, and guaranteed arrival ETA via phone or email.',
  },
  {
    step: '03',
    title: 'Mechanized Clean & Sign-Off',
    description:
      'Our team executes the German single-disc and HEPA checklist, concluding with an on-site supervisor inspection walkthrough.',
  },
];

export function ProcessAndProof() {
  return (
    <section className="bg-white py-20 lg:py-28 text-[#121C16]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* 3-Step Working Process */}
        <div className="border-b border-[#E3E7DF] pb-8">
          <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#121C16] sm:text-4xl">
            From Instant Estimate to Supervisor Sign-Off
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[#E3E7DF] pb-16 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="flex flex-col justify-between">
              <div>
                <span className="font-mono text-sm font-semibold text-[#347A1F] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#121C16]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5950]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Attributable Client Evidence */}
        <div className="mt-16 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
              Verified Client Outcomes
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#121C16]">
              Trusted Across Coimbatore Homes &amp; Workspaces
            </h2>
          </div>
          <p className="font-mono text-xs font-medium text-[#5A6A60] tabular-nums">
            4.9 / 5.0 average across 2,500+ post-clean audits
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E3E7DF] bg-[#F7F8F5] p-7"
            >
              <div>
                <p className="text-xs font-medium text-[#347A1F]">{item.outcome}</p>
                <p className="mt-3 text-base leading-relaxed text-[#1F2C24]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 flex items-center justify-between border-t border-[#E3E7DF] pt-4">
                <div>
                  <p className="font-display text-sm font-semibold text-[#121C16]">{item.name}</p>
                  <p className="text-xs text-[#5A6A60]">
                    {item.role} · {item.location}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#347A1F] tabular-nums">
                  5.0 ★
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
