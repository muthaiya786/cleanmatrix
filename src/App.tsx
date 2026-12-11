import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndMetrics } from './components/AboutAndMetrics';
import { ServicesBento } from './components/ServicesBento';
import { PropertySpecializations } from './components/PropertySpecializations';
import { PackagesSection } from './components/PackagesSection';
import { ProcessAndProof } from './components/ProcessAndProof';
import { FaqAndQuoteSection } from './components/FaqAndQuoteSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Mechanized Deep Cleaning');

  const handleOpenQuote = (presetService?: string) => {
    setSelectedService(presetService || 'Mechanized Deep Cleaning');
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5] text-[#121C16]">
      <Navbar onOpenQuote={handleOpenQuote} />

      <main>
        <HeroSection onOpenQuote={handleOpenQuote} />
        <AboutAndMetrics onOpenQuote={handleOpenQuote} />
        <ServicesBento onOpenQuote={handleOpenQuote} />
        <PropertySpecializations onOpenQuote={handleOpenQuote} />
        <PackagesSection onOpenQuote={handleOpenQuote} />
        <ProcessAndProof />
        <FaqAndQuoteSection />
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialService={selectedService}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
