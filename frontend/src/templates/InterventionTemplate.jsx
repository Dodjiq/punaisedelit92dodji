import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { 
  Phone, MapPin, Calendar, Clock, Shield, ChevronRight,
  ArrowLeft, ArrowRight, Home, Star, CheckCircle, Thermometer,
  Award, User, Building, AlertTriangle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import contentData from '../data/content_data.json';
import TrustBar from '../components/shared/TrustBar';
import DynamicImage from '../components/shared/DynamicImage';
import BeforeAfterSlider from '../components/shared/BeforeAfterSlider';
import SEO from '../components/shared/SEO';

// ============================================
// TEMPLATE INTERVENTION - PAGE PREUVE SOCIALE
// Design System 2026 High-Tech / Glassmorphism
// ============================================

const InterventionTemplate = () => {
  const { slug } = useParams();
  
  // Récupération des données de l'intervention
  const intervention = contentData.interventions.find(i => i.intervention_slug === slug);
  
  if (!intervention) {
    return <Navigate to="/villes" replace />;
  }

  const {
    titre,
    quartier,
    city_name,
    city_slug,
    zip_code,
    date_display,
    type_logement,
    surface,
    niveau_infestation,
    technique_utilisee,
    duree_intervention,
    resultat,
    temoignage,
    tags,
    seo_title,
    imageUrl,
    galleryUrls,
    // Champs enrichis (contenu long-form)
    contexte,
    diagnostic,
    deroulement_intervention,
    resultat_detail,
    conseils_post_traitement,
    faq_locale,
    prix_indicatif
  } = intervention;

  // Vérifie si l'intervention a du contenu enrichi
  const hasEnrichedContent = contexte || diagnostic || deroulement_intervention;

  // Vérifier si on a des images pour le slider Avant/Après
  const hasGallery = galleryUrls && galleryUrls.length >= 2;

  // Couleurs selon niveau d'infestation
  const infestationColors = {
    'Critique': { bg: 'bg-red-500', text: 'text-red-400', border: 'border-red-500/50' },
    'Élevé': { bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500/50' },
    'Modéré': { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-500/50' }
  };
  const infestationStyle = infestationColors[niveau_infestation] || infestationColors['Modéré'];

  // Autres interventions (pour suggestions)
  const otherInterventions = contentData.interventions.filter(
    i => i.intervention_slug !== slug
  ).slice(0, 2);

  return (
    <main className="bg-slate-900 min-h-screen">
      <SEO 
        title={`${titre} - Intervention Punaises ${city_name}`}
        description={`Intervention réussie : ${type_logement} à ${city_name}. ${resultat}. Traitement ${technique_utilisee}. Témoignage client inclus.`}
        canonical={`/intervention/${slug}`}
        cityName={city_name}
        review={{
          rating: temoignage.note,
          author: temoignage.auteur,
          text: temoignage.texte
        }}
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: `Interventions ${city_name}`, url: `/interventions-punaises/${city_slug}` },
          { name: titre }
        ]}
      />
      
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#E31E24]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-[#10B981]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to={`/interventions-punaises/${city_slug}`} className="hover:text-white transition-colors">
              Interventions {city_name}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#E31E24] truncate">{titre}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className={`inline-flex items-center gap-2 ${infestationStyle.bg} text-white text-sm font-bold px-4 py-2 rounded-full`}>
                  <AlertTriangle className="w-4 h-4" />
                  Infestation {niveau_infestation}
                </div>
                <div className="inline-flex items-center gap-2 bg-[#10B981] text-white text-sm font-bold px-4 py-2 rounded-full">
                  <CheckCircle className="w-4 h-4" />
                  Succès 100%
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                {titre}
              </h1>

              {/* Location & Date */}
              <div className="flex flex-wrap items-center gap-4 text-slate-300 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#E31E24]" />
                  <span>{quartier}, {city_name} ({zip_code})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#0066B3]" />
                  <span>{date_display}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg text-slate-400 mb-8">
                Intervention réussie sur un {type_logement.toLowerCase()} avec la technologie {technique_utilisee}. 
                Éradication totale confirmée, résultat garanti {contentData.site_config.guarantee_days} jours.
              </p>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`tel:${contentData.site_config.phone_raw}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E31E24] to-[#ff4444] text-white px-8 py-4 rounded-full font-bold pulse-glow hover:shadow-lg hover:shadow-[#E31E24]/30 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  {contentData.site_config.phone}
                </a>
              </div>
            </div>

            {/* Image / Slider Avant-Après */}
            <div>
              {hasGallery ? (
                <BeforeAfterSlider 
                  beforeImage={galleryUrls[0]}
                  afterImage={galleryUrls[1]}
                  beforeLabel="Avant"
                  afterLabel="Après"
                />
              ) : imageUrl ? (
                <DynamicImage 
                  src={imageUrl}
                  alt={`Intervention ${titre}`}
                  aspectRatio="video"
                  fallbackText={type_logement}
                />
              ) : (
                /* Image par défaut : technicien en intervention */
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white/10">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/w1kx6fee_hf_20260203_170221_042e9fc7-8488-4fb5-b2bb-a193cb847462.png"
                    alt={`Traitement thermique HugeTri400 - ${type_logement}`}
                    className="w-full h-64 md:h-80 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="bg-[#E31E24] text-white text-sm font-bold px-3 py-1 rounded-full">
                      {technique_utilisee}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="container mx-auto px-4 -mt-4 relative z-20">
        <TrustBar variant="dark" />
      </div>

      {/* Details Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Fiche Technique */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Thermometer className="w-6 h-6 text-[#E31E24]" />
                  Fiche Technique
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { label: 'Type de logement', value: type_logement, icon: Home },
                    { label: 'Surface traitée', value: surface, icon: Building },
                    { label: "Niveau d'infestation", value: niveau_infestation, icon: AlertTriangle },
                    { label: 'Technique utilisée', value: technique_utilisee, icon: Thermometer },
                    { label: 'Durée intervention', value: duree_intervention, icon: Clock },
                    { label: 'Quartier', value: quartier, icon: MapPin }
                  ].map((item, index) => (
                    <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <item.icon className="w-4 h-4 text-[#0066B3]" />
                        <span className="text-sm text-slate-400">{item.label}</span>
                      </div>
                      <span className="text-white font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Résultat */}
              <div className="bg-gradient-to-r from-[#10B981]/20 to-[#10B981]/5 border border-[#10B981]/30 rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-[#10B981]" />
                  Résultat
                </h2>
                <p className="text-lg text-slate-300">{resultat}</p>
                <div className="flex items-center gap-2 mt-4 text-[#10B981]">
                  <Shield className="w-5 h-5" />
                  <span className="font-semibold">Garantie {contentData.site_config.guarantee_days} jours incluse</span>
                </div>
              </div>

              {/* ============================================ */}
              {/* CONTENU ENRICHI - SEO / LLM FRIENDLY */}
              {/* ============================================ */}
              
              {/* Contexte de l'intervention */}
              {contexte && (
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <Building className="w-6 h-6 text-[#0066B3]" />
                    Contexte de l'intervention
                  </h2>
                  <p className="text-slate-300 leading-relaxed">{contexte}</p>
                </div>
              )}

              {/* Diagnostic */}
              {diagnostic && (
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-orange-400" />
                    Diagnostic sur place
                  </h2>
                  <p className="text-slate-300 leading-relaxed">{diagnostic}</p>
                </div>
              )}

              {/* Déroulement de l'intervention */}
              {deroulement_intervention && (
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <Thermometer className="w-6 h-6 text-[#E31E24]" />
                    Déroulement du traitement
                  </h2>
                  <p className="text-slate-300 leading-relaxed">{deroulement_intervention}</p>
                </div>
              )}

              {/* Résultat détaillé */}
              {resultat_detail && (
                <div className="bg-gradient-to-r from-[#10B981]/10 to-transparent border border-[#10B981]/20 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-[#10B981]" />
                    Suivi & Résultat final
                  </h2>
                  <p className="text-slate-300 leading-relaxed">{resultat_detail}</p>
                </div>
              )}

              {/* Conseils post-traitement */}
              {conseils_post_traitement && conseils_post_traitement.length > 0 && (
                <div className="bg-[#0066B3]/10 border border-[#0066B3]/30 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <Shield className="w-6 h-6 text-[#0066B3]" />
                    Conseils post-traitement
                  </h2>
                  <ul className="space-y-3">
                    {conseils_post_traitement.map((conseil, index) => (
                      <li key={index} className="flex items-start gap-3 text-slate-300">
                        <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                        <span>{conseil}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FAQ locale de l'intervention */}
              {faq_locale && faq_locale.length > 0 && (
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Star className="w-6 h-6 text-yellow-400" />
                    Questions fréquentes - {type_logement} à {city_name}
                  </h2>
                  <div className="space-y-4">
                    {faq_locale.map((faq, index) => (
                      <div key={index} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                        <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Prix indicatif */}
              {prix_indicatif && (
                <div className="bg-gradient-to-r from-[#E31E24]/20 to-[#E31E24]/5 border border-[#E31E24]/30 rounded-2xl p-6 md:p-8 text-center">
                  <div className="text-slate-400 mb-2">Prix de cette intervention</div>
                  <div className="text-4xl font-bold text-white mb-2">{prix_indicatif}</div>
                  <div className="text-sm text-slate-500">Incluant garantie {contentData.site_config.guarantee_days} jours</div>
                </div>
              )}

              {/* Témoignage */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <User className="w-6 h-6 text-[#E31E24]" />
                  Témoignage Client
                </h2>

                <blockquote className="relative">
                  <div className="absolute -top-2 -left-2 text-6xl text-[#E31E24]/20 font-serif">&ldquo;</div>
                  <p className="text-lg text-slate-300 italic pl-8 mb-6 leading-relaxed">
                    {temoignage.texte}
                  </p>
                  <footer className="flex items-center justify-between pl-8">
                    <div>
                      <cite className="text-white font-semibold not-italic">{temoignage.auteur}</cite>
                      <div className="text-sm text-slate-500">{city_name}</div>
                    </div>
                    <div className="flex">
                      {[...Array(temoignage.note)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </footer>
                </blockquote>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="bg-white/5 text-slate-300 px-4 py-2 rounded-full text-sm border border-white/10">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-gradient-to-br from-[#E31E24] to-[#B91C20] rounded-2xl p-6 text-white sticky top-24">
                <h3 className="text-xl font-bold mb-4">
                  Même situation chez vous ?
                </h3>
                <p className="text-white/90 text-sm mb-6">
                  Notre équipe intervient en moins de 2h à {city_name} avec la même technologie HugeTri400™.
                </p>

                <a 
                  href={`tel:${contentData.site_config.phone_raw}`}
                  className="flex items-center justify-center gap-3 bg-white text-[#E31E24] px-6 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors mb-4"
                >
                  <Phone className="w-6 h-6" />
                  {contentData.site_config.phone}
                </a>

                <Link to="/devis">
                  <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-[#E31E24]">
                    Demander un devis
                  </Button>
                </Link>

                {/* Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-3">
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <Shield className="w-4 h-4" />
                    Garantie {contentData.site_config.guarantee_days} jours
                  </div>
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <Award className="w-4 h-4" />
                    Certifié Certibiocide
                  </div>
                </div>
              </div>

              {/* Retour Page Ville */}
              <Link 
                to={`/interventions-punaises/${city_slug}`}
                className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-[#0066B3]/50 transition-all group"
              >
                <ArrowLeft className="w-5 h-5 text-[#0066B3] group-hover:-translate-x-1 transition-transform" />
                <div>
                  <span className="text-white font-medium">Retour Hub {city_name}</span>
                  <p className="text-sm text-slate-400">Voir toutes les interventions</p>
                </div>
              </Link>

              {/* Lien Hub National */}
              <a 
                href={contentData.site_config.hub_national_links.processus.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-[#E31E24]/50 transition-all group"
              >
                <Thermometer className="w-5 h-5 text-[#E31E24]" />
                <div>
                  <span className="text-white font-medium">{contentData.site_config.hub_national_links.processus.label}</span>
                  <p className="text-sm text-slate-400">Procédé Multi AIR-AIR°</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 ml-auto group-hover:translate-x-1 group-hover:text-[#E31E24] transition-all" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Autres Interventions */}
      {otherInterventions.length > 0 && (
        <section className="py-16 bg-slate-800/50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-white mb-8">
              Autres Interventions Récentes
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {otherInterventions.map((otherIntervention) => (
                <Link 
                  key={otherIntervention.intervention_slug}
                  to={`/intervention/${otherIntervention.intervention_slug}`}
                  className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#E31E24]/50 transition-all"
                >
                  {/* Image */}
                  <div className="h-40 bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden">
                    {otherIntervention.imageUrl ? (
                      <img 
                        src={otherIntervention.imageUrl}
                        alt={otherIntervention.titre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Building className="w-10 h-10 text-slate-500" />
                      </div>
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                    {/* Badge Ville */}
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {otherIntervention.city_name}
                      </span>
                    </div>
                    {/* Badge Succès */}
                    <div className="absolute top-3 right-3">
                      <span className="bg-[#10B981] text-white text-xs font-bold px-2 py-1 rounded-full">
                        100%
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#E31E24] transition-colors mb-1">
                      {otherIntervention.titre}
                    </h3>
                    <p className="text-sm text-slate-400 mb-2">
                      {otherIntervention.date_display}
                    </p>
                    <p className="text-sm text-slate-500">
                      {otherIntervention.type_logement}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default InterventionTemplate;
