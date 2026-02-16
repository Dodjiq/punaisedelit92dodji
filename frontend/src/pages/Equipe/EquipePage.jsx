import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Shield, Clock, MapPin, Phone, Mail,
  CheckCircle, Star, Calendar, Briefcase, GraduationCap,
  ArrowRight, Users, Building
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import SEO from '../../components/shared/SEO';
import { CONTACT, BRAND } from '../../data/mock';

// ============================================
// PAGE NOTRE ÉQUIPE - Template E-E-A-T
// Données réelles de l'équipe
// ============================================

// DONNÉES ÉQUIPE
const TEAM_DATA = {
  // Fondateur / Dirigeant
  founder: {
    name: "François Pulicari",
    role: "Fondateur & Directeur Technique",
    photo: "https://customer-assets.emergentagent.com/job_punaise92-web/artifacts/otx7l588_hf_20260204_163701_98c45474-f136-4ff1-9eda-1dfc8f11a4c4.png",
    bio: "Fort de 12 années d'expérience dans la lutte antiparasitaire, François a fondé Expert Punaise 92 avec une vision claire : offrir une solution définitive et écologique aux problèmes de punaises de lit. Passionné par les nouvelles technologies, il a été parmi les premiers en France à adopter le traitement thermique professionnel.",
    experience: "12 ans d'expérience",
    certifications: ["Certibiocide", "Certiphyto", "Formation HugeTri400"],
    specialties: ["Traitement thermique", "Gestion de crise", "Formation équipe"],
    linkedin: "", // URL LinkedIn (optionnel)
  },
  
  // Membres de l'équipe
  members: [
    {
      name: "Jérôme",
      role: "Technicien Senior",
      photo: "https://customer-assets.emergentagent.com/job_a7b11fa4-4eb8-4a14-93c3-ec65e6bb34ba/artifacts/olguq2xe_This_man_is_202602041637.jpeg",
      experience: "8 ans",
      certifications: ["Certibiocide", "HugeTri400"],
      specialties: ["Interventions résidentielles", "Diagnostics"],
    },
    {
      name: "Cynthia",
      role: "Technicienne",
      photo: "https://customer-assets.emergentagent.com/job_a7b11fa4-4eb8-4a14-93c3-ec65e6bb34ba/artifacts/9rhmofvw_Closeup_shot_she_202602041630.jpeg",
      experience: "5 ans",
      certifications: ["Certibiocide", "HugeTri400"],
      specialties: ["Interventions professionnelles", "Hôtellerie"],
    },
    {
      name: "Patrick",
      role: "Technicien",
      photo: "https://customer-assets.emergentagent.com/job_a7b11fa4-4eb8-4a14-93c3-ec65e6bb34ba/artifacts/pza3isj5_Please_make_me_202602041647.jpeg",
      experience: "6 ans",
      certifications: ["Certibiocide"],
      specialties: ["Copropriétés", "Logements sociaux"],
    },
  ],
  
  // Statistiques équipe
  stats: {
    totalExperience: "12", // Années d'expérience du fondateur
    interventions: "2847",
    certifications: "3",
    satisfaction: "100%",
  }
};

