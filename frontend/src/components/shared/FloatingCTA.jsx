import React, { useState, useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { CONTACT } from '../../data/mock';

export const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400 && !isDismissed) {
        setIsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded state */}
      {isExpanded ? (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
          {/* Close button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-2 right-2 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-3 h-3 text-gray-500" />
          </button>
          
          {/* Content */}
          <div className="p-5 pt-8">
            <div className="text-sm font-semibold text-gray-800 mb-3">Besoin d'aide ?</div>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="flex items-center gap-3 bg-[#E31E24] hover:bg-[#B91C20] text-white px-5 py-3 rounded-xl font-bold transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{CONTACT.phone}</span>
            </a>
            <div className="text-xs text-gray-400 mt-2 text-center">
              Disponible 24h/7j
            </div>
          </div>
        </div>
      ) : (
        /* Collapsed state - Simple button */
        <div className="flex items-center gap-2">
          {/* Dismiss button */}
          <button
            onClick={() => {
              setIsDismissed(true);
              setIsVisible(false);
            }}
            className="w-8 h-8 bg-gray-800/80 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg"
            title="Masquer"
          >
            <X className="w-4 h-4" />
          </button>
          
          {/* Phone button */}
          <button
            onClick={() => setIsExpanded(true)}
            className="group flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white pl-4 pr-5 py-3 rounded-full font-bold shadow-lg shadow-[#E31E24]/30 transition-all hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            <span className="text-sm">Appeler</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default FloatingCTA;
