import React, { useState, useEffect, useMemo } from 'react';
import { MapPin, Clock, CheckCircle, Phone } from 'lucide-react';
import { CONTACT } from '../../data/mock';
import contentData from '../../data/content_data.json';

/**
 * Affiche la dernière intervention pour créer l'urgence sociale
 * "Si d'autres appellent, je devrais aussi"
 */
export const LastIntervention = ({ variant = 'default', className = '' }) => {
  const [timeAgo, setTimeAgo] = useState('');
  
  // Sélectionne une intervention aléatoire une seule fois au montage
  const intervention = useMemo(() => {
    const interventions = contentData.interventions || [];
    if (interventions.length > 0) {
      const randomIndex = Math.floor(Math.random() * interventions.length);
      return interventions[randomIndex];
    }
    return null;
  }, []);

  useEffect(() => {
    // Simule un temps écoulé réaliste (entre 30min et 4h)
    const updateTimeAgo = () => {
      const minutes = Math.floor(Math.random() * 210) + 30; // 30 à 240 minutes
      if (minutes < 60) {
        setTimeAgo(`Il y a ${minutes} min`);
      } else {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        if (remainingMinutes === 0) {
          setTimeAgo(`Il y a ${hours}h`);
        } else {
          setTimeAgo(`Il y a ${hours}h${remainingMinutes}`);
        }
      }
    };

    updateTimeAgo();
    // Met à jour toutes les 5 minutes pour simuler le temps qui passe
    const timer = setInterval(updateTimeAgo, 300000);
    return () => clearInterval(timer);
  }, []);

  if (!intervention) return null;

  // Compact variant - Just a line
  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 text-sm ${className}`}>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
        </span>
        <span className="text-gray-600">
          Dernière intervention : <strong className="text-[#1A1A2E]">{intervention.city_name}</strong> - {timeAgo}
        </span>
      </div>
    );
  }

  // Banner variant - Full width
  if (variant === 'banner') {
    return (
      <div className={`bg-[#1A1A2E] text-white py-3 ${className}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
              </span>
              <span className="text-sm">
                <strong>Dernière intervention :</strong> {intervention.city_name} - {intervention.type_logement}
              </span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Clock className="w-4 h-4" />
              {timeAgo}
            </div>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-4 py-1.5 rounded-full text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              À votre tour ?
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Default variant - Card style
  return (
    <div className={`bg-white border border-gray-100 rounded-2xl p-5 shadow-sm ${className}`}>
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 bg-[#10B981]/10 rounded-full flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-[#10B981]" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#10B981] border-2 border-white"></span>
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm text-[#10B981] font-semibold mb-1">
            <Clock className="w-4 h-4" />
            {timeAgo}
          </div>
          <h4 className="font-bold text-[#1A1A2E] mb-1">
            Intervention terminée à {intervention.city_name}
          </h4>
          <p className="text-sm text-gray-600 mb-2">
            {intervention.type_logement} - {intervention.niveau_infestation}
          </p>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500">{intervention.quartier}, {intervention.city_name}</span>
          </div>
        </div>

        {/* CTA */}
        <a
          href={`tel:${CONTACT.phoneRaw}`}
          className="flex-shrink-0 flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-4 py-2 rounded-xl font-semibold text-sm transition-colors btn-hover-lift"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">Appeler</span>
        </a>
      </div>
    </div>
  );
};

export default LastIntervention;
