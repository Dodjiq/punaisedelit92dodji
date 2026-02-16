import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Shield, Clock, MapPin, Phone, Mail,
  CheckCircle, Star, Calendar, Target, Heart,
  ArrowRight, Users, Building, Leaf, Zap, Eye,
  Trophy, Truck, Home, Hotel
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import SEO from '../../components/shared/SEO';
import { CONTACT, BRAND, STATS } from '../../data/mock';

// ============================================
// PAGE À PROPOS - Template E-E-A-T
// Histoire, valeurs, mission de l'entreprise
// ============================================

// DONNÉES ENTREPRISE
const COMPANY_DATA = {
  // Histoire
  story: `François Pulicari, fort de 12 années d'expérience dans la lutte antiparasitaire, est également le fondateur du réseau Le Congélo Thermique, leader français du traitement thermique des punaises de lit. 
  Face à l'explosion des infestations en Île-de-France et aux limites des traitements chimiques traditionnels, 
  François a été parmi les premiers en France à adopter le traitement thermique professionnel avec la technologie HugeTri400.
  Aujourd'hui, avec une équipe de techniciens certifiés, Expert Punaise 92 est la référence dans les Hauts-de-Seine.`,
  
  // Mission
  mission: "Offrir une solution définitive, écologique et garantie aux problèmes de punaises de lit dans les Hauts-de-Seine.",
  
  // Vision
  vision: "Devenir la référence du traitement thermique anti-punaises dans toute l'Île-de-France.",
  
  // Record de France
  recordFrance: {
    title: "Record de France de chauffe thermique",
    subtitle: "Établissement public pour seniors",
    description: "89 appartements dont 48 infestés par les punaises de lit, avec risque de fermeture par l'ARS. Nous avons effectué 48 chauffes en seulement 15 jours et tout est rentré dans l'ordre. Un exploit logistique et technique qui démontre notre capacité à gérer les situations les plus critiques.",
    stats: {
      appartements: "89",
      infestes: "48",
      jours: "15"
    }
  },
  
  // Expertise variée
  expertise: [
    "Chalets entiers",
    "Hôtels du basic au 5 étoiles",
    "Airbnb et locations saisonnières",
    "Cabines de camions (N°1 en Europe)",
    "Habitations bois (impossibles à traiter par pulvérisation)"
  ],
  
  // Point technique sur le bois
  boisExpertise: "Toutes les habitations en bois ne peuvent être traitées par pulvérisation : le produit chimique est absorbé par le bois et la molécule n'est pas activée. Seul le traitement thermique HugeTri400 a fait ses preuves sur ce type de structure.",
  
  // Valeurs
  values: [
    {
      icon: Shield,
      title: "Efficacité",
      description: "Un seul passage pour une élimination totale. Nous garantissons nos résultats."
    },
    {
      icon: Leaf,
      title: "Écologie",
      description: "Traitement 100% thermique, sans aucun produit chimique. Respectueux de votre santé et de l'environnement."
    },
    {
      icon: Eye,
      title: "Transparence",
      description: "Devis clair et détaillé. Pas de frais cachés, pas de mauvaises surprises."
    },
    {
      icon: Heart,
      title: "Écoute",
      description: "Nous comprenons le stress que représente une infestation. Notre équipe vous accompagne avec empathie."
    },
  ],
  
  // Chiffres clés
  stats: {
    experience: "12 ans",
    interventions: "2847+",
    satisfaction: "100%",
    guarantee: "188 jours",
    employees: "4",
    cities: "36 villes",
  },
  
  // Certifications
  certifications: ["Certibiocide"],
  
  // Réseau
  network: {
    name: "Le Congélo Thermique",
    description: "François Pulicari est le fondateur du réseau Le Congélo Thermique, leader français du traitement thermique des punaises de lit. Expert Punaise 92 bénéficie ainsi de la technologie la plus avancée du marché.",
    benefits: [
      "Technologie HugeTri400 exclusive",
      "Formation continue des équipes",
      "Standards de qualité stricts",
      "Garantie réseau national",
      "N°1 en Europe sur les cabines de camions"
    ]
  },
  
  // Localisation
  location: {
    address: "81 rue de Bezons",
    city: "Courbevoie",
    zipCode: "92400",
    department: "Hauts-de-Seine (92)",
    coverage: "Tout le département des Hauts-de-Seine"
  }
};

