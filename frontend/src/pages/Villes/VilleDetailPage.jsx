import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  MapPin, Phone, Users, AlertTriangle, Clock, Shield,
  CheckCircle, ArrowRight, Building, Home, ChevronRight,
  Thermometer, Leaf, Calendar
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import ComparisonTable from '../../components/shared/ComparisonTable';
import SeasonalChart from '../../components/shared/SeasonalChart';
import AnimatedCounter from '../../components/shared/AnimatedCounter';
import { CONTACT, CITIES, BRAND, FAQ } from '../../data/mock';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../../components/ui/accordion';

const VilleDetailPage = () => {
  const { slug } = useParams();
  const city = CITIES.find(c => c.slug === slug);

  if (!city) {
    return <Navigate to="/villes" replace />;
  }

  const riskColors = {
    'Critique': { bg: 'bg-red-600', text: 'text-red-600', light: 'bg-red-50' },
    'Très élevé': { bg: 'bg-red-500', text: 'text-red-500', light: 'bg-red-50' },
    'Élevé': { bg: 'bg-orange-500', text: 'text-orange-500', light: 'bg-orange-50' },
    'Modéré': { bg: 'bg-yellow-500', text: 'text-yellow-500', light: 'bg-yellow-50' },
    'Faible': { bg: 'bg-green-500', text: 'text-green-500', light: 'bg-green-50' }
  };

  const riskStyle = riskColors[city.infestationRisk] || riskColors['Modéré'];

  return (
    <main>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-3 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#0066B3]">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/villes" className="hover:text-[#0066B3]">Villes 92</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#0066B3] font-medium">{city.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className={`relative py-12 md:py-16 ${riskStyle.light}`}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div>
              {/* Risk Badge */}
              <div className={`inline-flex items-center gap-2 ${riskStyle.bg} text-white px-4 py-2 rounded-full text-sm font-bold mb-6`}>
                <AlertTriangle className="w-4 h-4" />
                Risque d'infestation {city.infestationRisk.toLowerCase()}
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A2E] mb-4">
                Traitement punaises de lit à <span className="text-[#0066B3]">{city.name}</span>
              </h1>

              <p className="text-lg text-gray-600 mb-6">
                Expert certifié en élimination de punaises de lit à {city.name} ({city.postalCode}). 
                Intervention rapide en {city.avgResponseTime}, traitement thermique HugeTri400 garanti 188 jours.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <Users className="w-4 h-4 text-[#0066B3] mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">
                    <AnimatedCounter end={city.population} />
                  </div>
                  <div className="text-xs text-gray-500">habitants</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <MapPin className="w-4 h-4 text-[#E31E24] mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">
                    <AnimatedCounter end={city.density} />
                  </div>
                  <div className="text-xs text-gray-500">hab/km²</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <Clock className="w-4 h-4 text-[#10B981] mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">{city.avgResponseTime}</div>
                  <div className="text-xs text-gray-500">intervention</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-orange-500 mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">
                    <AnimatedCounter end={city.localInterventions} />
                  </div>
                  <div className="text-xs text-gray-500">interventions</div>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-3">
                <a 
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-5 py-3 rounded-full font-bold transition-all pulse-glow"
                >
                  <Phone className="w-5 h-5" />
                  <span>{CONTACT.phone}</span>
                </a>
                <Link to="/devis">
                  <Button variant="outline" className="h-12 px-5 border-2 border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                    Devis gratuit à {city.name}
                  </Button>
                </Link>
              </div>
            </div>

            {/* City Image */}
            {city.image && (
              <div className="relative">
                <img 
                  src={city.image} 
                  alt={`${city.name} - Hauts-de-Seine 92`}
                  className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-xl"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-[#1A1A2E]">{city.name}</div>
                      <div className="text-sm text-gray-500">Hauts-de-Seine ({city.postalCode})</div>
                    </div>
                    <div className={`${riskStyle.bg} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {city.infestationRisk}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contenu GEO SEO */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Description locale */}
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">
                  Punaises de lit à {city.name} : situation locale
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {city.description}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Avec une densité de <strong>{city.density.toLocaleString('fr-FR')} habitants par km²</strong>, 
                  {city.name} figure parmi les communes les plus denses des Hauts-de-Seine. Cette concentration 
                  urbaine, combinée aux flux quotidiens de population, crée un environnement propice à la 
                  propagation des punaises de lit. Nos équipes connaissent parfaitement le terrain et 
                  interviennent en <strong>{city.avgResponseTime}</strong> maximum.
                </p>
              </div>

              {/* Quartiers couverts */}
              <div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">
                  Quartiers desservis à {city.name}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {city.neighborhoods.map((neighborhood, i) => (
                    <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
                      <MapPin className="w-4 h-4 text-[#0066B3]" />
                      <span className="text-sm text-gray-700">{neighborhood}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Points d'intérêt */}
              <div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">
                  Zones à surveiller à {city.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  Les punaises de lit se propagent particulièrement dans les zones de forte fréquentation et les bâtiments à forte rotation :
                </p>
                <div className="flex flex-wrap gap-2">
                  {city.landmarks.map((landmark, i) => (
                    <span key={i} className="bg-[#0066B3]/10 text-[#0066B3] px-3 py-1 rounded-full text-sm">
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>

              {/* Graphique saisonnalité */}
              <SeasonalChart data={city.seasonalData} cityName={city.name} />

              {/* Comparaison */}
              <div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6">
                  Traitement chimique vs thermique à {city.name}
                </h3>
                <ComparisonTable />
              </div>

              {/* FAQ locale */}
              <div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6">
                  Questions fréquentes - {city.name}
                </h3>
                <Accordion type="single" collapsible className="space-y-3">
                  {[
                    {
                      q: `Combien coûte un traitement punaises de lit à ${city.name} ?`,
                      a: `Le tarif dépend de la surface à traiter. Pour un appartement moyen à ${city.name}, comptez entre 450€ et 900€. Devis gratuit après diagnostic.`
                    },
                    {
                      q: `Quel est le délai d'intervention à ${city.name} ?`,
                      a: `Nous intervenons en ${city.avgResponseTime} maximum à ${city.name}. En urgence, un technicien peut être sur place en moins de 2h.`
                    },
                    {
                      q: `Intervenez-vous dans tous les quartiers de ${city.name} ?`,
                      a: `Oui, nous couvrons l'intégralité de ${city.name} : ${city.neighborhoods.slice(0, 4).join(', ')} et tous les autres quartiers.`
                    }
                  ].map((item, i) => (
                    <AccordionItem 
                      key={i} 
                      value={`local-${i}`}
                      className="bg-gray-50 border border-gray-100 rounded-xl px-5"
                    >
                      <AccordionTrigger className="text-left font-semibold text-[#1A1A2E] hover:no-underline py-4">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 pb-4">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-[#E31E24] rounded-2xl p-6 text-white sticky top-24">
                <h3 className="text-xl font-bold mb-4">Urgence à {city.name} ?</h3>
                <p className="text-white/90 text-sm mb-6">
                  Intervention en {city.avgResponseTime}. Disponible 24h/7j.
                </p>
                <a 
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center justify-center gap-2 bg-white text-[#E31E24] px-6 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors mb-4"
                >
                  <Phone className="w-5 h-5" />
                  {CONTACT.phone}
                </a>
                <Link to="/devis" className="block">
                  <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-[#E31E24]">
                    Devis gratuit
                  </Button>
                </Link>
              </div>

              {/* Garanties */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h4 className="font-bold text-[#1A1A2E] mb-4">Nos engagements</h4>
                <ul className="space-y-3">
                  {[
                    'Intervention en ' + city.avgResponseTime,
                    'Diagnostic gratuit sur place',
                    'Devis immédiat détaillé',
                    'Traitement thermique HugeTri400',
                    'Garantie 188 jours',
                    'Véhicule banalisé'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Autres villes */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h4 className="font-bold text-[#1A1A2E] mb-4">Villes voisines</h4>
                <div className="space-y-2">
                  {CITIES.filter(c => c.id !== city.id).slice(0, 4).map(otherCity => (
                    <Link 
                      key={otherCity.id}
                      to={`/ville/${otherCity.slug}`}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-700">{otherCity.name}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </Link>
                  ))}
                </div>
                <Link to="/villes" className="block mt-4 text-center text-sm text-[#0066B3] font-medium hover:underline">
                  Voir toutes les villes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-[#1A1A2E]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Punaises de lit à {city.name} ? On s'en occupe.
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Traitement thermique professionnel garanti 188 jours. 
            Intervention en {city.avgResponseTime}.
          </p>
          <a 
            href={`tel:${CONTACT.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-8 py-4 rounded-full font-bold text-lg transition-all pulse-glow"
          >
            <Phone className="w-6 h-6" />
            {CONTACT.phone}
          </a>
        </div>
      </section>
    </main>
  );
};

export default VilleDetailPage;
