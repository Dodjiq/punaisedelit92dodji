import React, { useState, useEffect } from 'react';
import { Phone, X, MessageCircle } from 'lucide-react';
import { CONTACT } from '../../data/mock';

export const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300 && !isDismissed) {
        setIsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 md:left-auto md:bottom-6 md:right-6 z-50">
      <div className="relative">
        {/* Dismiss button */}
        <button
          onClick={() => {
            setIsDismissed(true);
            setIsVisible(false);
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg"
        >
          <X className="w-4 h-4" />
        </button>

        {/* CTA Card */}
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Urgency Header */}
          <div className="bg-[#E31E24] text-white px-4 py-2 text-center">
            <span className="text-sm font-semibold flex items-center justify-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              Intervention urgente disponible
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="p-4 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="flex-1 flex items-center justify-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-xl font-bold transition-all pulse-glow"
            >
              <Phone className="w-5 h-5" />
              <span>Appeler</span>
            </a>
            <a
              href="/devis"
              className="flex-1 flex items-center justify-center gap-2 bg-[#10B981] hover:bg-[#059669] text-white px-6 py-3 rounded-xl font-bold transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Devis gratuit</span>
            </a>
          </div>

          {/* Trust Badge */}
          <div className="px-4 pb-3 text-center">
            <span className="text-xs text-gray-500">
              Garantie 188 jours • Sans produits chimiques
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCTA;
