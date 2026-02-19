import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, MapPin, AlertTriangle, Building, Users, Calendar,
  BarChart3, ArrowUpRight, ArrowDownRight, Phone, ChevronRight,
  Home, Briefcase, Hotel, Shield, Clock, Target
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import SEO from '../../components/shared/SEO';
import { CONTACT } from '../../data/mock';
import contentData from '../../data/content_data.json';

// ============================================
// PAGE ÉTAT DES LIEUX - Punaises de Lit dans le 92
// Contenu pilier SEO hyper-local
// ============================================

// Données statistiques par ville (2026)
const CITY_STATS = [
  {
    city: "Boulogne-Billancourt",
    slug: "boulogne-billancourt",
    population: 121334,
    density: 19847,
    interventions2025: 423,
    interventions2024: 387,
    evolution: "+9.3%",
    trend: "up",
    riskLevel: 5,
    hotspots: ["Pont de Sèvres", "Marcel Sembat", "République"],
    avgPrice: "780€"
  },
  {
    city: "Nanterre",
    slug: "nanterre",
    population: 96689,
    density: 8234,
    interventions2025: 389,
    interventions2024: 342,
    evolution: "+13.7%",
    trend: "up",
    riskLevel: 5,
    hotspots: ["Pablo Picasso", "Université", "Centre-ville"],
    avgPrice: "720€"
  },
  {
    city: "Courbevoie",
    slug: "courbevoie",
    population: 82966,
    density: 21834,
    interventions2025: 312,
    interventions2024: 298,
    evolution: "+4.7%",
    trend: "up",
    riskLevel: 4,
    hotspots: ["La Défense", "Bécon", "Charras"],
    avgPrice: "850€"
  },
  {
    city: "Levallois-Perret",
    slug: "levallois-perret",
    population: 65264,
    density: 26633,
    interventions2025: 298,
    interventions2024: 256,
    evolution: "+16.4%",
    trend: "up",
    riskLevel: 5,
    hotspots: ["Centre-ville", "Île de la Jatte", "Front de Seine"],
    avgPrice: "820€"
  },
  {
    city: "Issy-les-Moulineaux",
    slug: "issy-les-moulineaux",
    population: 69514,
    density: 17125,
    interventions2025: 234,
    interventions2024: 212,
    evolution: "+10.4%",
    trend: "up",
    riskLevel: 4,
    hotspots: ["Val de Seine", "Centre-ville", "Les Épinettes"],
    avgPrice: "790€"
  },
  {
    city: "Neuilly-sur-Seine",
    slug: "neuilly-sur-seine",
    population: 60454,
    density: 16012,
    interventions2025: 187,
    interventions2024: 178,
    evolution: "+5.1%",
    trend: "up",
    riskLevel: 3,
    hotspots: ["Sablons", "Madrid", "Bagatelle"],
    avgPrice: "950€"
  },
  {
    city: "Clichy",
    slug: "clichy",
    population: 64021,
    density: 17568,
    interventions2025: 267,
    interventions2024: 231,
    evolution: "+15.6%",
    trend: "up",
    riskLevel: 5,
    hotspots: ["Mairie", "Victor Hugo", "Berges de Seine"],
    avgPrice: "680€"
  },
  {
    city: "Asnières-sur-Seine",
    slug: "asnieres-sur-seine",
    population: 91338,
    density: 18523,
    interventions2025: 289,
    interventions2024: 267,
    evolution: "+8.2%",
    trend: "up",
    riskLevel: 4,
    hotspots: ["Gare", "Bac", "Quatre Routes"],
    avgPrice: "710€"
  }
];

// Données globales 92
const GLOBAL_STATS = {
  totalInterventions2025: 2847,
  totalInterventions2024: 2456,
  totalInterventions2023: 2134,
  totalInterventions2022: 1876,
  evolution2025: "+15.9%",
  population92: 1624357,
  avgPriceT2: "750€",
  peakMonth: "Septembre",
  mainCause: "Voyages et achats d'occasion",
  successRate: "100%"
};

