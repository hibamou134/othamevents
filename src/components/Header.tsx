import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, MessageCircle, Calendar } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, openWhatsAppAppointment } from '../data';

interface HeaderProps {
  onOpenQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'À propos', href: '#a-propos' },
    { name: 'Nos événements', href: '#evenements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0f0e0d]/95 backdrop-blur-md border-b border-[#c5a880]/20 py-2.5 shadow-2xl'
            : 'bg-gradient-to-b from-[#0f0e0d]/95 via-[#0f0e0d]/60 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* LEFT SIDE: Royal Monogram Crest + Brand Name + "— TRAITEUR —" */}
            <a
              id="header-logo-link"
              href="#accueil"
              className="flex items-center space-x-2.5 sm:space-x-3.5 group cursor-pointer select-none"
            >
              {/* Gold Crest with Crown and Monogram */}
              <div className="relative flex items-center justify-center shrink-0">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#d4af37]/80 overflow-hidden bg-[#171513] flex items-center justify-center p-0.5 shadow-md shadow-[#d4af37]/20 group-hover:border-[#f3e6cf] group-hover:scale-105 transition-all duration-300">
                  <img
                    src={IMAGES.logo}
                    alt="Emblème Othamevents Traiteur"
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col text-left">
                <span className="font-serif-luxury tracking-[0.2em] sm:tracking-[0.24em] text-xs sm:text-base lg:text-lg uppercase font-bold text-[#f7f3ec] group-hover:text-[#d4af37] transition-colors leading-tight">
                  OTHAMEVENTS
                </span>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="w-4 sm:w-6 h-[1px] bg-[#d4af37]/60" />
                  <span className="text-[7.5px] sm:text-[9px] tracking-[0.34em] uppercase text-[#d4af37] font-medium">
                    TRAITEUR
                  </span>
                  <span className="w-4 sm:w-6 h-[1px] bg-[#d4af37]/60" />
                </div>
              </div>
            </a>

            {/* RIGHT SIDE: Navigation Links, Phone, and WhatsApp RDV Button */}
            <div className="flex items-center space-x-3 sm:space-x-5 lg:space-x-7">
              {/* Desktop Nav Links */}
              <nav className="hidden md:flex items-center space-x-5 lg:space-x-7">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-xs uppercase tracking-[0.22em] text-[#dcd5c9] hover:text-[#d4af37] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#d4af37] hover:after:w-full after:transition-all after:duration-300 font-medium"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              {/* Action Icons (Phone & WhatsApp RDV Button) */}
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                {/* Phone Icon Button */}
                <a
                  id="header-phone-round-btn"
                  href={BUSINESS_INFO.phoneTel}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#d4af37]/70 hover:border-[#f3e6cf] bg-[#1a1815]/80 hover:bg-[#25221e] text-[#d4af37] hover:text-[#f3e6cf] flex items-center justify-center transition-all duration-300 shadow-md shadow-black/40 hover:scale-105"
                  aria-label="Appeler Othamevents Traiteur"
                  title={BUSINESS_INFO.phone}
                >
                  <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                </a>

                {/* Direct WhatsApp Appointment Button */}
                <button
                  id="desktop-header-rdv-btn"
                  type="button"
                  onClick={() => openWhatsAppAppointment()}
                  className="hidden sm:flex items-center space-x-1.5 gold-shimmer text-[11px] uppercase tracking-[0.2em] bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-[#b39163] hover:from-[#f3e6cf] hover:to-[#d4af37] text-[#0f0e0d] font-bold px-4 sm:px-5 py-2 rounded-full transition-all duration-300 shadow-lg shadow-[#d4af37]/20 hover:scale-[1.02] cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#0f0e0d]" />
                  <span>Prendre RDV</span>
                </button>
              </div>

              {/* Mobile Hamburger Toggle */}
              <button
                id="mobile-menu-toggle-btn"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#d4af37] hover:text-[#f3e5cb] transition-colors focus:outline-none md:hidden"
                aria-label="Ouvrir le menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-backdrop"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md md:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-nav-panel"
            className="fixed top-0 left-0 bottom-0 w-[84%] max-w-sm bg-[#141210] border-r border-[#d4af37]/30 p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#d4af37]/20">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full border border-[#d4af37] overflow-hidden">
                    <img src={IMAGES.logo} alt="Logo" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="font-serif-luxury tracking-[0.2em] text-sm uppercase font-bold text-[#f7f3ec] block">
                      OTHAMEVENTS
                    </span>
                    <span className="text-[8.5px] tracking-[0.3em] uppercase text-[#d4af37] block">
                      TRAITEUR
                    </span>
                  </div>
                </div>
                <button
                  id="mobile-nav-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#d4af37] hover:text-[#f7f3ec]"
                  aria-label="Fermer le menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="py-6 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif-luxury text-lg text-[#f7f3ec] hover:text-[#d4af37] transition-colors tracking-wide py-1"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-5 border-t border-[#d4af37]/20">
              <button
                id="mobile-drawer-rdv-btn"
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openWhatsAppAppointment();
                }}
                className="w-full text-center py-3.5 bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-[#b39163] text-[#0f0e0d] uppercase font-bold text-xs tracking-[0.2em] rounded-full shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#0f0e0d]" />
                <span>Prendre Rendez-vous WhatsApp</span>
              </button>

              <div className="flex flex-col space-y-2.5 text-xs text-[#b8afa3]">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="flex items-center space-x-2.5 text-[#d8c2a3] hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2.5 text-[#25D366] hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp direct</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
