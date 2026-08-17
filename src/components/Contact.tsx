import React from 'react';
import { Phone, MessageCircle, Instagram, MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, openWhatsAppAppointment, openInstagramDirect } from '../data';

interface ContactProps {
  onOpenQuote?: () => void;
}

export const Contact: React.FC<ContactProps> = () => {
  return (
    <section id="contact" className="relative py-12 sm:py-20 bg-[#0c0b0a] text-[#f7f3ec] overflow-hidden border-t border-[#d4af37]/30">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c5a880]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-7 sm:mb-12"
        >
          <div className="inline-flex items-center justify-center space-x-2.5 mb-2">
            <span className="h-[1px] w-6 bg-[#d4af37]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#d4af37]">
              NOUS CONTACTER
            </span>
            <span className="h-[1px] w-6 bg-[#d4af37]" />
          </div>

          <h2 className="font-serif-luxury font-bold text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[0.08em] text-[#fbf9f5] mb-2">
            PRENDRE <span className="text-gold-gradient">RENDEZ-VOUS</span>
          </h2>

          <p className="font-editorial italic text-sm sm:text-base lg:text-lg text-[#c4b9aa] font-light">
            Une écoute attentive pour planifier chaque détail de votre réception.
          </p>
        </motion.div>

        {/* 4 Contact Cards: Compact on Mobile (2x2), Prominent and Bold on PC (4 columns) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6">
          
          {/* 1. WhatsApp Card */}
          <motion.a
            id="contact-whatsapp-box"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="group relative bg-[#171513] border border-[#25D366]/40 hover:border-[#25D366] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 lg:p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#25D366]/15 hover:-translate-y-1.5 flex flex-col justify-between text-left cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5 sm:mb-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform shadow-sm">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#25D366] font-bold bg-[#25D366]/10 px-2 sm:px-2.5 py-0.5 rounded-full border border-[#25D366]/20">
                  Direct
                </span>
              </div>
              <h3 className="font-serif-luxury text-sm sm:text-base lg:text-lg font-bold text-[#f7f3ec] leading-tight">
                WhatsApp
              </h3>
              <p className="text-[11px] sm:text-xs lg:text-[13px] text-[#b8afa3] leading-snug mt-1 sm:mt-2 line-clamp-2">
                Échange instantané pour vos dates et devis.
              </p>
            </div>
            <div className="pt-2 sm:pt-4 flex items-center text-[10.5px] sm:text-xs uppercase tracking-wider font-bold text-[#25D366]">
              <span>Écrire</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* 2. Téléphone Card */}
          <motion.a
            id="contact-phone-box"
            href={BUSINESS_INFO.phoneTel}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative bg-[#171513] border border-[#d4af37]/40 hover:border-[#d4af37] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 lg:p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#d4af37]/20 hover:-translate-y-1.5 flex flex-col justify-between text-left cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5 sm:mb-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform shadow-sm">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#d4af37] font-bold bg-[#d4af37]/10 px-2 sm:px-2.5 py-0.5 rounded-full border border-[#d4af37]/20">
                  Appel
                </span>
              </div>
              <h3 className="font-serif-luxury text-sm sm:text-base lg:text-lg font-bold text-[#f7f3ec] leading-tight">
                Téléphone
              </h3>
              <p className="text-[11px] sm:text-xs lg:text-[13px] text-[#f5ebd7] font-semibold leading-snug mt-1 sm:mt-2">
                {BUSINESS_INFO.phone}
              </p>
            </div>
            <div className="pt-2 sm:pt-4 flex items-center text-[10.5px] sm:text-xs uppercase tracking-wider font-bold text-[#d4af37]">
              <span>Appeler</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* 3. Instagram Card (Direct Instagram link on phone & PC) */}
          <motion.a
            id="contact-instagram-box"
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openInstagramDirect();
            }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative bg-[#171513] border border-[#d4af37]/40 hover:border-[#d4af37] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 lg:p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#d4af37]/20 hover:-translate-y-1.5 flex flex-col justify-between text-left cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5 sm:mb-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform shadow-sm">
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#d4af37] font-bold bg-[#d4af37]/10 px-2 sm:px-2.5 py-0.5 rounded-full border border-[#d4af37]/20">
                  Galerie
                </span>
              </div>
              <h3 className="font-serif-luxury text-sm sm:text-base lg:text-lg font-bold text-[#f7f3ec] leading-tight">
                Instagram
              </h3>
              <p className="text-[11px] sm:text-xs lg:text-[13px] text-[#c5a880] leading-snug mt-1 sm:mt-2 truncate">
                {BUSINESS_INFO.instagramHandle}
              </p>
            </div>
            <div className="pt-2 sm:pt-4 flex items-center text-[10.5px] sm:text-xs uppercase tracking-wider font-bold text-[#d4af37]">
              <span>Découvrir</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>

          {/* 4. Rendez-vous WhatsApp Direct Card */}
          <motion.div
            id="contact-rdv-box"
            onClick={() => openWhatsAppAppointment()}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative bg-gradient-to-br from-[#27211b] via-[#1c1815] to-[#141210] border border-[#d4af37]/70 hover:border-[#d4af37] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 lg:p-6 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#d4af37]/30 hover:-translate-y-1.5 flex flex-col justify-between text-left cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5 sm:mb-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#d4af37]/25 border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform shadow-sm">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#0f0e0d] font-bold bg-[#d4af37] px-2 sm:px-2.5 py-0.5 rounded-full shadow-sm">
                  RDV
                </span>
              </div>
              <h3 className="font-serif-luxury text-sm sm:text-base lg:text-lg font-bold text-[#f7f3ec] leading-tight">
                Rendez-vous
              </h3>
              <p className="text-[11px] sm:text-xs lg:text-[13px] text-[#b8afa3] leading-snug mt-1 sm:mt-2 line-clamp-2">
                Échangez directement sur WhatsApp avec le Chef.
              </p>
            </div>
            <div className="pt-2 sm:pt-4 flex items-center text-[10.5px] sm:text-xs uppercase tracking-wider font-bold text-[#d4af37] group-hover:underline">
              <span>Réserver sur WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.div>

        </div>

        {/* Compact Location Badge */}
        <div className="flex items-center justify-center space-x-2 text-[10.5px] sm:text-xs lg:text-sm text-[#c5a880] tracking-[0.16em] uppercase text-center pt-2">
          <MapPin className="w-4 h-4 text-[#d4af37]" />
          <span>Service & Déplacements partout au Maroc</span>
        </div>

      </div>
    </section>
  );
};