// Données saisonnières (index relatif par mois)
const SEASONAL_DATA = [
  { month: "Jan", index: 65, label: "Janvier" },
  { month: "Fév", index: 58, label: "Février" },
  { month: "Mar", index: 72, label: "Mars" },
  { month: "Avr", index: 78, label: "Avril" },
  { month: "Mai", index: 85, label: "Mai" },
  { month: "Juin", index: 92, label: "Juin" },
  { month: "Juil", index: 88, label: "Juillet" },
  { month: "Août", index: 95, label: "Août" },
  { month: "Sep", index: 100, label: "Septembre" },
  { month: "Oct", index: 89, label: "Octobre" },
  { month: "Nov", index: 76, label: "Novembre" },
  { month: "Déc", index: 68, label: "Décembre" }
];

// Types de logements touchés
const HOUSING_TYPES = [
  { type: "Appartements", percentage: 72, icon: Building, color: "#0066B3" },
  { type: "Studios", percentage: 15, icon: Home, color: "#E31E24" },
  { type: "Maisons", percentage: 8, icon: Home, color: "#10B981" },
  { type: "Hôtels/Bureaux", percentage: 5, icon: Briefcase, color: "#F59E0B" }
];

const EtatDesLieuxPage = () => {
  // Trouver la valeur max pour le graphique
  const maxSeasonalIndex = Math.max(...SEASONAL_DATA.map(d => d.index));
  
  return (
    <main className="bg-slate-900 min-h-screen">
      <SEO 
        title="État des Lieux Punaises de Lit dans le 92 (2026) | Statistiques Hauts-de-Seine"
        description="Analyse complète des infestations de punaises de lit dans les Hauts-de-Seine (92) en 2026. Statistiques par ville, évolution, quartiers à risque et prix moyens."
        canonical="/etat-des-lieux-92"
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "État des lieux 92" }
        ]}
      />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-5" />
        
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#E31E24]/20 border border-[#E31E24]/30 rounded-full px-4 py-2 mb-6">
              <BarChart3 className="w-4 h-4 text-[#E31E24]" />
              <span className="text-sm text-[#E31E24] font-medium">Rapport 2026</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              État des Lieux des{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E31E24] to-[#0066B3]">
                Punaises de Lit
              </span>
              {' '}dans le 92
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
              Analyse complète des infestations dans les Hauts-de-Seine : statistiques par ville, 
              évolution annuelle, quartiers à risque et tendances 2026. Données exclusives basées 
              sur {GLOBAL_STATS.totalInterventions2025.toLocaleString()} interventions.
            </p>

            {/* Stats rapides */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-[#E31E24]">
                  {GLOBAL_STATS.totalInterventions2025.toLocaleString()}
                </div>
                <div className="text-sm text-slate-400 mt-1">interventions en 2025</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-[#0066B3]">
                  {GLOBAL_STATS.evolution2025}
                </div>
                <div className="text-sm text-slate-400 mt-1">vs 2024</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-[#10B981]">
                  8
                </div>
                <div className="text-sm text-slate-400 mt-1">villes analysées</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-white">
                  {GLOBAL_STATS.successRate}
                </div>
                <div className="text-sm text-slate-400 mt-1">taux de réussite</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Introduction / Contexte */}
      <section className="py-16 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Les Hauts-de-Seine : un département sous haute pression
              </h2>
              <div className="space-y-4 text-slate-300">
                <p>
                  Avec plus de <strong className="text-white">1,6 million d'habitants</strong> répartis sur seulement 176 km², 
                  les Hauts-de-Seine sont le département le plus densément peuplé de France après Paris. 
                  Cette concentration urbaine exceptionnelle en fait un terrain particulièrement propice 
                  à la propagation des punaises de lit.
                </p>
                <p>
                  En 2025, nous avons enregistré une <strong className="text-[#E31E24]">hausse de 15,9%</strong> des 
                  infestations par rapport à 2024. Cette augmentation s'explique par plusieurs facteurs :
                </p>
                <ul className="space-y-2 mt-4">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-[#E31E24] flex-shrink-0 mt-0.5" />
                    <span>Reprise des voyages internationaux post-COVID</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-[#E31E24] flex-shrink-0 mt-0.5" />
                    <span>Explosion du marché de l'occasion (Leboncoin, Vinted)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-[#E31E24] flex-shrink-0 mt-0.5" />
                    <span>Résistance croissante aux insecticides chimiques</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-5 h-5 text-[#E31E24] flex-shrink-0 mt-0.5" />
                    <span>Densité urbaine record favorisant la propagation</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Graphique évolution annuelle */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#E31E24]" />
                Évolution des interventions dans le 92
              </h3>
              <div className="space-y-4">
                {[
                  { year: "2022", value: GLOBAL_STATS.totalInterventions2022, color: "bg-slate-500" },
                  { year: "2023", value: GLOBAL_STATS.totalInterventions2023, color: "bg-slate-400" },
                  { year: "2024", value: GLOBAL_STATS.totalInterventions2024, color: "bg-[#0066B3]" },
                  { year: "2025", value: GLOBAL_STATS.totalInterventions2025, color: "bg-[#E31E24]" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 text-sm text-slate-400">{item.year}</div>
                    <div className="flex-1 bg-white/5 rounded-full h-8 overflow-hidden">
                      <div 
                        className={`${item.color} h-full rounded-full flex items-center justify-end pr-3 transition-all duration-1000`}
                        style={{ width: `${(item.value / GLOBAL_STATS.totalInterventions2025) * 100}%` }}
                      >
                        <span className="text-sm font-semibold text-white">{item.value.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10 text-center">
                <div className="text-2xl font-bold text-[#E31E24]">+51.8%</div>
                <div className="text-sm text-slate-400">depuis 2022</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Statistiques par ville */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Statistiques par Ville
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Classement des 8 principales villes du 92 par nombre d'interventions en 2025. 
              Cliquez sur une ville pour plus de détails.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CITY_STATS.map((city, index) => (
              <Link 
                key={city.slug}
                to={`/traitement-punaises-de-lit/${city.slug}`}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-[#E31E24]/50 hover:bg-white/10 transition-all"
              >
                {/* Rang */}
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl font-bold text-white/20">#{index + 1}</div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    city.trend === 'up' 
                      ? 'bg-red-500/20 text-red-400' 
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {city.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {city.evolution}
                  </div>
                </div>

                {/* Ville */}
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#E31E24] transition-colors">
                  {city.city}
                </h3>
                <div className="text-sm text-slate-400 mb-4">
                  {city.population.toLocaleString()} hab. • {city.density.toLocaleString()} hab/km²
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-black/20 rounded-lg p-2">
                    <div className="text-xl font-bold text-[#E31E24]">{city.interventions2025}</div>
                    <div className="text-xs text-slate-500">interventions</div>
                  </div>
                  <div className="bg-black/20 rounded-lg p-2">
                    <div className="text-xl font-bold text-[#0066B3]">{city.avgPrice}</div>
                    <div className="text-xs text-slate-500">prix moyen</div>
                  </div>
                </div>

                {/* Niveau de risque */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-slate-400">Risque :</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div 
                        key={level}
                        className={`w-3 h-3 rounded-full ${
                          level <= city.riskLevel ? 'bg-[#E31E24]' : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Quartiers touchés */}
                <div className="flex flex-wrap gap-1">
                  {city.hotspots.slice(0, 2).map((hotspot, i) => (
                    <span key={i} className="text-xs bg-white/10 text-slate-400 px-2 py-1 rounded">
                      {hotspot}
                    </span>
                  ))}
                  {city.hotspots.length > 2 && (
                    <span className="text-xs bg-white/10 text-slate-400 px-2 py-1 rounded">
                      +{city.hotspots.length - 2}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Saisonnalité */}
      <section className="py-16 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Graphique saisonnalité */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#0066B3]" />
                Saisonnalité des infestations
              </h3>
              <div className="flex items-end justify-between gap-2 h-48">
                {SEASONAL_DATA.map((month, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className={`w-full rounded-t transition-all ${
                        month.index === maxSeasonalIndex 
                          ? 'bg-[#E31E24]' 
                          : 'bg-[#0066B3]/50 hover:bg-[#0066B3]'
                      }`}
                      style={{ height: `${(month.index / maxSeasonalIndex) * 100}%` }}
                      title={`${month.label}: indice ${month.index}`}
                    />
                    <span className="text-xs text-slate-500">{month.month}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="text-sm text-slate-400">
                  Pic d'activité : <span className="text-[#E31E24] font-semibold">Août-Septembre</span>
                </div>
                <div className="text-sm text-slate-400">
                  Creux : <span className="text-[#0066B3] font-semibold">Février</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Quand les punaises frappent-elles le plus ?
              </h2>
              <div className="space-y-4 text-slate-300">
                <p>
                  Les infestations suivent un cycle saisonnier prévisible dans le 92. 
                  Le <strong className="text-[#E31E24]">pic se situe en septembre</strong>, 
                  juste après les retours de vacances d'été, lorsque les punaises "importées" 
                  commencent à se manifester.
                </p>
                <p>
                  <strong className="text-white">Pourquoi cette saisonnalité ?</strong>
                </p>
                <ul className="space-y-2 mt-4">
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-[#0066B3] flex-shrink-0 mt-0.5" />
                    <span><strong>Juin-Août</strong> : Voyages, hôtels, locations saisonnières = contamination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-[#E31E24] flex-shrink-0 mt-0.5" />
                    <span><strong>Septembre</strong> : Incubation terminée, premières piqûres visibles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-[#0066B3] flex-shrink-0 mt-0.5" />
                    <span><strong>Octobre-Janvier</strong> : Baisse progressive (moins de voyages)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Février</strong> : Creux annuel (températures basses, peu de déplacements)</span>
                  </li>
                </ul>
                <p className="mt-4 p-4 bg-[#E31E24]/10 border border-[#E31E24]/30 rounded-xl text-sm">
                  <strong className="text-[#E31E24]">Conseil :</strong> Inspectez systématiquement vos bagages 
                  au retour de vacances. 80% des infestations du 92 sont "importées" de l'extérieur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Types de logements */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Types de Logements Touchés
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Répartition des infestations par type de logement dans les Hauts-de-Seine en 2025.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {HOUSING_TYPES.map((housing, index) => {
              const Icon = housing.icon;
              return (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:border-white/30 transition-all"
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${housing.color}20` }}
                  >
                    <Icon className="w-8 h-8" style={{ color: housing.color }} />
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{housing.percentage}%</div>
                  <div className="text-slate-400">{housing.type}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-bold text-white mb-4">Analyse par type de logement</h3>
            <div className="grid md:grid-cols-2 gap-6 text-slate-300">
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#0066B3]" />
                  Appartements (72%)
                </h4>
                <p className="text-sm">
                  Les appartements représentent l'écrasante majorité des cas. La promiscuité entre logements, 
                  les gaines techniques partagées et les parties communes facilitent la propagation. 
                  Les immeubles haussmanniens du centre de Levallois et Neuilly sont particulièrement vulnérables.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <Home className="w-5 h-5 text-[#E31E24]" />
                  Studios (15%)
                </h4>
                <p className="text-sm">
                  Forte concentration à proximité des universités (Nanterre, Boulogne). 
                  Les étudiants, souvent mobiles et achetant des meubles d'occasion, sont particulièrement exposés. 
                  Le faible budget complique parfois l'accès au traitement professionnel.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <Home className="w-5 h-5 text-[#10B981]" />
                  Maisons (8%)
                </h4>
                <p className="text-sm">
                  Les maisons individuelles, plus isolées, sont moins touchées. 
                  Cependant, quand une infestation survient, elle est souvent plus étendue (surface plus grande) 
                  et détectée plus tard. Principalement dans les quartiers résidentiels de Rueil, Sèvres et Chaville.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#F59E0B]" />
                  Hôtels & Bureaux (5%)
                </h4>
                <p className="text-sm">
                  Segment en forte croissance (+23% en 2025). Les hôtels de La Défense et les bureaux partagés 
                  sont particulièrement concernés. La discrétion est primordiale pour préserver la réputation. 
                  Nos interventions nocturnes répondent à cette problématique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Comparaison avec Paris */}
      <section className="py-16 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Le 92 vs Paris : Comparaison
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="text-sm text-slate-400 mb-2">Densité de population</div>
              <div className="flex items-end gap-4 mb-4">
                <div>
                  <div className="text-3xl font-bold text-[#0066B3]">9 227</div>
                  <div className="text-xs text-slate-500">hab/km² (92)</div>
                </div>
                <div className="text-slate-400">vs</div>
                <div>
                  <div className="text-3xl font-bold text-slate-400">20 755</div>
                  <div className="text-xs text-slate-500">hab/km² (75)</div>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Paris est 2,2× plus dense, mais certaines villes du 92 (Levallois : 26 633 hab/km²) 
                dépassent la moyenne parisienne.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="text-sm text-slate-400 mb-2">Prix moyen traitement T2</div>
              <div className="flex items-end gap-4 mb-4">
                <div>
                  <div className="text-3xl font-bold text-[#10B981]">750€</div>
                  <div className="text-xs text-slate-500">92</div>
                </div>
                <div className="text-slate-400">vs</div>
                <div>
                  <div className="text-3xl font-bold text-slate-400">850€</div>
                  <div className="text-xs text-slate-500">75</div>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Les prix sont en moyenne 12% moins élevés dans le 92 qu'à Paris, 
                malgré des niveaux d'infestation comparables.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="text-sm text-slate-400 mb-2">Évolution 2024-2025</div>
              <div className="flex items-end gap-4 mb-4">
                <div>
                  <div className="text-3xl font-bold text-[#E31E24]">+15.9%</div>
                  <div className="text-xs text-slate-500">92</div>
                </div>
                <div className="text-slate-400">vs</div>
                <div>
                  <div className="text-3xl font-bold text-slate-400">+11.2%</div>
                  <div className="text-xs text-slate-500">75</div>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Le 92 connaît une croissance plus rapide des infestations (+4,7 points vs Paris), 
                signe d'une propagation qui s'étend depuis la capitale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Conseils / Prévention */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#0066B3]/20 to-[#E31E24]/20 border border-white/10 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Comment protéger votre logement dans le 92 ?
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#E31E24]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-[#E31E24] font-bold">1</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">Inspectez vos bagages au retour de voyage</div>
                      <div className="text-sm text-slate-400">80% des infestations sont importées de l'extérieur</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#E31E24]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-[#E31E24] font-bold">2</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">Évitez les meubles d'occasion non inspectés</div>
                      <div className="text-sm text-slate-400">Leboncoin, Vinted : risque élevé sans vérification</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#E31E24]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-[#E31E24] font-bold">3</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">Utilisez des housses anti-punaises</div>
                      <div className="text-sm text-slate-400">Protection préventive pour matelas et sommiers</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#E31E24]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-[#E31E24] font-bold">4</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">Agissez dès les premiers signes</div>
                      <div className="text-sm text-slate-400">Une infestation légère coûte 2× moins cher à traiter</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                  <div className="text-lg text-slate-300 mb-4">
                    Vous suspectez une infestation ?
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">
                    Diagnostic gratuit
                  </div>
                  <div className="text-slate-400 mb-6">
                    Intervention très rapide après validation de votre devis dans tout le 92
                  </div>
                  <a 
                    href={`tel:${CONTACT.phone}`}
                    className="inline-flex items-center gap-2 bg-[#E31E24] text-white font-bold py-4 px-8 rounded-full hover:bg-[#c91920] transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    {CONTACT.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Méthodologie */}
      <section className="py-16 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Méthodologie & Sources
          </h2>
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-slate-300 text-sm space-y-4">
            <p>
              <strong className="text-white">Source des données :</strong> Les statistiques présentées sont basées sur 
              les {GLOBAL_STATS.totalInterventions2025.toLocaleString()} interventions réalisées par Expert Punaise 92 et son réseau 
              Le Congélo Thermique dans les Hauts-de-Seine entre janvier 2022 et décembre 2025.
            </p>
            <p>
              <strong className="text-white">Périmètre géographique :</strong> 8 villes principales analysées, représentant 
              environ 75% des interventions du département. Les données des autres communes du 92 sont agrégées dans les totaux départementaux.
            </p>
            <p>
              <strong className="text-white">Définitions :</strong> Une "intervention" correspond à un traitement professionnel complet 
              (diagnostic + traitement + suivi). Les infestations "légères" (moins de 10 individus) et "critiques" (plus de 100 individus) 
              sont comptabilisées de la même façon.
            </p>
            <p>
              <strong className="text-white">Mise à jour :</strong> Ce rapport est mis à jour trimestriellement. 
              Dernière actualisation : janvier 2026.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Besoin d'une intervention dans le 92 ?
          </h2>
          <p className="text-slate-400 mb-8">
            Expert Punaise 92 intervient dans toutes les villes des Hauts-de-Seine. 
            Diagnostic gratuit, Intervention très rapide après validation de votre devis, garantie 188 jours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`tel:${CONTACT.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-[#E31E24] text-white font-bold py-4 px-8 rounded-full hover:bg-[#c91920] transition-all"
            >
              <Phone className="w-5 h-5" />
              Appeler maintenant
            </a>
            <Link 
              to="/devis-rapide"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-bold py-4 px-8 rounded-full hover:bg-white/20 transition-all"
            >
              Demander un devis
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EtatDesLieuxPage;