const EquipePage = () => {
  return (
    <main>
      <SEO 
        title="Notre Équipe d'Experts - Techniciens Certifiés Punaises de Lit"
        description="Découvrez l'équipe d'Expert Punaise 92 : techniciens certifiés Certibiocide et Certiphyto, formés à la technologie HugeTri400. Expérience et professionnalisme."
        canonical="/equipe"
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "Notre Équipe" }
        ]}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#1A1A2E] to-[#0f0f1a] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#E31E24]/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#E31E24]/20 text-[#E31E24] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Users className="w-4 h-4" />
              Notre Équipe
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Des <span className="text-[#E31E24]">experts certifiés</span> à votre service
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Une équipe de professionnels formés et certifiés, spécialisés dans le traitement 
              thermique des punaises de lit depuis plus de {TEAM_DATA.stats.totalExperience} ans cumulés.
            </p>

            {/* Stats rapides */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { value: TEAM_DATA.stats.totalExperience, label: "Années d'expérience", icon: Calendar },
                { value: TEAM_DATA.stats.interventions, label: "Interventions", icon: CheckCircle },
                { value: TEAM_DATA.stats.certifications, label: "Certifications", icon: Award },
                { value: TEAM_DATA.stats.satisfaction, label: "Satisfaction", icon: Star },
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                  <stat.icon className="w-6 h-6 text-[#E31E24] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fondateur / Dirigeant */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Photo */}
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={TEAM_DATA.founder.photo}
                    alt={TEAM_DATA.founder.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Badge expérience */}
                <div className="absolute -bottom-4 -right-4 bg-[#E31E24] text-white px-6 py-3 rounded-xl shadow-lg">
                  <div className="font-bold">{TEAM_DATA.founder.experience}</div>
                  <div className="text-sm text-white/80">d'expérience</div>
                </div>
              </div>

              {/* Infos */}
              <div>
                <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Direction</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-2">
                  {TEAM_DATA.founder.name}
                </h2>
                <p className="text-[#0066B3] font-semibold mb-6">{TEAM_DATA.founder.role}</p>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {TEAM_DATA.founder.bio}
                </p>

                {/* Certifications */}
                <div className="mb-6">
                  <h4 className="font-semibold text-[#1A1A2E] mb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#E31E24]" />
                    Certifications
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {TEAM_DATA.founder.certifications.map((cert, i) => (
                      <span key={i} className="bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full text-sm font-medium">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Spécialités */}
                <div>
                  <h4 className="font-semibold text-[#1A1A2E] mb-3 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#0066B3]" />
                    Spécialités
                  </h4>
                  <ul className="space-y-2">
                    {TEAM_DATA.founder.specialties.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <CheckCircle className="w-4 h-4 text-[#10B981]" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Équipe Technique */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">L'équipe</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Nos Techniciens Certifiés
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Chaque membre de notre équipe est formé et certifié pour garantir des interventions 
              de qualité professionnelle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {TEAM_DATA.members.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                {/* Photo */}
                <div className="h-64 bg-gradient-to-br from-slate-200 to-slate-300 relative">
                  {member.photo ? (
                    <img 
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 bg-slate-400 rounded-full flex items-center justify-center">
                        <Users className="w-12 h-12 text-white" />
                      </div>
                    </div>
                  )}
                  {/* Badge expérience */}
                  <div className="absolute top-4 right-4 bg-[#E31E24] text-white px-3 py-1 rounded-full text-sm font-bold">
                    {member.experience}
                  </div>
                </div>

                {/* Infos */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-1">{member.name}</h3>
                  <p className="text-[#0066B3] font-medium mb-4">{member.role}</p>

                  {/* Certifications */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {member.certifications.map((cert, j) => (
                      <span key={j} className="bg-[#10B981]/10 text-[#10B981] px-2 py-0.5 rounded text-xs font-medium">
                        {cert}
                      </span>
                    ))}
                  </div>

                  {/* Spécialités */}
                  <div className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">Spécialités : </span>
                    {member.specialties.join(", ")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Engagements */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Nos Engagements
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Certifiés", desc: "Tous nos techniciens sont certifiés Certibiocide et formés HugeTri400", color: "text-[#E31E24]", bg: "bg-[#E31E24]/10" },
              { icon: Clock, title: "Réactifs", desc: "Intervention très rapide après validation de votre devis dans tout le département 92", color: "text-[#0066B3]", bg: "bg-[#0066B3]/10" },
              { icon: Award, title: "Garantis", desc: "188 jours de garantie avec retraitement gratuit si nécessaire", color: "text-[#10B981]", bg: "bg-[#10B981]/10" },
              { icon: Users, title: "Disponibles", desc: "Équipe disponible 7j/7 de 7h à 20h pour vos urgences", color: "text-orange-500", bg: "bg-orange-100" },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1A1A2E]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Une question ? Contactez notre équipe
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Nos experts sont disponibles pour répondre à toutes vos questions et planifier une intervention.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${CONTACT.phoneRaw}`}>
              <Button className="bg-[#E31E24] hover:bg-[#B91C20] text-white h-14 px-8 text-lg">
                <Phone className="w-5 h-5 mr-2" />
                {CONTACT.phone}
              </Button>
            </a>
            <Link to="/devis">
              <Button variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-[#1A1A2E]">
                Demander un devis gratuit
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EquipePage;
