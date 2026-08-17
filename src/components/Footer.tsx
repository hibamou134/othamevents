import React from 'react';
import { Instagram, MessageCircle, Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, openInstagramDirect } from '../data';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#0b0a09] text-[#b8afa3] border-t border-[#c5a880]/20 pt-14 pb-28 md:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#c5a880]/15">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3.5">
            <a href="#accueil" className="inline-flex items-center space-x-3.5 group">
              <div className="w-10 h-10 rounded-full border-2 border-[#d4af37]/80 overflow-hidden bg-[#1a1815] shadow-md shadow-[#c5a880]/20">
                <img src={IMAGES.logo} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-luxury tracking-[0.2em] text-lg font-bold text-[#f7f3ec] block group-hover:text-[#d4af37] transition-colors">
                  OTHAMEVENTS
                </span>
                <span className="text-[9px] tracking-[0.35em] uppercase text-[#c5a880] font-light block">
                  TRAITEUR • MAROC
                </span>
              </div>
            </a>

            <p className="font-editorial italic text-base text-[#d4af37]">
              « {BUSINESS_INFO.tagline} »
            </p>

            <p className="text-xs text-[#8f867a] leading-relaxed max-w-sm font-light">
              Maison de haute gastronomie et d'art réceptif pour vos mariages, anniversaires et événements d'exception partout au Maroc.
            </p>
          </div>

          {/* Nav Links Col */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d8c2a3] font-semibold">
              Navigation
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#accueil" className="hover:text-[#d4af37] transition-colors">Accueil</a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-[#d4af37] transition-colors">À propos</a>
              </li>
              <li>
                <a href="#evenements" className="hover:text-[#d4af37] transition-colors">Nos événements</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#d4af37] transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Direct Col */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d8c2a3] font-semibold">
              Échanger avec l'équipe
            </p>
            <ul className="space-y-3 text-xs">
              <li>
                <a href={BUSINESS_INFO.phoneTel} className="flex items-center space-x-2.5 text-[#e6ded3] hover:text-[#d4af37] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span className="font-sans font-medium">{BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2.5 text-[#e6ded3] hover:text-[#25D366] transition-colors">
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp direct</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.preventDefault();
                    openInstagramDirect();
                  }}
                  className="flex items-center space-x-2.5 text-[#e6ded3] hover:text-[#d4af37] transition-colors cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </li>
              <li className="flex items-center space-x-2.5 text-[#8f867a]">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Service & Déplacement partout au Maroc</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#787065] space-y-3 sm:space-y-0">
          <p>© {currentYear} {BUSINESS_INFO.name}. Tous droits réservés.</p>
          <p className="tracking-wider uppercase text-[9.5px] text-[#8f867a]">
            Mariages • Anniversaires • Baby Showers • Buffets de Naissance
          </p>
        </div>
      </div>
    </footer>
  );
};
