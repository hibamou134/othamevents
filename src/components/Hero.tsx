import React from 'react';
import { MessageCircle, Phone, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, IMAGES, openWhatsAppAppointment } from '../data';

interface HeroProps {
  onOpenQuote?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-14 sm:py-28 bg-[#0a0908]"
    >
      {/* Background Banquet Hall with Refined Luxury Contrast & Subtle Dark Depth */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.img
          initial={{ scale: 1.0 }}
          animate={{ scale: 1.03 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          src={IMAGES.hero}
          alt="Grande salle de réception et art de la table - Othamevents Traiteur Maroc"
          className="w-full h-full object-cover object-center brightness-[0.84] contrast-[1.06]"
          referrerPolicy="no-referrer"
          loading="eager"
        />

        {/* Balanced Dark Atmosphere (Dark touch for clarity, no yellow cast) */}
        <div className="absolute inset-0 bg-[#0a0908]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/35 to-[#0a0908]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0908]/50 via-transparent to-[#0a0908]/50" />
      </div>

      {/* Centered Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        
        {/* 1. "Créateurs de" in elegant cursive gold script font */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-1"
        >
          <span
            className="text-[#d8ba78] text-4xl sm:text-5xl md:text-6xl tracking-wide select-none drop-shadow-md"
            style={{ fontFamily: "'Alex Brush', 'Great Vibes', cursive" }}
          >
            Créateurs de
          </span>
        </motion.div>

        {/* 2. Main Title "MOMENTS INOUBLIABLES" Centered */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif-luxury font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#fbf9f5] leading-[1.08] mb-4 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]"
        >
          MOMENTS<br />
          <span className="text-[#f7f3ec] tracking-[0.08em] sm:tracking-[0.11em]">
            INOUBLIABLES
          </span>
        </motion.h1>

        {/* 3. Golden Ornate Filigree Divider Centered */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center space-x-3 mb-5 w-48 sm:w-64 mx-auto"
        >
          <span className="h-[1px] flex-grow bg-gradient-to-r from-transparent via-[#c5a880] to-[#d4af37]" />
          <span className="text-[#d4af37] text-sm">❖</span>
          <span className="text-[#d4af37] text-xs">❧</span>
          <span className="text-[#d4af37] text-sm">❖</span>
          <span className="h-[1px] flex-grow bg-gradient-to-l from-transparent via-[#c5a880] to-[#d4af37]" />
        </motion.div>

        {/* 4. Confirmed Services List Centered */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-1.5 mb-8 text-center"
        >
          <p className="text-xs sm:text-sm md:text-[15px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#e8dfd3] font-medium drop-shadow">
            MARIAGES <span className="text-[#d4af37] mx-1.5">•</span> ANNIVERSAIRES
          </p>
          <p className="text-xs sm:text-sm md:text-[15px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#e8dfd3] font-medium drop-shadow">
            BABY SHOWERS
          </p>
          <p className="text-xs sm:text-sm md:text-[15px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#e8dfd3] font-medium drop-shadow">
            BUFFETS DE NAISSANCE
          </p>
        </motion.div>

        {/* 5. Action Buttons Centered: DEMANDEZ RENDEZ-VOUS (Direct WhatsApp) & WHATSAPP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md w-full mb-8"
        >
          {/* Primary Button: DEMANDEZ RENDEZ-VOUS directly opens WhatsApp */}
          <button
            id="hero-devis-btn"
            type="button"
            onClick={() => openWhatsAppAppointment()}
            className="gold-shimmer w-full sm:w-auto flex-1 py-3.5 sm:py-4 px-6 bg-gradient-to-r from-[#d4af37] via-[#e5cf96] to-[#b39163] hover:from-[#e5cf96] hover:to-[#d4af37] text-[#12100d] font-bold text-xs sm:text-sm uppercase tracking-[0.18em] rounded-lg transition-all duration-300 shadow-xl shadow-black/60 hover:scale-[1.02] flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#12100d]" />
            <span>DEMANDEZ RENDEZ-VOUS</span>
          </button>

          {/* Secondary Button: WHATSAPP */}
          <a
            id="hero-whatsapp-btn"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 py-3.5 sm:py-4 px-6 bg-[#0f0e0d]/90 hover:bg-[#1f1c19] text-[#f7f3ec] border border-[#d4af37]/60 hover:border-[#d4af37] font-semibold text-xs sm:text-sm uppercase tracking-[0.18em] rounded-lg transition-all duration-300 backdrop-blur-md hover:scale-[1.02] flex items-center justify-center space-x-2 shadow-lg"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>WHATSAPP</span>
          </a>
        </motion.div>

        {/* 6. Phone number & "SERVICE AU MAROC" Centered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col items-center space-y-1.5 text-center"
        >
          <a
            id="hero-phone-cta"
            href={BUSINESS_INFO.phoneTel}
            className="inline-flex items-center space-x-2.5 text-[#f7f3ec] hover:text-[#d4af37] transition-colors group"
          >
            <div className="w-7 h-7 rounded-full border border-[#d4af37]/80 bg-[#171513] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="w-3 h-3 text-[#d4af37]" />
            </div>
            <span className="font-sans text-base sm:text-lg font-semibold tracking-wider text-[#f5ebd7]">
              {BUSINESS_INFO.phone}
            </span>
          </a>

          <div className="flex flex-col items-center">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#c5a880] font-medium block">
              SERVICE AU MAROC
            </span>
            <div className="w-14 h-[1.5px] bg-[#d4af37] mt-1" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
