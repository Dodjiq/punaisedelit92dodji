import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Shield, CheckCircle, FileCheck, BadgeCheck,
  Phone, ArrowRight, Building, Leaf, Users
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { CONTACT, CERTIFICATIONS, BRAND } from '../../data/mock';

const CertificationsPage = () => {
  const allCertifications = [
    {
      id: 'certibiocide',
      name: 'Certibiocide',
      fullName: 'Certification Certibiocide',
      description: 'Certification obligatoire délivrée par le Ministère de l\'Environnement pour l\'utilisation professionnelle de produits biocides. Garantit une formation complète sur la sécurité et l\'efficacité des traitements.',
      icon: BadgeCheck,
      color: 'bg-[#0066B3]'
    },
    {
      id: 'rge',
      name: 'Qualité RGE',
      fullName: 'Reconnu Garant de l\'Environnement',
      description: 'Label délivré par l\'ADEME attestant de notre engagement pour des pratiques respectueuses de l\'environnement. Notre traitement thermique répond aux plus hauts standards écologiques.',
      icon: Leaf,
      color: 'bg-[#10B981]'
    },
    {
      id: 'iso',
      name: 'ISO 9001:2015',
      fullName: 'Management de la Qualité',
      description: 'Certification internationale garantissant un système de management de la qualité rigoureux. Processus d\'intervention standardisés, traçabilité complète et amélioration continue.',
      icon: Award,
      color: 'bg-orange-500'
    },
    {
      id: 'assurance',
      name: 'RC Professionnelle',
      fullName: 'Responsabilité Civile Professionnelle 2M€',
      description: 'Assurance couvrant l\'intégralité de nos interventions jusqu\'à 2 millions d\'euros. Protection complète de vos biens pendant et après le traitement.',
      icon: Shield,
      color: 'bg-[#E31E24]'
    },
    {
      id: 'formation',
      name: 'Formation Continue',
      fullName: 'Techniciens Certifiés',
      description: 'Tous nos techniciens suivent une formation initiale de 120 heures et des recyclages annuels. Maîtrise complète de la technologie HugeTri400 et du Process Multi AIR-AIR°.',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      id: 'reseau',
      name: `Réseau ${BRAND.network}`,
      fullName: 'Membre du Réseau National',
      description: 'Membre agréé du réseau Le Congélo Thermique, leader français du traitement thermique des punaises de lit. Accès aux dernières innovations et protocoles.',
      icon: Building,
      color: 'bg-[#1A1A2E]'
    }
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#0066B3]/10 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Award className="w-4 h-4" />
              Excellence & Conformité
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-6">
              Nos <span className="text-[#0066B3]">certifications</span> et <span className="text-[#10B981]">agréments</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Choisir Expert Punaise 92, c'est choisir un professionnel certifié, assuré et 
              membre d'un réseau de confiance.
            </p>

            {/* Badges rapides */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {allCertifications.slice(0, 4).map((cert) => (
                <div key={cert.id} className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <div className={`w-8 h-8 ${cert.color} rounded-full flex items-center justify-center`}>
                    <cert.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold text-sm">{cert.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Détail des certifications */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allCertifications.map((cert) => (
              <div key={cert.id} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-shadow">
                <div className={`w-16 h-16 ${cert.color} rounded-xl flex items-center justify-center mb-5`}>
                  <cert.icon className="w-8 h-8 text-white" />
                </div>
                <div className="inline-block bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded mb-3">
                  {cert.name}
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">{cert.fullName}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi c'est important */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Pourquoi les certifications sont importantes ?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Protection de votre santé',
                  desc: 'Un professionnel non certifié peut utiliser des produits dangereux ou des méthodes inefficaces qui prolongent votre exposition aux punaises.'
                },
                {
                  title: 'Garantie de résultat',
                  desc: 'Nos certifications nous engagent à respecter des protocoles précis et à garantir l\'efficacité de nos interventions.'
                },
                {
                  title: 'Couverture assurance',
                  desc: 'Notre RC Pro couvre tout dommage éventuel lors de l\'intervention. Sans assurance, vous n\'avez aucun recours.'
                },
                {
                  title: 'Traçabilité complète',
                  desc: 'Certificat de traitement, rapport d\'intervention, garantie écrite : tous les documents pour vos démarches.'
                }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-[#10B981] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0066B3]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Faites confiance à un expert certifié
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Diagnostic gratuit par un technicien certifié. Devis détaillé et transparent.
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
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CertificationsPage;
