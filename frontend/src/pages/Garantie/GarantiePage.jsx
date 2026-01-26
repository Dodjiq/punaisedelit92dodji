import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, CheckCircle, Clock, Phone, Award, FileText,
  RefreshCw, Users, ArrowRight, Calendar, ThumbsUp
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { CONTACT, BRAND } from '../../data/mock';

const GarantiePage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#10B981]/10 via-white to-emerald-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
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

            <div className="inline-flex items-center gap-4 bg-white px-6 py-4 rounded-2xl shadow-lg border border-[#10B981]/20">
              <div className="text-5xl font-bold text-[#10B981]">188</div>
              <div className="text-left">
                <div className="text-sm text-gray-500">jours de</div>
                <div className="text-xl font-bold text-[#1A1A2E]">Garantie totale</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ce que couvre la garantie */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Ce que couvre notre garantie
            </h2>
          </div>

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
              <div key={i} className="bg-[#10B981]/5 rounded-2xl p-8 border border-[#10B981]/20">
                <div className="w-14 h-14 bg-[#10B981] rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi 188 jours */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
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
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100">
                    <CheckCircle className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[#1A1A2E]">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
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
          </div>
        </div>
      </section>

      {/* Process de garantie */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Comment activer la garantie ?
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: 1, title: 'Constatez', desc: 'Vous observez des punaises dans la zone traitée' },
              { step: 2, title: 'Appelez', desc: 'Contactez-nous avec votre numéro de dossier' },
              { step: 3, title: 'Vérification', desc: 'Un technicien confirme l\'origine de l\'infestation' },
              { step: 4, title: 'Retraitement', desc: 'Intervention gratuite sous 48h' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-[#10B981] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#10B981]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Choisissez la tranquillité d'esprit
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            188 jours de garantie, traitement 100% écologique, diagnostic gratuit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${CONTACT.phoneRaw}`}>
              <Button className="bg-white text-[#10B981] hover:bg-gray-100 h-14 px-8 text-lg font-bold">
                <Phone className="w-5 h-5 mr-2" />
                {CONTACT.phone}
              </Button>
            </a>
            <Link to="/devis">
              <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-[#10B981]">
                Demander un devis
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GarantiePage;
