import React from 'react';

export const SeasonalChart = ({ data, cityName }) => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
  const maxValue = Math.max(...data);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <h4 className="font-bold text-lg text-gray-800 mb-2">Saisonnalité des infestations</h4>
      <p className="text-sm text-gray-500 mb-6">Indice de risque mensuel à {cityName}</p>
      
      <div className="flex items-end justify-between gap-1 h-40">
        {data.map((value, index) => {
          const height = (value / maxValue) * 100;
          const isHighRisk = value >= 80;
          const isMediumRisk = value >= 50 && value < 80;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full relative group">
                <div
                  className={`w-full rounded-t-md transition-all duration-300 hover:opacity-80 ${
                    isHighRisk 
                      ? 'bg-[#E31E24]' 
                      : isMediumRisk 
                        ? 'bg-orange-400' 
                        : 'bg-[#0066B3]'
                  }`}
                  style={{ height: `${height}%`, minHeight: '8px' }}
                />
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Risque: {value}%
                  </div>
                </div>
              </div>
              <span className="text-xs text-gray-500 font-medium">{months[index]}</span>
            </div>
          );
        })}      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[#E31E24]" />
          <span className="text-xs text-gray-600">Risque élevé (&ge;80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-400" />
          <span className="text-xs text-gray-600">Risque modéré</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[#0066B3]" />
          <span className="text-xs text-gray-600">Risque faible</span>
        </div>
      </div>
    </div>
  );
};

export default SeasonalChart;
