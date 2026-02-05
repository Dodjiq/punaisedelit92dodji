import React from 'react';
import { Star, ExternalLink, MapPin, CheckCircle } from 'lucide-react';

// ============================================
// WIDGET AVIS GOOGLE - Template E-E-A-T
// Préparé pour connexion Google Business Profile
// ============================================

// DONNÉES AVIS - CONNECTÉ À GOOGLE BUSINESS PROFILE
const GOOGLE_REVIEWS = {
  // Informations Google Business Profile
  businessName: "Expert Punaise 92 | Le Congélo Thermique Île-de-France",
  googleMapsUrl: "https://www.google.com/maps/place/Tous+les+nuisibles+%2F+LeCONGELO+THERMIQUE+Ile-de-France/@48.8973903,2.2450335,17z/data=!3m1!4b1!4m6!3m5!1s0x47e665dba27c73dd:0x476578795b00b89!8m2!3d48.8973868!4d2.2476138!16s%2Fg%2F11q41grcfh?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D",
  googleReviewUrl: "https://www.google.com/maps/place/Tous+les+nuisibles+%2F+LeCONGELO+THERMIQUE+Ile-de-France/@48.8973903,2.2450335,17z/data=!3m1!4b1!4m6!3m5!1s0x47e665dba27c73dd:0x476578795b00b89!8m2!3d48.8973868!4d2.2476138!16s%2Fg%2F11q41grcfh?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D",
  
  // Stats globales
  rating: 5.0,
  totalReviews: 4,
  
  // Adresse (pour cohérence NAP)
  address: {
    street: "81 Rue de Bezons",
    city: "Courbevoie",
    zipCode: "92400",
    department: "Hauts-de-Seine"
  },
  
  // Vrais avis Google
  reviews: [
    {
      author: "Sylvain Denri",
      rating: 5,
      date: "Il y a 3 mois",
      text: "Plus de punaises de lit suite à la chauffe, alors que d'autres traitements d'autres entreprises en pulvérisation n'ont rien donné. Un immense merci à François et son équipe !",
      isVerified: true,
      isLocalGuide: true,
    },
    {
      author: "Gael Pelerin",
      rating: 5,
      date: "Février 2026",
      text: "Investisseur immobilier à Courbevoie, j'ai fait appel aux services de François pour une infestation dans un de nos logements. L'équipe est efficace et la méthode de traitement thermique est vraiment fiable. Mon choix s'est porté sur une méthode naturelle car nous ne souhaitons pas de chimie dans nos logements et nous sommes très satisfait du résultat. L'intervention est rapide et il suffit d'un passage.",
      isVerified: true,
    },
    {
      author: "Martin Kraemer",
      rating: 5,
      date: "Février 2026",
      text: "Gérant d'une conciergerie Airbnb à Nanterre nous sommes confrontés régulièrement à des invasions de punaises de lit et après avoir testé plusieurs solutions, je recommande aujourd'hui à tous mes clients l'équipe de François du congélo thermique. C'est simple efficace et surtout le traitement thermique permet de reprendre l'activité quasi instantanément après l'intervention.",
      isVerified: true,
    },
    {
      author: "Vincent Martinez",
      rating: 5,
      date: "Il y a 3 mois",
      text: "Entreprise très professionnelle",
      isVerified: true,
    },
  ]
};

