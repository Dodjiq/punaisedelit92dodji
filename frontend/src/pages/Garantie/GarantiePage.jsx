import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, CheckCircle, Clock, Phone, Award, FileText,
  RefreshCw, Users, ArrowRight, Calendar, ThumbsUp
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { CONTACT, BRAND } from '../../data/mock';

const GarantiePage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#10B981]/10 via-white to-emerald-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Shield className="w-4 h-4" />
                Contrat de résultat unique en Europe
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
                Garantie <span className="text-[#10B981]">188 jours</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                La garantie la plus longue du marché. Si des punaises réapparaissent dans les 188 jours 
                suivant notre intervention, nous revenons gratuitement.
              </p>

              <div className="inline-flex items-center gap-4 bg-white px-6 py-4 rounded-2xl shadow-lg border border-[#10B981]/20 float">
                <div className="text-5xl font-bold text-[#10B981]">188</div>
                <div className="text-left">
                  <div className="text-sm text-gray-500">jours de</div>
                  <div className="text-xl font-bold text-[#1A1A2E]">Garantie totale</div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Ce que couvre la garantie */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Ce que couvre notre garantie
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: RefreshCw,
                title: 'Retraitement gratuit',
                desc: 'Si des punaises réapparaissent dans la zone traitée pendant 188 jours, nous intervenons sans frais supplémentaires.'
              },
              {
                icon: FileText,
                title: 'Certificat de traitement',
                desc: 'Document officiel attestant du traitement effectué, utile pour les assurances et les propriétaires.'
              },
              {
                icon: Users,
                title: 'Suivi personnalisé',
                desc: 'Un conseiller dédié vous accompagne et répond à toutes vos questions après l\'intervention.'
              }
            ].map((item, i) => (
              <AnimateOnScroll key={i} animation="scale-up" delay={i + 1}>
                <div className="bg-[#10B981]/5 rounded-2xl p-8 border border-[#10B981]/20 card-hover h-full">
                  <div className="w-14 h-14 bg-[#10B981] rounded-xl flex items-center justify-center mb-5 icon-hover-rotate">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Important : Conditions de garantie */}
{/* <section className="py-12 bg-amber-50 border-y border-amber-200">
  <div className="container mx-auto px-4">
    <AnimateOnScroll animation="fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start gap-4 bg-white p-6 rounded-xl border-2 border-amber-300 shadow-sm">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1A1A2E] mb-3">
              Conditions de la garantie
            </h3>
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Notre garantie couvre uniquement les punaises persistantes du traitement initial.</strong> 
                Si une nouvelle infestation est importée de l'extérieur (voyage, meuble d'occasion, visiteur), 
                elle n'est pas couverte par la garantie.
              </p>
              <p className="text-sm bg-amber-50 p-3 rounded-lg border border-amber-200">
                💡 <strong>Pourquoi nous le savons rapidement :</strong> N'utilisant pas de produits chimiques rémanents, 
                toute punaise encore présente après notre traitement thermique recommence à vivre normalement immédiatement. 
                <strong> Un éventuel problème se manifeste donc dans les 10 premiers jours</strong>, 
                pas 6 mois après.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AnimateOnScroll>
  </div>
</section> */}
{/* Note importante */}
<section className="py-8 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="max-w-3xl mx-auto">
      <div className="flex items-start gap-3 text-sm text-gray-600 bg-white p-4 rounded-lg border border-gray-200">
        <Shield className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#1A1A2E]">Important :</strong> La garantie couvre uniquement les punaises persistantes du traitement initial. 
          Une nouvelle infestation importée de l'extérieur n'est pas couverte. 
          Grâce à notre traitement thermique sans produits chimiques rémanents, 
          tout problème se manifeste dans les 10 premiers jours, pas 6 mois après.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Pourquoi 188 jours */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll animation="slide-in-left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-6">
                  Pourquoi exactement 188 jours ?
                </h2>
                <p className="text-gray-600 mb-6">
                  Ce n'est pas un chiffre au hasard. 188 jours correspondent à <strong>plus de 6 mois</strong>, 
                  soit la durée maximale de survie d'une punaise de lit adulte en conditions favorables.
                </p>
                
                <div className="space-y-4">
                  {[
                    {
                      title: 'Cycle de vie complet couvert',
                      desc: 'De l\'œuf à l\'adulte reproducteur, tout le cycle est inclus dans notre garantie.'
                    },
                    {
                      title: 'Détection d\'une éventuelle réintroduction',
                      desc: 'Si une nouvelle infestation est importée (voyage, meuble), elle se manifeste dans ce délai.'
                    },
                    {
                      title: 'Confiance totale',
                      desc: 'Nous assumons la responsabilité de notre traitement bien au-delà des standards du marché (30-90 jours).'
                    }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 card-hover">
                      <CheckCircle className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-[#1A1A2E]">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>

            {/* Timeline */}
            <AnimateOnScroll animation="slide-in-right">
              <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#10B981]" />
                  Couverture dans le temps
                </h3>
                <div className="space-y-6">
                  {[
                    { period: 'Jour 1', event: 'Traitement thermique HugeTri400', status: 'Élimination totale' },
                    { period: 'Jour 1-30', event: 'Période de surveillance initiale', status: 'Couvert' },
                    { period: 'Jour 31-90', event: 'Garantie standard marché (concurrence)', status: 'Couvert' },
                    { period: 'Jour 91-188', event: 'Extension exclusive {BRAND.network}', status: 'Couvert' },
                    { period: 'Jour 189+', event: 'Tarif fidélité si nouvelle infestation', status: '-20%' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-20 text-sm text-gray-400">{item.period}</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{item.event}</div>
                      </div>
                      <div className={`text-xs font-bold px-2 py-1 rounded-full ${
                        item.status === 'Couvert' ? 'bg-[#10B981] text-white' :
                        item.status === '-20%' ? 'bg-[#0066B3] text-white' :
                        'bg-[#E31E24] text-white'
                      }`}>
                        {item.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Process de garantie */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Comment activer la garantie ?
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: 1, title: 'Constatez', desc: 'Vous observez des punaises dans la zone traitée' },
              { step: 2, title: 'Appelez', desc: 'Contactez-nous avec votre numéro de dossier' },
              { step: 3, title: 'Vérification', desc: 'Un technicien confirme l\'origine de l\'infestation' },
              { step: 4, title: 'Retraitement', desc: 'Intervention gratuite sous 48h' }
            ].map((item) => (
              <AnimateOnScroll key={item.step} animation="scale-up" delay={item.step}>
                <div className="text-center">
                  <div className="w-14 h-14 bg-[#10B981] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 btn-hover-lift">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default GarantiePage;
