import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Thermometer, Flame, Leaf, Zap, Shield, Clock,
  CheckCircle, ArrowRight, Phone, Award, Bug,
  Wind, Gauge, Target
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import ComparisonTable from '../../components/shared/ComparisonTable';
import SEO from '../../components/shared/SEO';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { CONTACT, BRAND } from '../../data/mock';

const TechnologiePage = () => {
  return (
    <main>
      <SEO 
        title="Traitement Thermique HugeTri400 - Technologie Anti-Punaises"
        description="Découvrez le HugeTri400, technologie de traitement thermique brevetée. Élimination 100% des punaises de lit sans produits chimiques. Garanti 188 jours."
        canonical="/technologie"
        service={{
          name: "Traitement thermique HugeTri400",
          description: "Technologie brevetée de traitement thermique pour l'élimination totale des punaises de lit. Procédé Multi AIR-AIR° à 58-88°C."
        }}
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "Technologie HugeTri400" }
        ]}
      />
      
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-red-50 py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <AnimateOnScroll animation="fade-in">
              <div className="inline-flex items-center gap-2 bg-[#E31E24]/10 text-[#E31E24] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Award className="w-4 h-4" />
                Technologie brevetée {BRAND.network}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
                <span className="text-[#E31E24]">HugeTri400</span>
                <span className="block mt-2">Le traitement thermique de référence</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Une technologie exclusive qui élimine <strong>100% des punaises de lit</strong>, 
                larves et œufs en un seul passage, sans aucun produit chimique.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={1}>
              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <Thermometer className="w-5 h-5 text-[#E31E24]" />
                  <span className="font-semibold">58°C - 88°C</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <Leaf className="w-5 h-5 text-[#10B981]" />
                  <span className="font-semibold">100% Écologique</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <Zap className="w-5 h-5 text-orange-500" />
                  <span className="font-semibold">1 seul passage</span>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Comment fonctionne le traitement thermique ?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Une méthode scientifiquement prouvée basée sur la vulnérabilité des punaises aux températures élevées.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Image équipement HugeTri400 */}
          <AnimateOnScroll animation="scale-up">
            <div className="mb-16">
              <div className="relative max-w-5xl mx-auto img-hover-zoom">
                <img 
                  src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/8jetc4pk_Untitled%20design%2816%29.png"
                  alt="Équipement HugeTri400 - Traitement thermique professionnel"
                  className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-2xl"
                  loading="lazy"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/80 via-transparent to-transparent rounded-2xl" />
                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <span className="bg-[#E31E24] px-4 py-2 rounded-full text-sm font-bold">HugeTri400™</span>
                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">Process Multi AIR-AIR°</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Notre équipement en action</h3>
                  <p className="text-white/80 max-w-2xl">
                    Nos techniciens experts utilisent la technologie brevetée HugeTri400 pour éliminer 100% des punaises, 
                    larves et œufs en un seul passage.
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Flame,
                title: 'Phase 1 : Montée en température',
                desc: 'Nos équipements HugeTri400 élèvent progressivement la température de la pièce jusqu\'à 58°C minimum.',
                color: 'bg-orange-100 text-orange-600'
              },
              {
                icon: Wind,
                title: 'Phase 2 : Process Multi AIR-AIR°',
                desc: 'Circulation d\'air optimisée pour atteindre tous les recoins : matelas, sommier, plinthes, prises électriques.',
                color: 'bg-blue-100 text-[#0066B3]'
              },
              {
                icon: Target,
                title: 'Phase 3 : Élimination totale',
                desc: 'Maintien à 88°C pendant plusieurs heures. Tous les stades de vie (adultes, larves, œufs) sont détruits.',
                color: 'bg-red-100 text-[#E31E24]'
              }
            ].map((phase, i) => (
              <AnimateOnScroll key={i} animation="slide-up" delay={i + 1}>
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 card-hover h-full">
                  <div className={`w-16 h-16 ${phase.color} rounded-xl flex items-center justify-center mb-6 icon-hover-rotate`}>
                    <phase.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">{phase.title}</h3>
                  <p className="text-gray-600">{phase.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Infographie température */}
          <AnimateOnScroll animation="slide-up">
            <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6 text-center">Température létale par stade de vie</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { stage: 'Punaises adultes', temp: '45°C', time: '10 min', note: 'Mort instantanée à 58°C' },
                  { stage: 'Larves (nymphes)', temp: '45°C', time: '10 min', note: 'Très sensibles à la chaleur' },
                  { stage: 'Œufs', temp: '55°C', time: '60 min', note: 'Seul le thermique détruit les œufs' }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 rounded-xl p-5 text-center card-hover">
                    <Bug className="w-8 h-8 mx-auto mb-3 text-[#E31E24]" />
                    <h4 className="font-bold mb-2">{item.stage}</h4>
                    <div className="text-2xl font-bold text-[#E31E24] mb-1">{item.temp}</div>
                    <div className="text-sm text-gray-400 mb-2">pendant {item.time}</div>
                    <div className="text-xs text-[#10B981]">{item.note}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="text-gray-400">
                  Notre traitement atteint <span className="text-[#E31E24] font-bold">58°C à 88°C</span> pendant plusieurs heures, 
                  garantissant l'élimination totale de tous les stades de vie.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Pourquoi choisir le traitement thermique ?
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: CheckCircle, title: 'Efficacité 100%', desc: 'Seule méthode qui détruit les œufs, éliminant tout risque de réinfestation' },
              { icon: Leaf, title: 'Zéro produit chimique', desc: 'Aucun risque pour votre santé, vos enfants, vos animaux' },
              { icon: Zap, title: '1 seul passage', desc: 'Résultat définitif en une journée, retour immédiat dans votre logement' },
              { icon: Shield, title: 'Pas de résistance', desc: 'Contrairement aux insecticides, les punaises ne peuvent pas résister à la chaleur' },
              { icon: Clock, title: 'Pas de préparation', desc: 'Pas besoin de laver tout votre linge ou de jeter vos meubles' },
              { icon: Award, title: 'Garantie 188 jours', desc: 'Contrat de résultat unique en Europe avec retraitement gratuit' }
            ].map((item, i) => (
              <AnimateOnScroll key={i} animation="scale-up" delay={(i % 3) + 1}>
                <div className="bg-white rounded-xl p-6 border border-gray-100 card-hover h-full">
                  <item.icon className="w-10 h-10 text-[#10B981] mb-4" />
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Comparaison */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Chimique vs Thermique : la comparaison
              </h2>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slide-up">
            <div className="max-w-4xl mx-auto">
              <ComparisonTable />
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </main>
  );
};

export default TechnologiePage;
