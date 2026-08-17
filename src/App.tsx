import React, { useState } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { About } from './components/About';
import { Events } from './components/Events';
import { CtaSection } from './components/CtaSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingInstagram } from './components/FloatingInstagram';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Mariages');

  const handleOpenQuote = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#0f0e0d] text-[#f7f3ec] flex flex-col selection:bg-[#c5a880] selection:text-[#0f0e0d] relative">
      {/* Top Gold Scroll Progress Bar (indicates scroll position like YouTube progress) */}
      <ScrollProgressBar />

      {/* Top Header */}
      <Header onOpenQuote={() => handleOpenQuote()} />

      {/* Main Content */}
      <main className="flex-grow w-full">
        {/* 1. HERO */}
        <Hero onOpenQuote={() => handleOpenQuote()} />

        {/* 2. HIGHLIGHTS */}
        <Highlights />

        {/* 3. À PROPOS */}
        <About onOpenQuote={() => handleOpenQuote()} />

        {/* 4. NOS ÉVÉNEMENTS */}
        <Events onSelectServiceForQuote={(serviceTitle) => handleOpenQuote(serviceTitle)} />

        {/* 5. CTA */}
        <CtaSection onOpenQuote={() => handleOpenQuote()} />

        {/* 6. CONTACT */}
        <Contact onOpenQuote={() => handleOpenQuote()} />
      </main>

      {/* 7. FOOTER */}
      <Footer />

      {/* 8. CIRCULAR FLOATING INSTAGRAM BUTTON (Bottom right) */}
      <FloatingInstagram />

      {/* Interactive Appointment Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        defaultService={selectedService}
      />
    </div>
  );
}
