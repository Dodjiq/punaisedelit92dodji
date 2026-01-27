import React, { useState } from 'react';
import { Thermometer } from 'lucide-react';

// ============================================
// COMPOSANT IMAGE DYNAMIQUE AVEC FALLBACK
// Lazy loading, fallback Glassmorphism, optimisé LCP
// ============================================

// Fallback Glassmorphism Placeholder - défini en dehors du composant
const FallbackPlaceholder = ({ fallbackText }) => (
  <div className="absolute inset-0 bg-gradient-to-br from-[#0066B3]/30 via-slate-800 to-[#E31E24]/30 flex items-center justify-center">
    <div className="text-center p-4">
      <div className="w-16 h-16 mx-auto mb-3 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
        <Thermometer className="w-8 h-8 text-[#E31E24]" />
      </div>
      <span className="text-white/60 text-sm font-medium">{fallbackText}</span>
    </div>
  </div>
);

const DynamicImage = ({ 
  src, 
  alt, 
  className = '', 
  aspectRatio = 'video', // 'video' | 'square' | 'auto'
  overlay = false,
  overlayOpacity = 50,
  fallbackText = 'Le Congélo Thermique'
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Aspect ratio classes
  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    auto: ''
  };

  // Base styles for the container
  const containerStyles = `
    relative overflow-hidden rounded-2xl shadow-lg 
    border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900
    ${aspectClasses[aspectRatio] || ''}
    ${className}
  `;

  // If no src or error, show fallback
  if (!src || hasError) {
    return (
      <div className={containerStyles}>
        <FallbackPlaceholder fallbackText={fallbackText} />
      </div>
    );
  }

  return (
    <div className={containerStyles}>
      {/* Loading skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 animate-pulse" />
      )}
      
      {/* Image with lazy loading */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`
          w-full h-full object-cover transition-opacity duration-300
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
        `}
      />

      {/* Optional dark overlay for text readability */}
      {overlay && isLoaded && (
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
          style={{ opacity: overlayOpacity / 100 }}
        />
      )}
    </div>
  );
};

export default DynamicImage;
