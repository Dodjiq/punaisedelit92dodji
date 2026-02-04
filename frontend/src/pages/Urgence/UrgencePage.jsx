import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Clock, Shield, AlertTriangle, Zap, CheckCircle,
  MapPin, Car, FileText, ArrowRight
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import AnimatedCounter from '../../components/shared/AnimatedCounter';
import SEO from '../../components/shared/SEO';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { CONTACT, BRAND, STATS, CITIES } from '../../data/mock';

const UrgencePage = () => {
  return (
    <main>
      <SEO 
        title="Urgence Punaises de Lit 92 - Intervention Immédiate 24h/7j"
        description="Intervention d'urgence punaises de lit dans les Hauts-de-Seine. Technicien disponible 24h/7j, arrivée en moins de 2h. Appelez maintenant !"
        canonical="/urgence"
        service={{
          name: "Intervention urgence punaises de lit",
          description: "Service d'intervention d'urgence 24h/7j pour traitement des punaises de lit dans tout le département 92."
        }}
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "Urgence 24h/7j" }
        ]}
      />
      
      {/* HERO URGENCE - Design agressif rouge */}
      <section className="relative bg-gradient-to-br from-[#E31E24] via-[#B91C20] to-[#8B0000] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-black/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Urgency Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-bold mb-6 animate-pulse">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
              </span>
              URGENCE 24H/7J - INTERVENTION IMMÉDIATE
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Punaises de lit ?
              <span className="block text-yellow-300">On arrive en moins de 2 heures</span>
            </h1>

            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Équipe d'intervention disponible <strong>7j/7, 24h/24</strong> dans tout le département 92. 
              Diagnostic gratuit sur place, devis immédiat.
            </p>

            {/* Main CTA - Pulse Glow */}
            <a 
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-4 bg-white text-[#E31E24] px-10 py-5 rounded-full font-bold text-2xl hover:bg-gray-100 transition-all shadow-2xl pulse-glow mb-8"
            >
              <Phone className="w-8 h-8" />
              <span>{CONTACT.phone}</span>
            </a>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>Réponse en moins de 5 min</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>Diagnostic gratuit</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-5 h-5" />
                <span>Véhicule sur place sous 2h</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#1A1A2E] py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#E31E24] mb-1">
                <AnimatedCounter end={2} prefix="<" suffix="h" />
              </div>
              <div className="text-gray-400 text-sm">Temps d'arrivée</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-gray-400 text-sm">Disponibilité</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#10B981] mb-1">Gratuit</div>
              <div className="text-gray-400 text-sm">Diagnostic</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#0066B3] mb-1">92</div>
              <div className="text-gray-400 text-sm">Tout le département</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process d'urgence */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Comment fonctionne notre intervention d'urgence ?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Un processus simple et rapide pour vous libérer des punaises de lit au plus vite.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, icon: Phone, title: 'Vous appelez', desc: 'Nous répondons en moins de 5 minutes, même la nuit', color: 'bg-[#E31E24]' },
              { step: 2, icon: Car, title: 'On arrive', desc: 'Un technicien est sur place en moins de 2 heures', color: 'bg-[#0066B3]' },
              { step: 3, icon: FileText, title: 'Diagnostic gratuit', desc: 'Évaluation de l\'infestation et devis immédiat', color: 'bg-[#10B981]' },
              { step: 4, icon: Zap, title: 'Traitement', desc: 'Élimination totale en un seul passage garanti', color: 'bg-orange-500' }
            ].map((item) => (
              <AnimateOnScroll key={item.step} animation="scale-up" delay={item.step}>
                <div className="relative">
                  <div className="bg-gray-50 rounded-2xl p-6 h-full border border-gray-100 card-hover">
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4`}>
                      {item.step}
                    </div>
                    <div className="w-10 h-10 bg-white shadow-md rounded-lg flex items-center justify-center mb-4">
                      <item.icon className="w-5 h-5 text-gray-700" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                  {item.step < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <ArrowRight className="w-6 h-6 text-gray-300" />
                    </div>
                  )}
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi l'urgence */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-red-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll animation="slide-in-left">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#E31E24]/10 text-[#E31E24] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <AlertTriangle className="w-4 h-4" />
                  Information critique
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-6">
                  Pourquoi agir vite est essentiel ?
                </h2>
                
                <div className="space-y-4">
                  {[
                    {
                      title: 'Reproduction exponentielle',
                      desc: 'Une femelle pond 5 à 15 œufs par jour. En 1 mois, une punaise peut engendrer 500 descendants.'
                    },
                    {
                      title: 'Propagation rapide',
                      desc: 'Les punaises migrent vers les pièces voisines et les appartements adjacents en quelques semaines.'
                    },
                    {
                      title: 'Impact santé',
                      desc: 'Troubles du sommeil, stress, réactions allergiques... Les conséquences s\'aggravent avec le temps.'
                    },
                    {
                      title: 'Coût croissant',
                      desc: 'Plus l\'infestation est avancée, plus le traitement est long et coûteux.'
                    }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-red-100 card-hover">
                      <div className="w-8 h-8 bg-[#E31E24] rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#1A1A2E]">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>

            {/* Timeline visuelle */}
            <AnimateOnScroll animation="slide-in-right">
              <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6">Progression d'une infestation non traitée</h3>
                <div className="space-y-6">
                  {[
                    { week: 'Semaine 1', count: '10-50', level: 'Début', color: 'bg-yellow-500', width: '20%' },
                    { week: 'Semaine 2', count: '50-200', level: 'Légère', color: 'bg-orange-500', width: '35%' },
                    { week: 'Mois 1', count: '200-500', level: 'Modérée', color: 'bg-orange-600', width: '55%' },
                    { week: 'Mois 2', count: '500-2000', level: 'Sévère', color: 'bg-red-500', width: '75%' },
                    { week: 'Mois 3+', count: '2000+', level: 'Critique', color: 'bg-red-700', width: '100%' }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">{item.week}</span>
                        <span className="font-semibold">{item.count} punaises</span>
                      </div>
                      <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                          style={{ width: item.width }}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Niveau : {item.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Zones couvertes */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Intervention rapide dans tout le 92
              </h2>
              <p className="text-gray-600">Temps d'intervention moyen par ville</p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-up">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {CITIES.map((city) => (
                <Link 
                  key={city.id}
                  to={`/ville/${city.slug}`}
                  className="bg-gray-50 hover:bg-[#E31E24] group rounded-xl p-4 transition-all duration-300 border border-gray-100 hover:border-[#E31E24] card-hover"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#E31E24] group-hover:text-white" />
                    <div>
                      <div className="font-semibold text-[#1A1A2E] group-hover:text-white">{city.name}</div>
                      <div className="text-sm text-gray-500 group-hover:text-white/80">{city.avgResponseTime}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
};

export default UrgencePage;
