import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building, Hotel, Home, Shield, Car, Clock,
  CheckCircle, FileText, Users, Phone, ArrowRight,
  Lock, Eye, CalendarCheck, BadgeCheck
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { CONTACT, BRAND } from '../../data/mock';

const ProfessionnelsPage = () => {
  const sectors = [
    {
      icon: Hotel,
      title: 'Hôtels & Hébergements',
      desc: 'Préservez votre réputation et la satisfaction client',
      features: ['Intervention nocturne possible', 'Chambre opérationnelle le lendemain', 'Contrat de maintenance préventive']
    },
    {
      icon: Home,
      title: 'Airbnb & Locations',
      desc: 'Protégez vos avis et votre activité locative',
      features: ['Intervention entre deux réservations', 'Certificat de traitement fourni', 'Tarifs multi-logements']
    },
    {
      icon: Building,
      title: 'Syndics & Copropriétés',
      desc: 'Gérez les infestations à l\'échelle du bâtiment',
      features: ['Diagnostic global de l\'immeuble', 'Coordination avec les copropriétaires', 'Facturation individuelle possible']
    },
    {
      icon: Users,
      title: 'Gestionnaires Immobiliers',
      desc: 'Simplifiez la gestion de votre parc locatif',
      features: ['Interlocuteur unique dédié', 'Reporting détaillé', 'Tarifs préférentiels volume']
    }
  ];

  return (
    <main>
      {/* Hero B2B */}
      <section className="relative bg-gradient-to-br from-[#1A1A2E] to-[#0f0f1a] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#0066B3]/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
            <div className="inline-flex items-center gap-2 bg-[#0066B3]/20 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Building className="w-4 h-4" />
              Solutions Professionnels
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Traitement <span className="text-[#0066B3]">discret</span> et <span className="text-[#10B981]">efficace</span> pour les professionnels
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              Hôtels, Airbnb, syndics, gestionnaires : bénéficiez d'un service adapté à vos contraintes 
              d'exploitation avec des véhicules banalisés et des interventions planifiées.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/devis">
                <Button className="bg-[#0066B3] hover:bg-[#004A82] text-white h-14 px-8 text-lg">
                  Demander un devis B2B
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href={`tel:${CONTACT.phoneRaw}`}>
                <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-[#1A1A2E]">
                  <Phone className="w-5 h-5 mr-2" />
                  {CONTACT.phone}
                </Button>
              </a>
            </div>
            </div>

            {/* Image professionnelle - poignée de main */}
            <div className="hidden lg:block relative">
              <img 
                src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/voxiooab_This_person_is_202602031130.jpeg"
                alt="Partenariat professionnel Le Congélo Thermique"
                className="w-full h-[450px] object-cover object-top rounded-2xl shadow-2xl border-2 border-white/10"
                loading="eager"
              />
              {/* Badge overlay */}
              <div className="absolute -bottom-4 -left-4 bg-[#0066B3] text-white px-5 py-3 rounded-xl shadow-lg">
                <div className="font-bold">+500 partenaires</div>
                <div className="text-sm text-white/80">Hôtels, syndics, gestionnaires</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages B2B */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Pourquoi les professionnels nous choisissent
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Car, title: 'Véhicules banalisés', desc: 'Aucun logo visible, discrétion totale pour préserver votre image', color: 'text-[#0066B3]', bg: 'bg-[#0066B3]/10' },
              { icon: Clock, title: '1 seul passage', desc: 'Continuité d\'exploitation maximale, chambre ou logement disponible dès le lendemain', color: 'text-[#10B981]', bg: 'bg-[#10B981]/10' },
              { icon: Eye, title: 'Confidentialité', desc: 'Intervention discrète, documentation confidentielle', color: 'text-[#E31E24]', bg: 'bg-[#E31E24]/10' },
              { icon: Shield, title: 'Garantie 188 jours', desc: 'Contrat de résultat avec retraitement gratuit si nécessaire', color: 'text-orange-500', bg: 'bg-orange-100' }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs d'activité */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Nos clients</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Solutions adaptées à chaque secteur
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {sectors.map((sector, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 bg-[#0066B3]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <sector.icon className="w-8 h-8 text-[#0066B3]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">{sector.title}</h3>
                    <p className="text-gray-600 mb-4">{sector.desc}</p>
                    <ul className="space-y-2">
                      {sector.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#10B981]" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Argument clé : Chimique vs Thermique */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                L'argument qui fait la différence
              </h2>
              <p className="text-gray-600">
                Comparez l'impact sur votre exploitation entre traitement chimique et thermique
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Chimique */}
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-red-700 mb-4">Traitement Chimique</h3>
                <ul className="space-y-3">
                  {[
                    'Fermeture 3 à 5 fois',
                    'Perte de revenus cumulée',
                    'Risques sanitaires pour clients/occupants',
                    'Aucune garantie de résultat',
                    'Dommages à la réputation possibles'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-red-700">
                      <div className="w-5 h-5 bg-red-200 rounded-full flex items-center justify-center">
                        <span className="text-xs">✗</span>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Thermique */}
              <div className="bg-[#10B981]/5 border-2 border-[#10B981] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#10B981] mb-4">HugeTri400 Thermique</h3>
                <ul className="space-y-3">
                  {[
                    '1 seule fermeture',
                    'Perte de revenus minimale',
                    '100% sans risque sanitaire',
                    'Garantie 188 jours',
                    'Certificat de traitement fourni'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[#10B981]">
                      <CheckCircle className="w-5 h-5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA B2B */}
      <section className="py-16 md:py-24 bg-[#0066B3]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Protégez votre activité et votre réputation
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Obtenez un devis personnalisé adapté à votre secteur et à vos contraintes d'exploitation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/devis">
              <Button className="bg-white text-[#0066B3] hover:bg-gray-100 h-14 px-8 text-lg font-bold">
                Demander un devis B2B
              </Button>
            </Link>
            <a href={`tel:${CONTACT.phoneRaw}`}>
              <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-[#0066B3]">
                <Phone className="w-5 h-5 mr-2" />
                {CONTACT.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProfessionnelsPage;
