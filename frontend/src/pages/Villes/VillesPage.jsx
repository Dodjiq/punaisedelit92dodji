import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Phone, AlertTriangle, Users, ArrowRight,
  Clock, Shield, CheckCircle
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import CityCard from '../../components/shared/CityCard';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { CONTACT, CITIES, STATS } from '../../data/mock';

const VillesPage = () => {
  // Group cities by risk level
  const criticalCities = CITIES.filter(c => c.riskLevel === 5);
  const highRiskCities = CITIES.filter(c => c.riskLevel === 4);
  const moderateCities = CITIES.filter(c => c.riskLevel <= 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0066B3]/10 via-white to-blue-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-[#0066B3]/10 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <MapPin className="w-4 h-4" />
                Zone d'intervention
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-6">
                Traitement punaises de lit dans les <span className="text-[#0066B3]">Hauts-de-Seine (92)</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Couverture complète du département 92. Sélectionnez votre ville pour 
                découvrir les données locales d'infestation et nos temps d'intervention.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {[
                  { value: '36', label: 'Communes couvertes', color: 'text-[#0066B3]' },
                  { value: '<2h', label: 'Temps d\'arrivée', color: 'text-[#E31E24]' },
                  { value: '2847+', label: 'Interventions', color: 'text-[#10B981]' },
                  { value: '24/7', label: 'Disponibilité', color: 'text-orange-500' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 shadow-md border border-gray-100 card-hover">
                    <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Carte SVG interactive */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="slide-up">
            <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 text-center">Carte des risques d'infestation - Hauts-de-Seine</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {CITIES.map(city => {
                  const riskColors = {
                    5: 'bg-red-500',
                    4: 'bg-orange-500',
                    3: 'bg-yellow-500',
                    2: 'bg-green-500',
                    1: 'bg-green-400'
                  };
                  return (
                    <Link 
                      key={city.id}
                      to={`/traitement-punaises-de-lit/${city.slug}`}
                      className="group flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                    >
                      <div className={`w-3 h-3 rounded-full ${riskColors[city.riskLevel]}`} />
                      <div className="flex-1">
                        <div className="font-medium group-hover:text-[#0066B3] transition-colors">{city.name}</div>
                        <div className="text-xs text-gray-400">{city.postalCode}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  );
                })}
              </div>
              
              {/* Légende */}
              <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-xs">Risque critique</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-xs">Risque élevé</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-xs">Risque modéré</span>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Villes à risque critique */}
      {criticalCities.length > 0 && (
        <section className="py-12 bg-red-50">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in">
              <div className="flex items-center gap-3 mb-8">
                <AlertTriangle className="w-6 h-6 text-[#E31E24]" />
                <h2 className="text-2xl font-bold text-[#1A1A2E]">
                  Villes à risque critique - Intervention prioritaire
                </h2>
              </div>
            </AnimateOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {criticalCities.map((city, index) => (
                <AnimateOnScroll key={city.id} animation="scale-up" delay={(index % 4) + 1}>
                  <CityCard city={city} />
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Villes à risque élevé */}
      {highRiskCities.length > 0 && (
        <section className="py-12 bg-orange-50">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in">
              <div className="flex items-center gap-3 mb-8">
                <AlertTriangle className="w-6 h-6 text-orange-500" />
                <h2 className="text-2xl font-bold text-[#1A1A2E]">
                  Villes à risque élevé
                </h2>
              </div>
            </AnimateOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {highRiskCities.map((city, index) => (
                <AnimateOnScroll key={city.id} animation="scale-up" delay={(index % 4) + 1}>
                  <CityCard city={city} />
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Villes à risque modéré */}
      {moderateCities.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in">
              <div className="flex items-center gap-3 mb-8">
                <Shield className="w-6 h-6 text-[#10B981]" />
                <h2 className="text-2xl font-bold text-[#1A1A2E]">
                  Villes à risque modéré
                </h2>
              </div>
            </AnimateOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {moderateCities.map((city, index) => (
                <AnimateOnScroll key={city.id} animation="scale-up" delay={(index % 4) + 1}>
                  <CityCard city={city} />
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-[#0066B3]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Votre ville n'apparaît pas dans la liste ?
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Nous intervenons dans l'ensemble du département 92. Contactez-nous pour confirmer notre disponibilité.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${CONTACT.phoneRaw}`}>
              <Button className="bg-white text-[#0066B3] hover:bg-gray-100 h-14 px-8 text-lg font-bold">
                <Phone className="w-5 h-5 mr-2" />
                {CONTACT.phone}
              </Button>
            </a>
            <Link to="/devis">
              <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-[#0066B3]">
                Demander un devis
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default VillesPage;
