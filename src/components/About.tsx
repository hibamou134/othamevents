import React from 'react';
import { Award, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES, openWhatsAppAppointment } from '../data';

interface AboutProps {
  onOpenQuote?: () => void;
}

export const About: React.FC<AboutProps> = () => {
  return (
    <section id="a-propos" className="relative py-14 sm:py-24 bg-[#0c0b0a] px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-[#d4af37]/20">
      
      {/* Background Subtle Golden Ambient Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#c5a880]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Luxury Container */}
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-[#1a1714] via-[#161412] to-[#12100e] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 shadow-2xl overflow-hidden border border-[#d4af37]/40 group"
        >
          {/* Subtle Dynamic Floating Light Shimmer inside the card */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-[#d4af37]/15 via-[#f3e6cf]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <motion.div
            animate={{
              x: [-20, 20, -20],
              y: [-10, 15, -10],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-2xl pointer-events-none"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Left Column: Rich Authentic Catering Information */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
              {/* Category */}
              <div>
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37] block">
                  À PROPOS DE NOTRE MAISON
                </span>
              </div>

              {/* Title */}
              <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.08em] text-[#fbf9f5] leading-[1.1]">
                OTHAMEVENTS <span className="text-gold-gradient">TRAITEUR</span>
              </h2>

              {/* Small Gold Divider Bar */}
              <div className="w-20 h-[2px] bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-transparent" />

              {/* Core Description */}
              <div className="space-y-4 text-sm sm:text-base lg:text-lg text-[#d8cfc4] leading-relaxed font-light">
                <p>
                  Maison de haute gastronomie et d’art réceptif au Maroc, <strong className="text-[#f7f3ec] font-semibold">Othamevents Traiteur</strong> conçoit des expériences culinaires prestigieuses pour célébrer vos plus grands moments.
                </p>
                <p className="font-normal text-[#f5eee3]">
                  <strong className="font-semibold text-[#d4af37]">Notre engagement :</strong> vous offrir une prestation d'exception sans faille, de la sélection rigoureuse des produits frais jusqu'au service millimétré à table, partout au Maroc.
                </p>
              </div>

              {/* Direct Appointment Link */}
              <div className="pt-2">
                <button
                  id="about-rdv-whatsapp-btn"
                  type="button"
                  onClick={() => openWhatsAppAppointment()}
                  className="gold-shimmer inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-[#b39163] text-[#0f0e0d] font-bold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#0f0e0d]" />
                  <span>Prendre rendez-vous</span>
                </button>
              </div>

            </div>

            {/* Right Column: Classy Master Catering Presentation Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#d4af37]/40 aspect-[4/3] bg-[#141210]">
                {/* Background image: Clean, sharp and classy */}
                <img
                  src={IMAGES.aboutCatering}
                  alt="Scénographie banquet et grand art traiteur de prestige - Othamevents Maroc"
                  className="w-full h-full object-cover brightness-[1.02] contrast-[1.03]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Subtle natural dark vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />

                {/* Bottom Label Tag */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px] px-3.5 py-2 bg-black/75 backdrop-blur-md rounded-xl border border-[#d4af37]/40 shadow-lg">
                  <span className="flex items-center space-x-2">
                    <Award className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span className="font-medium tracking-wider uppercase text-[10.5px]">Haute Signature Traiteur</span>
                  </span>
                  <span className="text-[#d4af37] font-semibold">Maroc</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
