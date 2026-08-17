import React, { useState, useEffect } from 'react';
import { X, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'Mariages',
}) => {
  const [eventType, setEventType] = useState(defaultService);
  const [guestCount, setGuestCount] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [cityArea, setCityArea] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (defaultService) {
      setEventType(defaultService);
    }
  }, [defaultService]);

  // Lock body scroll when modal open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `Bonjour Othamevents Traiteur,

Je souhaite prendre rendez-vous pour mon événement :
• Prestation : ${eventType}
• Nom & Prénom : ${clientName || 'Non précisé'}
• Téléphone : ${clientPhone || 'Non précisé'}
• Nombre d'invités estimés : ${guestCount || 'À définir'}
• Date souhaitée : ${eventDate || 'À définir'}
• Ville / Région (Maroc) : ${cityArea || 'Maroc'}
${notes ? `• Précisions & souhaits : ${notes}` : ''}

Merci pour votre retour pour fixer notre rendez-vous.`;

    const encoded = encodeURIComponent(formattedMessage);
    window.open(`https://wa.me/212661555508?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div
      id="quote-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="quote-modal-container"
        className="relative w-full max-w-xl bg-[#141210] border border-[#c5a880]/35 rounded-2xl shadow-2xl p-6 sm:p-8 text-[#f7f3ec] my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          id="quote-modal-close-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#a39e95] hover:text-[#d4af37] rounded-full transition-colors cursor-pointer"
          aria-label="Fermer la fenêtre"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center space-x-2 mb-1.5">
            <span className="text-[#d4af37] text-xs">❖</span>
            <span className="text-[10.5px] uppercase tracking-[0.3em] text-[#d8c2a3] font-semibold">
              RÉSERVATION DE RENDEZ-VOUS
            </span>
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold uppercase tracking-[0.1em] text-[#fbf9f5]">
            PRENDRE <span className="text-gold-gradient">RENDEZ-VOUS</span>
          </h3>
          <p className="font-editorial italic text-base text-[#c4b9aa] mt-1 font-light">
            Transmettez vos souhaits directement à notre équipe pour organiser votre réception.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Event Type selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
              Type d'événement *
            </label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors"
              required
            >
              <option value="Mariages">Mariages</option>
              <option value="Anniversaires">Anniversaires</option>
              <option value="Baby Showers">Baby Showers</option>
              <option value="Buffets de Naissance">Buffets de Naissance</option>
              <option value="Autre événement">Autre événement privé</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nom */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
                Votre Nom & Prénom *
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ex: Mme / M. Benali"
                className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors placeholder:text-[#6a6358]"
                required
              />
            </div>

            {/* Téléphone */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
                Téléphone WhatsApp *
              </label>
              <input
                type="tel"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="Ex: 06 XX XX XX XX"
                className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors placeholder:text-[#6a6358]"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Guests */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
                Nombre d'invités
              </label>
              <input
                type="text"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="Ex: 150 pers."
                className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors placeholder:text-[#6a6358]"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
                Date approximative
              </label>
              <input
                type="text"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                placeholder="Ex: Automne 2025"
                className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors placeholder:text-[#6a6358]"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
                Ville au Maroc
              </label>
              <input
                type="text"
                value={cityArea}
                onChange={(e) => setCityArea(e.target.value)}
                placeholder="Ex: Casablanca, Rabat..."
                className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors placeholder:text-[#6a6358]"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#d8c2a3] mb-1.5 font-medium">
              Détails & souhaits particuliers (optionnel)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tables de cristal, chandeliers, buffet salé/sucré..."
              className="w-full bg-[#1c1916] border border-[#c5a880]/30 rounded-lg px-3.5 py-2.5 text-sm text-[#f7f3ec] focus:border-[#d4af37] focus:outline-none transition-colors placeholder:text-[#6a6358] resize-none"
            />
          </div>

          {/* Submit CTA */}
          <div className="pt-2">
            <button
              id="quote-modal-submit-btn"
              type="submit"
              className="gold-shimmer w-full py-4 bg-gradient-to-r from-[#d4af37] via-[#f3e6cf] to-[#b39163] hover:from-[#f3e6cf] hover:to-[#d4af37] text-[#0f0e0d] font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 shadow-xl shadow-[#d4af37]/25 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#0f0e0d]" />
              <span>Confirmer mon rendez-vous via WhatsApp</span>
            </button>
            <p className="text-[10px] text-center text-[#8f867a] mt-2 tracking-wide">
              Votre demande de rendez-vous sera envoyée directement sur WhatsApp.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
