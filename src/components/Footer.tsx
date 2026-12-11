import { Mail, MapPin, Phone } from 'lucide-react';
import { COIMBATORE_HUBS } from '../data/cleanMatrixData';

export function Footer() {
  return (
    <footer className="bg-[#0E2017] text-[#C8D6CD]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#" className="font-display text-xl font-semibold tracking-tight text-white">
              Clean Matrix
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9EB2A6]">
              Mechanized deep cleaning, recurring corporate facility care, and eco-certified pest
              control engineered for residences, offices, and campuses across Coimbatore.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Core Services
                </a>
              </li>
              <li>
                <a href="#specializations" className="hover:text-white transition-colors">
                  Property Protocols
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-white transition-colors">
                  Packages &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ &amp; Estimate
                </a>
              </li>
            </ul>
          </div>

          {/* Service Hubs */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Coimbatore Service Hubs
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#9EB2A6]">
              {COIMBATORE_HUBS.slice(0, 12).join(' · ')}
            </p>
          </div>

          {/* Contact & HQ */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Headquarters</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#68C446]" aria-hidden="true" />
                <span>
                  No. 42, Avinashi Road, Peelamedu / RS Puram, Coimbatore, Tamil Nadu - 641004
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#68C446]" aria-hidden="true" />
                <a href="tel:+919566666199" className="tabular-nums hover:text-white">
                  +91 95666 66199 / +91 95004 75788
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#68C446]" aria-hidden="true" />
                <a href="mailto:info@cleanmatrix.in" className="hover:text-white">
                  info@cleanmatrix.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#899E91] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Clean Matrix Facility Services. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#faq" className="hover:text-white transition-colors">
              Service Guarantee
            </a>
            <a href="#packages" className="hover:text-white transition-colors">
              Corporate SLAs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
