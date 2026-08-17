import React from 'react';
import { motion } from 'motion/react';
import { HIGHLIGHTS } from '../data';

// Custom SVG Gold Line Icons tailored for luxury catering and events
const HighlightIcon: React.FC<{ type: string }> = ({ type }) => {
  switch (type) {
    case 'cloche':
      // Golden Serving Cloche / Platter Icon
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="#d4af37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10"
        >
          <circle cx="24" cy="12" r="2.5" fill="#d4af37" />
          <path d="M10 32 C10 20 38 20 38 32 Z" />
          <line x1="6" y1="36" x2="42" y2="36" />
          <path d="M12 36 L14 40 L34 40 L36 36" />
        </svg>
      );
    case 'flower':
    case 'decor':
      // Golden Royal Chandelier & Candelabra for Luxury Decoration
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="#d4af37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10"
        >
          {/* Top Chain and Hook */}
          <line x1="24" y1="4" x2="24" y2="10" />
          <circle cx="24" cy="11" r="2" fill="#d4af37" />
          {/* Central Stem */}
          <line x1="24" y1="13" x2="24" y2="30" />
          {/* Candle Flames */}
          <path d="M24 16 C23 18 25 18 24 20" fill="#d4af37" strokeWidth="1" />
          <path d="M12 20 C11 22 13 22 12 24" fill="#d4af37" strokeWidth="1" />
          <path d="M36 20 C35 22 37 22 36 24" fill="#d4af37" strokeWidth="1" />
          {/* Candle holders */}
          <line x1="21" y1="23" x2="27" y2="23" />
          <line x1="9" y1="27" x2="15" y2="27" />
          <line x1="33" y1="27" x2="39" y2="27" />
          {/* Curved Chandelier Arms */}
          <path d="M12 27 C12 37 24 37 24 30" />
          <path d="M36 27 C36 37 24 37 24 30" />
          {/* Crystal Drop Pendant */}
          <circle cx="24" cy="38" r="2" fill="#d4af37" />
          <line x1="24" y1="30" x2="24" y2="36" />
        </svg>
      );
    case 'users':
      // Golden Duo / Sur Mesure Event Icon
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="#d4af37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10"
        >
          <circle cx="20" cy="16" r="4" />
          <path d="M11 34 C11 27 29 27 29 34" />
          <circle cx="33" cy="18" r="3.5" />
          <path d="M29 34 C29 29 39 29 39 34" />
        </svg>
      );
    case 'map-pin':
      // Golden Morocco Map Pin Icon
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="#d4af37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10"
        >
          <path d="M24 9 C18 9 13 14 13 20 C13 28 24 39 24 39 C24 39 35 28 35 20 C35 14 30 9 24 9 Z" />
          <circle cx="24" cy="20" r="3.5" fill="#d4af37" />
        </svg>
      );
    default:
      return null;
  }
};

export const Highlights: React.FC = () => {
  return (
    <section className="relative z-20 bg-[#0d0c0a] border-y border-[#d4af37]/30 py-4 sm:py-7 lg:py-9">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* 2x2 Grid on Mobile (compact, clear), 4 prominent distinct cards on Desktop (PC) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col items-center text-center space-y-1.5 sm:space-y-2.5 p-3 sm:p-4 lg:p-6 rounded-xl bg-[#171512] border border-[#d4af37]/25 hover:border-[#d4af37]/70 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#d4af37]/10 group cursor-default"
            >
              {/* Gold Line Icon with subtle gold badge on PC */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-[#201c18] border border-[#d4af37]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <HighlightIcon type={item.iconName} />
              </div>

              {/* Title (High-contrast, bold & distinct on both PC and mobile) */}
              <h3 className="font-serif-luxury text-[11.5px] sm:text-xs lg:text-[14.5px] font-bold tracking-[0.14em] uppercase text-[#fdfbf7] leading-tight">
                {item.title}
              </h3>

              {/* Description (Sharp, readable, clear) */}
              <p className="text-[10px] sm:text-[11.5px] lg:text-[13px] text-[#c7beaf] leading-relaxed font-light max-w-[230px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
