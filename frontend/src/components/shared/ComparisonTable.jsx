import React from 'react';
import { Check, X } from 'lucide-react';
import { COMPARISONS } from '../../data/mock';

export const ComparisonTable = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Chemical Treatment */}
      <div className="bg-red-50/50 border-2 border-red-200 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Déconseillé
          </span>
        </div>
        <h4 className="text-xl font-bold text-red-700 mb-6 flex items-center gap-2">
          <X className="w-6 h-6" />
          {COMPARISONS.chemical.title}
        </h4>
        <ul className="space-y-4">
          {COMPARISONS.chemical.points.map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-200 flex items-center justify-center mt-0.5">
                <X className="w-3 h-3 text-red-600" />
              </div>
              <div>
                <span className="text-sm text-gray-500">{point.label}</span>
                <div className="font-semibold text-gray-800">{point.value}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Thermal Treatment */}
      <div className="bg-[#10B981]/5 border-2 border-[#10B981] rounded-2xl p-6 relative overflow-hidden shadow-lg shadow-[#10B981]/10">
        <div className="absolute top-4 right-4">
          <span className="bg-[#10B981] text-white text-xs font-bold px-3 py-1 rounded-full">
            Recommandé
          </span>
        </div>
        <h4 className="text-xl font-bold text-[#10B981] mb-6 flex items-center gap-2">
          <Check className="w-6 h-6" />
          {COMPARISONS.thermal.title}
        </h4>
        <ul className="space-y-4">
          {COMPARISONS.thermal.points.map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center mt-0.5">
                <Check className="w-3 h-3 text-[#10B981]" />
              </div>
              <div>
                <span className="text-sm text-gray-500">{point.label}</span>
                <div className="font-semibold text-gray-800">{point.value}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ComparisonTable;
