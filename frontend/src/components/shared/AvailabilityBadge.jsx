import React, { useState, useEffect } from 'react';
import { Phone, Zap } from 'lucide-react';
import { CONTACT } from '../../data/mock';

/**
 * Badge "Disponible maintenant" avec indicateur temps réel
 * Crée l'urgence et incite à l'appel immédiat
 */
export const AvailabilityBadge = ({ variant = 'default', className = '' }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Simule la disponibilité (toujours disponible pour un service 24/7)
  const isAvailable = true;
  
  // Message contextuel selon l'heure
  const getContextMessage = () => {
    const hour = currentTime.getHours();
    if (hour >= 22 || hour < 6) {
      return "Équipe de nuit disponible";
    } else if (hour >= 6 && hour < 9) {
      return "Début de journée, créneaux libres";
    } else if (hour >= 18 && hour < 22) {
      return "Intervention possible ce soir";
    }
    return "Technicien prêt à intervenir";
  };

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
        </span>
        <span className="text-sm font-medium text-[#10B981]">Disponible</span>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <a 
        href={`tel:${CONTACT.phoneRaw}`}
        className={`inline-flex items-center gap-3 bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 px-4 py-2 rounded-full transition-colors ${className}`}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
        </span>
        <span className="text-sm font-semibold text-[#10B981]">{getContextMessage()}</span>
        <Zap className="w-4 h-4 text-[#10B981]" />
      </a>
    );
  }

  // Default variant - Full badge with CTA
  return (
    <div className={`bg-gradient-to-r from-[#10B981]/10 to-[#10B981]/5 border border-[#10B981]/20 rounded-2xl p-4 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 bg-[#10B981] rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
            {/* Pulsing ring */}
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#10B981] border-2 border-white"></span>
            </span>
          </div>
          <div>
            <div className="font-bold text-[#1A1A2E]">Disponible maintenant</div>
            <div className="text-sm text-[#10B981]">{getContextMessage()}</div>
          </div>
        </div>
        <a
          href={`tel:${CONTACT.phoneRaw}`}
          className="flex items-center gap-2 bg-[#10B981] hover:bg-[#0d9668] text-white px-5 py-3 rounded-xl font-bold transition-colors btn-hover-lift whitespace-nowrap"
        >
          <Phone className="w-5 h-5" />
          <span className="hidden sm:inline">Appeler</span>
        </a>
      </div>
    </div>
  );
};

export default AvailabilityBadge;
