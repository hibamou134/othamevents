import React from 'react';
import { ArrowUpRight, MessageCircle, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { EVENTS_SERVICES, openWhatsAppAppointment } from '../data';

interface EventsProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export const Events: React.FC<EventsProps> = () => {
  const handleWhatsappForEvent = (eventTitle: string) => {
    openWhatsAppAppointment(eventTitle);
  };

  return (
    <section id="evenements" className="relative py-16 sm:py-24 bg-[#100e0d] text-[#f7f3ec] overflow-hidden">
      {/* Subtle Atelier Gold Light Flares */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#c5a880]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center justify-center space-x-3 mb-2">
            <span className="h-[1px] w-7 bg-[#d4af37]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d8c2a3]">
              PRESTATIONS HAUTE COUTURE
            </span>
            <span className="h-[1px] w-7 bg-[#d4af37]" />
          </div>
          
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-[0.1em] text-[#fbf9f5] mb-2.5">
            NOS <span className="text-gold-gradient">ÉVÉNEMENTS</span>
          </h2>
          
          <p className="font-editorial italic text-base sm:text-lg text-[#c4b9aa] font-light">
            Une signature gastronomique d’exception pour chacune de vos célébrations au Maroc.
          </p>
        </motion.div>

        {/* 4 Compact Event Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
          {EVENTS_SERVICES.map((event, idx) => (
            <motion.div
              key={event.id}
              id={`event-card-${event.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative bg-[#171513] border border-[#c5a880]/30 hover:border-[#d4af37]/70 rounded-2xl overflow-hidden transition-all duration-400 flex flex-col justify-between shadow-xl shadow-black/40 hover:-translate-y-1"
            >
              {/* Image Container with compact height */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                <img
                  src={event.image}
                  alt={`Prestation ${event.title} - Othamevents Traiteur Maroc`}
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-600 ease-out brightness-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-[#171513]/25 to-transparent" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-400" />

                {/* Gold Number & Tag Badge */}
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                  <span className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#d4af37] tracking-wider drop-shadow-md">
                    {event.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] px-3 py-1 bg-[#12110f]/90 border border-[#d4af37]/50 text-[#f7f3ec] backdrop-blur-md rounded-full font-medium shadow-md">
                    {event.tag}
                  </span>
                </div>

                {/* Title floating over image bottom */}
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl uppercase tracking-[0.06em] text-[#fbf9f5] group-hover:text-[#f3e5cb] transition-colors drop-shadow-md">
                    {event.number} — {event.title}
                  </h3>
                  <p className="font-editorial italic text-xs sm:text-sm text-[#e6ded3] drop-shadow">
                    {event.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Content & Features with concise 2-line description */}
              <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3.5">
                {/* 2-line concise summary */}
                <p className="font-sans text-xs sm:text-[13px] text-[#b8afa3] leading-snug font-light line-clamp-2">
                  {event.description}
                </p>

                {/* Key Features (2 concise items) */}
                <ul className="space-y-1.5 pt-2 border-t border-[#c5a880]/20">
                  {event.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start space-x-2 text-[11.5px] sm:text-xs text-[#e6ded3]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shrink-0 mt-1.5" />
                      <span className="leading-snug">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Action Buttons - Prendre RDV direct WhatsApp */}
                <div className="pt-2 grid grid-cols-2 gap-2.5">
                  <button
                    id={`event-quote-btn-${event.id}`}
                    type="button"
                    onClick={() => handleWhatsappForEvent(event.title)}
                    className="gold-shimmer w-full inline-flex items-center justify-center px-3 py-2.5 bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-[#b39163] hover:from-[#f3e6cf] hover:to-[#d4af37] text-[#0f0e0d] font-bold text-[11px] uppercase tracking-[0.16em] rounded-lg transition-all duration-300 shadow-md group/btn cursor-pointer"
                  >
                    <Calendar className="w-3 h-3 mr-1 text-[#0f0e0d]" />
                    <span>Prendre RDV</span>
                    <ArrowUpRight className="w-3 h-3 ml-1 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>

                  <button
                    id={`event-whatsapp-btn-${event.id}`}
                    type="button"
                    onClick={() => handleWhatsappForEvent(event.title)}
                    className="w-full inline-flex items-center justify-center px-3 py-2.5 bg-[#1f1c19] hover:bg-[#2a2622] text-[#f7f3ec] border border-[#c5a880]/40 hover:border-[#d4af37] text-[11px] uppercase tracking-[0.16em] rounded-lg transition-colors font-medium cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
