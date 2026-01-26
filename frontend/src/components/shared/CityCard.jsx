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
      to={`/ville/${city.slug}`}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Risk Header */}
      <div className={`${riskColors[city.infestationRisk] || 'bg-gray-500'} px-4 py-2 flex items-center justify-between`}>
        <span className="text-white text-sm font-semibold flex items-center gap-1">
          <AlertTriangle className="w-4 h-4" />
          Risque {city.infestationRisk.toLowerCase()}
        </span>
        <span className="text-white/90 text-xs">
          {city.postalCode}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0066B3] transition-colors">
          {city.name}
        </h3>

        <div className="space-y-2 mb-4">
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

        <p className="text-sm text-gray-500 line-clamp-2 mb-4">
          {city.description.substring(0, 120)}...
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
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
