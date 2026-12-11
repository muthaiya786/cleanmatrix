import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { COIMBATORE_HUBS } from '../data/cleanMatrixData';

interface QuoteModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

export function QuoteModal({ isOpen, initialService, onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hub, setHub] = useState(COIMBATORE_HUBS[0]);
  const [service, setService] = useState(initialService || 'Mechanized Deep Cleaning');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name or organization.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    setConfirmedId(`CM-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const resetAndClose = () => {
    setConfirmedId(null);
    setError('');
    setName('');
    setPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1912]/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#E3E7DF] bg-white p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close booking modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E3E7DF] text-[#4A5950] hover:bg-[#F7F8F5] hover:text-[#121C16] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedId ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF5E5]">
              <CheckCircle2 className="h-6 w-6 text-[#347A1F]" />
            </div>
            <h3 id="quote-modal-title" className="mt-4 font-display text-2xl font-semibold text-[#121C16]">
              Request Logged · {confirmedId}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A5950]">
              Our <span className="font-semibold text-[#121C16]">{hub}</span> dispatch supervisor
              will reach out on <span className="font-mono font-semibold">{phone}</span> shortly
              with an itemized quote for <span className="font-semibold">{service}</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-lg bg-[#152D21] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E3F2E] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#347A1F] uppercase">
              Clean Matrix Dispatch
            </p>
            <h3 id="quote-modal-title" className="mt-1.5 font-display text-2xl font-semibold text-[#121C16]">
              Book a Site Audit or Service
            </h3>
            <p className="mt-1 text-sm text-[#4A5950]">
              Transparent Coimbatore pricing with German machinery and supervisor sign-off.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="modal-service" className="block text-xs font-semibold text-[#243229]">
                  Selected Service / Plan
                </label>
                <input
                  id="modal-service"
                  type="text"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm font-medium text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-[#243229]">
                    Your Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#243229]">
                    Mobile Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 95666 XXXXX"
                    className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-hub" className="block text-xs font-semibold text-[#243229]">
                  Coimbatore Area / Hub
                </label>
                <select
                  id="modal-hub"
                  value={hub}
                  onChange={(e) => setHub(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                >
                  {COIMBATORE_HUBS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="modal-notes" className="block text-xs font-semibold text-[#243229]">
                  Property Size or Notes (Optional)
                </label>
                <input
                  id="modal-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. 3 BHK villa, overnight office shift, weekend slot"
                  className="mt-1.5 w-full rounded-lg border border-[#D4DBD0] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#121C16] focus:border-[#347A1F] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-[#68C446] px-5 py-3 text-sm font-semibold text-[#0B1912] transition-colors hover:bg-[#7BD658] cursor-pointer"
              >
                Request Immediate Callback
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
