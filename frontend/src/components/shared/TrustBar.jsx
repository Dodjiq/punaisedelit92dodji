import React from 'react';

// ============================================
// BARRE DE RÉASSURANCE - CERTIFICATIONS
// Ordre: Certibiocide | Google | Certiphyto
// ============================================

const TrustBar = ({ className = '', variant = 'light' }) => {
  const logos = [
    {
      id: 'certibiocide',
      name: 'Certibiocide',
      src: '/assets/logos/certibiocide.png',
      alt: 'Certification Certibiocide - Professionnel agréé'
    },
    {
      id: 'google',
      name: 'Google Avis',
      src: '/assets/logos/google.webp',
      alt: 'Avis Google - Entreprise vérifiée'
    },
    {
      id: 'certiphyto',
      name: 'Certiphyto',
      src: '/assets/logos/certiphyto.jpg',
      alt: 'Certification Certiphyto - Produits phytosanitaires'
    }
  ];

  const bgClass = variant === 'dark' 
    ? 'bg-white/10 backdrop-blur-sm border-white/20' 
    : 'bg-white/80 backdrop-blur-sm border-gray-200 shadow-sm';

  const textClass = variant === 'dark' ? 'text-white/80' : 'text-gray-600';

  return (
    <div className={`py-4 px-4 ${className}`}>
      <div className={`rounded-2xl border ${bgClass} py-4 px-6`}>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
          {/* Label */}
          <span className={`text-sm font-medium ${textClass} whitespace-nowrap`}>
            Certifications & Avis
          </span>
          
          {/* Separator */}
          <div className={`hidden md:block w-px h-8 ${variant === 'dark' ? 'bg-white/20' : 'bg-gray-300'}`} />
          
          {/* Logos */}
          <div className="flex items-center justify-center gap-6 md:gap-10">
            {logos.map((logo) => (
              <div 
                key={logo.id}
                className="flex items-center justify-center group"
                title={logo.name}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-110 ${
                    logo.id === 'certibiocide' && variant === 'light' ? 'brightness-100' : ''
                  } ${
                    logo.id === 'certibiocide' && variant === 'dark' ? 'brightness-0 invert' : ''
                  }`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
