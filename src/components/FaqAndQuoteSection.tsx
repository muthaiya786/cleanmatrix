import React, { useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { COIMBATORE_HUBS, FAQS } from '../data/cleanMatrixData';

const SERVICE_OPTIONS = [
  { label: 'Mechanized Deep Cleaning', baseRatePerSqFt: 6 },
  { label: 'Commercial & IT Workspace Care', baseRatePerSqFt: 5 },
  { label: 'Residential & Villa Housekeeping', baseRatePerSqFt: 4 },
  { label: 'Schools, Colleges & Campuses', baseRatePerSqFt: 4.5 },
  { label: 'Certified Pest Control', baseRatePerSqFt: 3 },
  { label: 'Move-In / Post-Construction Handover', baseRatePerSqFt: 7 },
];

export function FaqAndQuoteSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hub, setHub] = useState(COIMBATORE_HUBS[0]);
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0].label);
  const [areaSqFt, setAreaSqFt] = useState(1400);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedServiceObj =
    SERVICE_OPTIONS.find((s) => s.label === serviceType) ?? SERVICE_OPTIONS[0];
  const estimatedInr = Math.max(1999, Math.round((areaSqFt * selectedServiceObj.baseRatePerSqFt) / 100) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name or company name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile or office phone number.');
      return;
    }
    setErrorMsg('');
    const refCode = `CM-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <section id="faq" className="bg-[#F7F8F5] py-20 lg:py-28 text-[#121C16]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#121C16]">
              Clear Answers Before We Dispatch
            </h2>

            <div className="mt-8 divide-y divide-[#E3E7DF] border-y border-[#E3E7DF]">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#347A1F] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#347A1F]"
                    >
                      <span className="font-display text-base font-semibold text-[#121C16]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#4A5950] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#347A1F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#4A5950]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Instant Quote Estimator & Lead Form */}
          <div className="rounded-2xl border border-[#E3E7DF] bg-white p-7 sm:p-9 lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
              Instant Estimate &amp; Callback
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#121C16]">
              Calculate &amp; Book Your Clean Matrix Visit
            </h3>

            {submittedRef ? (
              <div className="mt-8 rounded-xl border border-[#CBDCC4] bg-[#F1F7EE] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#347A1F]" aria-hidden="true" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[#121C16]">
                      Audit Request Confirmed ({submittedRef})
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#34453B]">
                      Thank you, <span className="font-semibold">{name}</span>. Our {hub} route
                      supervisor will call <span className="font-mono font-semibold">{phone}</span>{' '}
                      within 15 minutes regarding your <span className="font-semibold">{serviceType}</span>{' '}
                      ({areaSqFt.toLocaleString('en-IN')} sq.ft · Est. ₹
                      {estimatedInr.toLocaleString('en-IN')}).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName('');
                        setPhone('');
                      }}
                      className="mt-5 rounded-lg bg-[#152D21] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3F2E] cursor-pointer"
                    >
                      Submit Another Estimate
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-semibold text-[#243229]">
                      Full Name or Organization
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik / Meridian Tech"
                      className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] placeholder:text-[#7D8B82] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#243229]">
                      Phone Number (10 digits)
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98422 XXXXX"
                      className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] placeholder:text-[#7D8B82] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-hub" className="block text-xs font-semibold text-[#243229]">
                      Coimbatore Hub
                    </label>
                    <select
                      id="quote-hub"
                      value={hub}
                      onChange={(e) => setHub(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                    >
                      {COIMBATORE_HUBS.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-service" className="block text-xs font-semibold text-[#243229]">
                      Service Protocol
                    </label>
                    <select
                      id="quote-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Area Slider + Live Estimate Readout */}
                <div className="rounded-xl border border-[#E3E7DF] bg-[#F7F8F5] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="quote-area" className="text-xs font-semibold text-[#243229]">
                      Approximate Floor Area
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#121C16] tabular-nums">
                      {areaSqFt.toLocaleString('en-IN')} sq.ft
                    </span>
                  </div>
                  <input
                    id="quote-area"
                    type="range"
                    min={600}
                    max={10000}
                    step={200}
                    value={areaSqFt}
                    onChange={(e) => setAreaSqFt(Number(e.target.value))}
                    className="mt-3 w-full accent-[#152D21] cursor-pointer"
                  />
                  <div className="mt-3 flex items-baseline justify-between border-t border-[#E3E7DF] pt-3">
                    <span className="text-xs text-[#4A5950]">Indicative Estimate (incl. machinery)</span>
                    <span className="font-mono text-xl font-semibold text-[#152D21] tabular-nums">
                      ₹{estimatedInr.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#152D21] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3F2E] cursor-pointer"
                >
                  Confirm Callback &amp; Lock Estimate
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