const AProposPage = () => {
  return (
    <main>
      <SEO 
        title="À Propos - Expert Punaise 92 | Notre Histoire et Nos Valeurs"
        description="Découvrez Expert Punaise 92, spécialiste du traitement thermique des punaises de lit dans les Hauts-de-Seine. Notre histoire, notre mission, nos valeurs."
        canonical="/a-propos"
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "À Propos" }
        ]}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#E31E24]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#0066B3]/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#0066B3]/10 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Building className="w-4 h-4" />
              À Propos
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
              Votre partenaire contre les <span className="text-[#E31E24]">punaises de lit</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {COMPANY_DATA.mission}
            </p>

            {/* Stats rapides */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { value: COMPANY_DATA.stats.experience, label: "d'expérience" },
                { value: COMPANY_DATA.stats.interventions, label: "Interventions" },
                { value: COMPANY_DATA.stats.satisfaction, label: "Satisfaction" },
                { value: COMPANY_DATA.stats.cities, label: "Villes couvertes" },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="text-2xl font-bold text-[#E31E24]">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative">
                <img 
                  src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/7lqr83o8_These_three_people_202602031128.jpeg"
                  alt="Équipe Expert Punaise 92"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#E31E24] text-white px-5 py-3 rounded-xl shadow-lg">
                  <div className="font-bold">{COMPANY_DATA.stats.experience}</div>
                  <div className="text-sm text-white/80">d'expérience</div>
                </div>
              </div>

              {/* Texte */}
              <div>
                <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Notre Histoire</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-6">
                  Le fondateur du réseau Le Congélo Thermique
                </h2>
                <div className="prose prose-lg text-gray-600">
                  <p>{COMPANY_DATA.story}</p>
                  <p className="mt-4">
                    Aujourd'hui, Expert Punaise 92 est fier d'avoir réalisé plus de {COMPANY_DATA.stats.interventions} interventions 
                    avec un taux de satisfaction de {COMPANY_DATA.stats.satisfaction}.
                  </p>
                </div>
                
                {/* Certification */}
                <div className="mt-6 flex items-center gap-3 bg-[#0066B3]/10 rounded-xl p-4">
                  <Award className="w-8 h-8 text-[#0066B3]" />
                  <div>
                    <div className="font-bold text-[#1A1A2E]">Certification Certibiocide</div>
                    <div className="text-sm text-gray-500">Agrément officiel pour l'application de biocides</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Record de France */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#1A1A2E] to-[#0f172a]">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-[#E31E24]/20 text-[#E31E24] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <Trophy className="w-4 h-4" />
                Record de France
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {COMPANY_DATA.recordFrance.title}
              </h2>
              <p className="text-xl text-[#E31E24] font-semibold">
                {COMPANY_DATA.recordFrance.subtitle}
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12">
              <p className="text-lg text-gray-300 text-center mb-10 max-w-3xl mx-auto">
                {COMPANY_DATA.recordFrance.description}
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center bg-white/5 rounded-2xl p-6">
                  <div className="text-5xl font-bold text-white mb-2">{COMPANY_DATA.recordFrance.stats.appartements}</div>
                  <div className="text-gray-400">appartements</div>
                </div>
                <div className="text-center bg-[#E31E24]/20 rounded-2xl p-6 border border-[#E31E24]/30">
                  <div className="text-5xl font-bold text-[#E31E24] mb-2">{COMPANY_DATA.recordFrance.stats.infestes}</div>
                  <div className="text-gray-400">appartements traités</div>
                </div>
                <div className="text-center bg-[#10B981]/20 rounded-2xl p-6 border border-[#10B981]/30">
                  <div className="text-5xl font-bold text-[#10B981] mb-2">{COMPANY_DATA.recordFrance.stats.jours}</div>
                  <div className="text-gray-400">jours seulement</div>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 text-[#10B981] font-semibold">
                  <CheckCircle className="w-5 h-5" />
                  Risque de fermeture ARS évité - Établissement sauvé
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise variée */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Notre Expertise</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                N°1 en Europe sur les cas complexes
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Nous avons déjà traité tous types de structures, des plus classiques aux plus atypiques.
              </p>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
              {[
                { icon: Home, label: "Chalets entiers", color: "#10B981" },
                { icon: Hotel, label: "Hôtels basic au 5★", color: "#0066B3" },
                { icon: Building, label: "Airbnb", color: "#E31E24" },
                { icon: Truck, label: "Cabines camions", highlight: true, sublabel: "N°1 Europe" },
                { icon: Home, label: "Habitations bois", color: "#F59E0B" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={i} 
                    className={`rounded-2xl p-5 text-center transition-all hover:scale-105 ${
                      item.highlight 
                        ? 'bg-[#E31E24] text-white' 
                        : 'bg-gray-50 border border-gray-100'
                    }`}
                  >
                    <Icon className={`w-10 h-10 mx-auto mb-3 ${item.highlight ? 'text-white' : ''}`} style={{ color: item.highlight ? undefined : item.color }} />
                    <div className={`font-semibold ${item.highlight ? 'text-white' : 'text-[#1A1A2E]'}`}>{item.label}</div>
                    {item.sublabel && (
                      <div className="text-xs mt-1 bg-white/20 rounded-full px-2 py-1 inline-block">{item.sublabel}</div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Expertise bois */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">
                    Spécialiste des habitations en bois
                  </h3>
                  <p className="text-gray-600">
                    {COMPANY_DATA.boisExpertise}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Ce qui nous guide</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ces principes guident chacune de nos interventions et nos relations avec nos clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {COMPANY_DATA.values.map((value, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-[#E31E24]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-[#E31E24]" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Réseau */}
      <section className="py-16 md:py-24 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Notre Réseau</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">
                  Fondateur du réseau {COMPANY_DATA.network.name}
                </h2>
                <p className="text-gray-300 mb-6">
                  {COMPANY_DATA.network.description}
                </p>
                <ul className="space-y-3">
                  {COMPANY_DATA.network.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Logo/Image réseau */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/8jetc4pk_Untitled%20design%2816%29.png"
                  alt="Technologie HugeTri400"
                  className="w-full h-48 object-cover rounded-xl mb-6"
                />
                <h3 className="text-2xl font-bold text-white mb-2">HugeTri400</h3>
                <p className="text-gray-400 text-sm">
                  Technologie brevetée de traitement thermique Multi AIR-AIR°
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone d'Intervention */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Zone de couverture</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-6">
              Nous intervenons dans tout le 92
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Notre équipe intervient dans les 36 communes du département des Hauts-de-Seine. 
              Intervention très rapide après validation de votre devis dans la plupart des villes.
            </p>

            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-[#E31E24]" />
                <span className="text-lg font-semibold text-[#1A1A2E]">Notre adresse</span>
              </div>
              <p className="text-gray-600">
                {COMPANY_DATA.location.address}<br />
                {COMPANY_DATA.location.zipCode} {COMPANY_DATA.location.city}
              </p>
            </div>

            <Link to="/villes">
              <Button className="bg-[#0066B3] hover:bg-[#004A82] text-white">
                Voir toutes les villes couvertes
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#E31E24] to-[#B91C20]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Besoin d'une intervention ?
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Contactez-nous pour un diagnostic gratuit et un devis détaillé sous 2h.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${CONTACT.phoneRaw}`}>
              <Button className="bg-white text-[#E31E24] hover:bg-gray-100 h-14 px-8 text-lg font-bold">
                <Phone className="w-5 h-5 mr-2" />
                {CONTACT.phone}
              </Button>
            </a>
            <Link to="/devis">
              <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-[#E31E24]">
                Demander un devis gratuit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AProposPage;
