import React from 'react';
import { Instagram } from 'lucide-react';
import { BUSINESS_INFO, openInstagramDirect } from '../data';

export const FloatingInstagram: React.FC = () => {
  return (
    <aside
      id="floating-instagram-container"
      className="fixed bottom-5 sm:bottom-6 right-4 sm:right-6 z-40"
      aria-label="Instagram direct"
    >
      <a
        id="floating-instagram-btn"
        href={BUSINESS_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          e.preventDefault();
          openInstagramDirect();
        }}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-xl shadow-black/60 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer border border-white/20"
        aria-label="Suivez-nous sur Instagram @othamevent_traiteur"
        title="Suivez-nous sur Instagram @othamevent_traiteur"
      >
        <Instagram className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2} />
      </a>
    </aside>
  );
};
