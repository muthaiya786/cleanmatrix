import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/cleanMatrixData';

interface PackagesSectionProps {
  onOpenQuote: (presetService?: string) => void;
}

export function PackagesSection({ onOpenQuote }: PackagesSectionProps) {
  const [billingMode, setBillingMode] = useState<'monthly' | 'onetime'>('monthly');

  return (
    <section id="packages" className="bg-[#F7F8F5] py-20 lg:py-28 text-[#121C16]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header + Billing Segmented Control */}
        <div className="flex flex-col gap-6 border-b border-[#E3E7DF] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
              Plans &amp; Transparent Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#121C16] sm:text-4xl">
              Packages &amp; Smart Combo Offers
            </h2>
            <p className="mt-2.5 text-sm text-[#4A5950]">
              All-inclusive mechanized scrubbing, eco-certified formulations, and zero hidden charges.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Service frequency"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#DCE1D7] bg-white p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={billingMode === 'monthly'}
              onClick={() => setBillingMode('monthly')}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                billingMode === 'monthly'
                  ? 'bg-[#13291E] text-white'
                  : 'text-[#4A5950] hover:text-[#121C16]'
              }`}
            >
              Monthly Maintenance
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={billingMode === 'onetime'}
              onClick={() => setBillingMode('onetime')}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                billingMode === 'onetime'
                  ? 'bg-[#13291E] text-white'
                  : 'text-[#4A5950] hover:text-[#121C16]'
              }`}
            >
              One-Time Deep Clean
            </button>
          </div>
        </div>

        {/* 3-Column Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.recommended);
            const price = billingMode === 'monthly' ? tier.monthlyPrice : tier.oneTimePrice;
            const unit = billingMode === 'monthly' ? tier.unitMonthly : tier.unitOneTime;
            const features =
              billingMode === 'monthly' ? tier.featuresMonthly : tier.featuresOneTime;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl p-8 ${
                  isHighlighted
                    ? 'bg-[#13291E] text-white'
                    : 'border border-[#E3E7DF] bg-white text-[#121C16]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold">{tier.name}</h3>
                    {isHighlighted && (
                      <span className="text-xs font-semibold text-[#7BD658]">Recommended</span>
                    )}
                  </div>
                  <p
                    className={`mt-1 text-sm ${
                      isHighlighted ? 'text-[#B8C7BE]' : 'text-[#5A6A60]'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div
                    className={`mt-6 flex items-baseline gap-2 border-b pb-6 ${
                      isHighlighted ? 'border-white/15' : 'border-[#E3E7DF]'
                    }`}
                  >
                    <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                    <span
                      className={`text-sm ${
                        isHighlighted ? 'text-[#B8C7BE]' : 'text-[#5A6A60]'
                      }`}
                    >
                      {unit}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-[#68C446]' : 'text-[#347A1F]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isHighlighted ? 'text-[#E5EDE8]' : 'text-[#2C3A31]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(
                        `${tier.name} (${billingMode === 'monthly' ? 'Monthly Plan' : 'One-Time Deep Clean'})`
                      )
                    }
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#68C446] text-[#0B1912] hover:bg-[#7BD658]'
                        : 'bg-[#152D21] text-white hover:bg-[#1E3F2E]'
                    }`}
                  >
                    <span>Book {tier.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Corporate Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E3E7DF] bg-white p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#121C16]">
              Managing a corporate IT park, school, or multi-storey facility?
            </h3>
            <p className="mt-1 text-sm text-[#4A5950]">
              We structure custom per-sq.ft retainers and GST-compliant annual hygiene SLAs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote('Custom Commercial SLA')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#152D21] px-5 py-2.5 text-sm font-semibold text-[#152D21] transition-colors hover:bg-[#152D21] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Custom Corporate Quote
          </button>
        </div>
      </div>
    </section>
  );
}
