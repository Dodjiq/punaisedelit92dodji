import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Thermometer } from 'lucide-react';

// ============================================
// COMPOSANT SLIDER AVANT/APRÈS
// Pour les interventions avec galleryUrls
// ============================================

// Fallback component - défini en dehors du composant principal
const SliderFallback = ({ label }) => (
  <div className="absolute inset-0 bg-gradient-to-br from-[#0066B3]/30 via-slate-800 to-[#E31E24]/30 flex items-center justify-center">
    <div className="text-center">
      <Thermometer className="w-10 h-10 text-white/40 mx-auto mb-2" />
      <span className="text-white/40 text-sm">{label}</span>
    </div>
  </div>
);

const BeforeAfterSlider = ({ 
  beforeImage, 
  afterImage, 
  beforeLabel = 'Avant',
  afterLabel = 'Après',
  className = ''
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({ before: false, after: false });
  const [imageErrors, setImageErrors] = useState({ before: false, after: false });
  const containerRef = useRef(null);

  // Handle mouse/touch movement
  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleStart = () => setIsDragging(true);
  const handleEnd = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, handleEnd]);

  // If both images are missing, show simple fallback
  if ((!beforeImage && !afterImage) || (imageErrors.before && imageErrors.after)) {
    return (
      <div className={`relative aspect-video rounded-2xl shadow-lg border border-white/10 overflow-hidden ${className}`}>
        <SliderFallback label="Photos intervention" />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`relative aspect-video rounded-2xl shadow-lg border border-white/10 overflow-hidden cursor-ew-resize select-none ${className}`}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
    >
      {/* After Image (Background) */}
      <div className="absolute inset-0">
        {afterImage && !imageErrors.after ? (
          <img
            src={afterImage}
            alt={afterLabel}
            loading="lazy"
            decoding="async"
            onLoad={() => setImagesLoaded(prev => ({ ...prev, after: true }))}
            onError={() => setImageErrors(prev => ({ ...prev, after: true }))}
            className="w-full h-full object-cover"
          />
        ) : (
          <SliderFallback label={afterLabel} />
        )}
        {/* After Label */}
        <div className="absolute bottom-4 right-4 bg-[#10B981] text-white text-sm font-bold px-3 py-1 rounded-full">
          {afterLabel}
        </div>
      </div>

      {/* Before Image (Clipped) */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        {beforeImage && !imageErrors.before ? (
          <img
            src={beforeImage}
            alt={beforeLabel}
            loading="lazy"
            decoding="async"
            onLoad={() => setImagesLoaded(prev => ({ ...prev, before: true }))}
            onError={() => setImageErrors(prev => ({ ...prev, before: true }))}
            className="w-full h-full object-cover"
          />
        ) : (
          <SliderFallback label={beforeLabel} />
        )}
        {/* Before Label */}
        <div className="absolute bottom-4 left-4 bg-[#E31E24] text-white text-sm font-bold px-3 py-1 rounded-full">
          {beforeLabel}
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize z-10"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        {/* Handle Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-white/50">
          <ChevronLeft className="w-4 h-4 text-slate-700 -mr-1" />
          <ChevronRight className="w-4 h-4 text-slate-700 -ml-1" />
        </div>
      </div>

      {/* Instructions */}
      {!isDragging && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full opacity-70">
          Glissez pour comparer
        </div>
      )}
    </div>
  );
};

export default BeforeAfterSlider;
