import React from 'react';
import { Play, Star } from 'lucide-react';

// ============================================
// COMPOSANT TÉMOIGNAGE VIDÉO
// Intégration Vimeo responsive
// ============================================

const VideoTestimonial = ({ className = '' }) => {
  return (
    <section className={`py-16 md:py-24 bg-[#1A1A2E] ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[#E31E24]/20 text-[#E31E24] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Play className="w-4 h-4" />
              Témoignages Clients
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Découvrez les retours de nos clients après leur intervention avec Expert Punaise 92.
            </p>
          </div>

          {/* Video Container */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            {/* Vimeo Embed - Responsive 16:9 */}
            <div style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
              <iframe 
                src="https://player.vimeo.com/video/1161748497?badge=0&autopause=0&player_id=0&app_id=58479" 
                frameBorder="0" 
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
                title="Le Congélo Thermique : Témoignages de nos clients"
                loading="lazy"
              />
            </div>
          </div>

          {/* Stats sous la vidéo */}
          <div className="grid grid-cols-3 gap-4 mt-8 max-w-2xl mx-auto">
            {[
              { value: '100%', label: 'Satisfaction' },
              { value: '2847+', label: 'Interventions' },
              { value: '5.0', label: 'Note Google', icon: Star },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center gap-1">
                  {stat.icon && <stat.icon className="w-5 h-5 text-yellow-400 fill-yellow-400" />}
                  <span className="text-2xl md:text-3xl font-bold text-white">{stat.value}</span>
                </div>
                <span className="text-sm text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonial;