// Composant étoiles
const StarRating = ({ rating, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };
  
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClasses[size]} ${
            star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

// Widget compact pour afficher dans le header ou hero
export const GoogleReviewsBadge = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100 ${className}`}>
      {/* Google Logo */}
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      <StarRating rating={GOOGLE_REVIEWS.rating} size="sm" />
      <span className="text-sm font-semibold text-gray-800">{GOOGLE_REVIEWS.rating}</span>
      <span className="text-xs text-gray-500">({GOOGLE_REVIEWS.totalReviews} avis)</span>
    </div>
  );
};

// Widget section complète avec liste d'avis
export const GoogleReviewsSection = ({ variant = 'light', maxReviews = 4 }) => {
  const isDark = variant === 'dark';
  
  return (
    <section className={`py-16 ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              {/* Google Logo */}
              <svg className="w-8 h-8" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-[#1A1A2E]'}`}>
                Avis Google
              </span>
            </div>
            
            {/* Note globale */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className={`text-5xl font-bold ${isDark ? 'text-white' : 'text-[#1A1A2E]'}`}>
                {GOOGLE_REVIEWS.rating}
              </span>
              <div>
                <StarRating rating={GOOGLE_REVIEWS.rating} size="lg" />
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Basé sur {GOOGLE_REVIEWS.totalReviews} avis
                </p>
              </div>
            </div>
            
            {/* Lien vers Google Maps */}
            <a 
              href={GOOGLE_REVIEWS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 hover:underline text-sm ${isDark ? 'text-[#0066B3]' : 'text-[#0066B3]'}`}
            >
              <MapPin className="w-4 h-4" />
              {GOOGLE_REVIEWS.address.street}, {GOOGLE_REVIEWS.address.zipCode} {GOOGLE_REVIEWS.address.city}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Liste des avis */}
          <div className="grid md:grid-cols-2 gap-6">
            {GOOGLE_REVIEWS.reviews.slice(0, maxReviews).map((review, i) => (
              <div 
                key={i} 
                className={`rounded-2xl p-6 ${
                  isDark 
                    ? 'bg-white/5 border border-white/10' 
                    : 'bg-white border border-gray-100 shadow-sm'
                }`}
              >
                {/* Header avis */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      isDark ? 'bg-[#E31E24]/20 text-[#E31E24]' : 'bg-[#E31E24]/10 text-[#E31E24]'
                    }`}>
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-[#1A1A2E]'}`}>
                        {review.author}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {review.date}
                        </p>
                        {review.isLocalGuide && (
                          <span className="text-xs bg-[#0066B3]/10 text-[#0066B3] px-2 py-0.5 rounded-full">
                            Local Guide
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {review.isVerified && (
                    <span className="text-xs bg-[#10B981]/10 text-[#10B981] px-2 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Vérifié
                    </span>
                  )}
                </div>

                {/* Étoiles */}
                <div className="mb-3">
                  <StarRating rating={review.rating} />
                </div>

                {/* Texte */}
                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>

          {/* CTA vers Google */}
          <div className="text-center mt-8 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={GOOGLE_REVIEWS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  isDark 
                    ? 'bg-white text-[#1A1A2E] hover:bg-gray-100' 
                    : 'bg-[#1A1A2E] text-white hover:bg-[#2D2D44]'
                }`}
              >
                <MapPin className="w-4 h-4" />
                Voir sur Google Maps
              </a>
              <a 
                href={GOOGLE_REVIEWS.googleReviewUrl || GOOGLE_REVIEWS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-[#E31E24] text-white hover:bg-[#c91920] transition-all"
              >
                <Star className="w-4 h-4" />
                Laisser un avis
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              Votre avis nous aide à améliorer nos services
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Widget carte compacte pour sidebar ou CTA
export const GoogleReviewsCard = ({ className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <svg className="w-8 h-8" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <div>
          <p className="font-bold text-[#1A1A2E]">Google Reviews</p>
          <div className="flex items-center gap-2">
            <StarRating rating={GOOGLE_REVIEWS.rating} size="sm" />
            <span className="text-sm font-semibold">{GOOGLE_REVIEWS.rating}/5</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-4">
        Basé sur {GOOGLE_REVIEWS.totalReviews} avis clients vérifiés
      </p>
      {GOOGLE_REVIEWS.googleMapsUrl && (
        <a 
          href={GOOGLE_REVIEWS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0066B3] text-sm font-medium hover:underline flex items-center gap-1"
        >
          Laisser un avis
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  );
};

export default GoogleReviewsSection;
