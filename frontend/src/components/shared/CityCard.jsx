import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, AlertTriangle, ArrowRight, Clock } from 'lucide-react';

export const CityCard = ({ city }) => {
  const riskColors = {
    'Critique': 'bg-red-600',
    'Très élevé': 'bg-red-500',
    'Élevé': 'bg-orange-500',
    'Modéré': 'bg-yellow-500',
    'Faible': 'bg-green-500'
  };

  return (
    <Link 
      to={`/traitement-punaises-de-lit/${city.slug}`}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300"
    >
      {/* City Image */}
      {city.image && (
        <div className="relative h-36 overflow-hidden">
          <img 
            src={city.image} 
            alt={`${city.name} - Hauts-de-Seine`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="text-xl font-bold text-white">{city.name}</h3>
            <span className="text-white/80 text-sm">{city.postalCode}</span>
          </div>
          {/* Risk Badge */}
          <div className={`absolute top-3 right-3 ${riskColors[city.infestationRisk] || 'bg-gray-500'} px-2 py-1 rounded-full`}>
            <span className="text-white text-xs font-semibold flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {city.infestationRisk}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4 text-[#0066B3]" />
            <span>{city.population.toLocaleString('fr-FR')} habitants</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-[#E31E24]" />
            <span>{city.density.toLocaleString('fr-FR')} hab/km²</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-[#10B981]" />
            <span>Intervention en {city.avgResponseTime}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-bold text-[#0066B3]">{city.localInterventions}</div>
            <div className="text-xs text-gray-500">interventions</div>
          </div>
          <div className="flex items-center gap-1 text-[#E31E24] font-semibold text-sm group-hover:gap-2 transition-all">
            Voir détails
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CityCard;
