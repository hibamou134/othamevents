import React from 'react';
import { ArrowUpRight, MessageCircle, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, IMAGES, openWhatsAppAppointment } from '../data';

interface CtaSectionProps {
  onOpenQuote?: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = () => {
  return (
    <section className="relative py-20 sm:py-28 bg-[#0e0c0b] text-[#f7f3ec] overflow-hidden">
      {/* Background Image with warm luxury tone */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.services.mariages}
          alt="Atmosphère réceptive et traiteur d'art au Maroc"
          className="w-full h-full object-cover object-center opacity-25 filter contrast-110 scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0b] via-[#0e0c0b]/85 to-[#0e0c0b]" />
      </div>

      {/* Decorative Atelier Gold Radial Flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border border-[#c5a880]/15 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] border border-[#c5a880]/10 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 mb-4 bg-[#1a1815]/90 border border-[#d4af37]/40 px-5 py-2 rounded-full backdrop-blur-md shadow-lg"
        >
          <span className="text-[#d4af37] text-xs">❖</span>
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#f3e5cb] font-semibold">
            VOTRE PROJET SUR MESURE
          </p>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif-luxury font-bold text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.1em] text-[#fbf9f5] leading-tight mb-6"
        >
          VOTRE ÉVÉNEMENT<br />
          <span className="text-gold-gradient">COMMENCE ICI</span>
        </motion.h2>

        {/* Quote line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-editorial italic text-2xl sm:text-3xl text-[#d4af37] mb-10 max-w-xl mx-auto font-light"
        >
          « Parlons de votre prochaine occasion. »
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button
            id="cta-section-devis-btn"
            type="button"
            onClick={() => openWhatsAppAppointment()}
            className="gold-shimmer w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-[#b39163] hover:from-[#f3e6cf] hover:to-[#d4af37] text-[#0f0e0d] font-bold text-xs sm:text-sm tracking-[0.2em] uppercase rounded-full transition-all duration-300 shadow-xl shadow-[#d4af37]/25 hover:scale-[1.03] group cursor-pointer"
          >
            <Calendar className="w-4 h-4 mr-2 text-[#0f0e0d]" />
            <span>Prendre rendez-vous</span>
            <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <a
            id="cta-section-whatsapp-btn"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-[#191715]/90 hover:bg-[#25221e] text-[#f7f3ec] border border-[#c5a880]/40 hover:border-[#d4af37] font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase rounded-full transition-all duration-300 backdrop-blur-md hover:scale-[1.02]"
          >
            <MessageCircle className="w-4 h-4 mr-2.5 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
