import React from 'react';
import { Shield, Star, Award, Leaf } from 'lucide-react';

// ============================================
// BARRE DE RÉASSURANCE - CERTIFICATIONS
// Design 2026 High-Tech - Badges élégants
// ============================================

const TrustBar = ({ className = '', variant = 'light' }) => {
  const certifications = [
    {
      id: 'certibiocide',
      name: 'Certibiocide',
      icon: Shield,
      color: 'text-[#E31E24]',
      bgColor: 'bg-[#E31E24]/10',
    },
    {
      id: 'google',
      name: '5.0 Google',
      icon: Star,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      id: 'certiphyto',
      name: 'Certiphyto',
      icon: Leaf,
      color: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/10',
    },
    {
      id: 'garantie',
      name: '188 jours',
      icon: Award,
      color: 'text-[#0066B3]',
      bgColor: 'bg-[#0066B3]/10',
    }
  ];

  const isDark = variant === 'dark';

  return (
    <div className={`py-4 px-4 ${className}`}>
      <div className={`rounded-2xl border py-5 px-6 ${
        isDark 
          ? 'bg-white/5 backdrop-blur-md border-white/10' 
          : 'bg-white/90 backdrop-blur-sm border-gray-200 shadow-sm'
      }`}>
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <div 
                key={cert.id}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                  isDark 
                    ? `${cert.bgColor} border border-white/10` 
                    : `${cert.bgColor} border border-transparent`
                }`}
              >
                <Icon className={`w-4 h-4 ${cert.color}`} />
                <span className={`text-sm font-semibold whitespace-nowrap ${
                  isDark ? 'text-white' : 'text-gray-800'
                }`}>
                  {cert.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
