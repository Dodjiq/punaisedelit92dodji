import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { 
  Phone, MapPin, Calendar, Clock, Shield, ChevronRight,
  ArrowRight, Home, Building, Briefcase, FileText, Star,
  Thermometer, Award, CheckCircle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import contentData from '../data/content_data.json';
import TrustBar from '../components/shared/TrustBar';

// ============================================
// TEMPLATE PILLAR - HUB LOCAL (Interventions & Infos)
// Design System 2026 High-Tech / Glassmorphism
// ============================================

const PillarTemplate = () => {
  const { slug } = useParams();
  
  // Récupération des données de la ville
  const cityData = contentData.cities.find(c => c.city_slug === slug);
  
  if (!cityData) {
    return <Navigate to="/villes" replace />;
  }

  const { city_name, zip_code, intervention_total } = cityData;

  // Filtrer les interventions et articles de cette ville
  const cityInterventions = contentData.interventions.filter(
    i => i.city_slug === slug
  );
  
  const cityArticles = contentData.articles_info.filter(
    a => a.city_slug === slug || a.city_slug === null
  );

  // Toutes les interventions (pour afficher l'activité globale)
  const allInterventions = contentData.interventions;

  return (
    <main className="bg-slate-900 min-h-screen">
      {/* Hero Section - Glassmorphism */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Gradient Animation */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E31E24]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#0066B3]/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/villes" className="hover:text-white transition-colors">Villes 92</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#E31E24]">{city_name}</span>
          </nav>

          <div className="max-w-4xl">
            {/* Badge Tech */}
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6">
              <Thermometer className="w-4 h-4 text-[#E31E24]" />
              <span className="text-sm text-white/80">Technologie HugeTri400™</span>
              <span className="text-xs text-[#10B981] font-bold">58°88</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Interventions & Guides
              <br />
              <span className="bg-gradient-to-r from-[#E31E24] to-[#ff6b6b] bg-clip-text text-transparent">
                {city_name}
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-2xl">
              Retrouvez toutes nos interventions et guides pratiques pour {city_name} ({zip_code}). 
              Preuves de notre expertise locale et ressources pour comprendre les punaises de lit.
            </p>

            {/* Stats Cards - Glassmorphism */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-white">{intervention_total}</div>
                <div className="text-sm text-slate-400">Interventions</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-[#10B981]">100%</div>
                <div className="text-sm text-slate-400">Réussite</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-[#E31E24]">{contentData.site_config.guarantee_days}j</div>
                <div className="text-sm text-slate-400">Garantie</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-3xl font-bold text-white">&lt;2h</div>
                <div className="text-sm text-slate-400">Intervention</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a 
                href={`tel:${contentData.site_config.phone_raw}`}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E31E24] to-[#ff4444] text-white px-8 py-4 rounded-full font-bold text-lg pulse-glow hover:shadow-lg hover:shadow-[#E31E24]/30 transition-all"
              >
                <Phone className="w-5 h-5" />
                {contentData.site_config.phone}
              </a>
              <Link 
                to={`/traitement-punaises-de-lit/${slug}`}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all"
              >
                Voir la page ville
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="container mx-auto px-4 -mt-6 relative z-20">
        <TrustBar variant="dark" />
      </div>

      {/* Section Interventions */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Nos Interventions
              </h2>
              <p className="text-slate-400">Preuves de notre expertise à {city_name} et alentours</p>
            </div>
            <a 
              href={contentData.site_config.hub_national_links.interventions.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 text-[#E31E24] hover:text-white transition-colors"
            >
              {contentData.site_config.hub_national_links.interventions.label}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Interventions Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {allInterventions.slice(0, 4).map((intervention) => (
              <Link 
                key={intervention.intervention_slug}
                to={`/intervention/${intervention.intervention_slug}`}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#E31E24]/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden">
                  {intervention.imageUrl ? (
                    <img 
                      src={intervention.imageUrl}
                      alt={intervention.titre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Building className="w-12 h-12 text-slate-500 mx-auto mb-2" />
                        <span className="text-sm text-slate-500">Photo intervention</span>
                      </div>
                    </div>
                  )}
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  {/* Badge Résultat */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#10B981] text-white text-xs font-bold px-3 py-1 rounded-full">
                      Succès 100%
                    </span>
                  </div>
                  {/* Badge Ville */}
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-black/50 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {intervention.city_name}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                    <Calendar className="w-4 h-4" />
                    {intervention.date_display}
                    <span className="mx-2">•</span>
                    <Clock className="w-4 h-4" />
                    {intervention.duree_intervention}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#E31E24] transition-colors">
                    {intervention.titre}
                  </h3>
                  
                  <p className="text-slate-400 text-sm mb-4">
                    {intervention.type_logement} • {intervention.quartier}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {intervention.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="bg-white/5 text-slate-300 text-xs px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Témoignage Preview */}
                  <div className="bg-white/5 rounded-xl p-4 border-l-2 border-[#E31E24]">
                    <p className="text-sm text-slate-300 italic line-clamp-2">
                      &ldquo;{intervention.temoignage.texte}&rdquo;
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex">
                        {[...Array(intervention.temoignage.note)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <span className="text-xs text-slate-500">— {intervention.temoignage.auteur}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Link to Hub National */}
          <div className="text-center md:hidden">
            <a 
              href={contentData.site_config.hub_national_links.interventions.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#E31E24] hover:text-white transition-colors"
            >
              {contentData.site_config.hub_national_links.interventions.label}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Section Articles Info */}
      <section className="py-16 md:py-20 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Guides & Informations
              </h2>
              <p className="text-slate-400">Ressources pour comprendre et agir contre les punaises de lit</p>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {cityArticles.map((article) => (
              <Link 
                key={article.article_slug}
                to={`/guide/${article.article_slug}`}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-[#0066B3]/50 transition-all duration-300"
              >
                {/* Category Badge */}
                <div className="inline-flex items-center gap-2 bg-[#0066B3]/20 text-[#0066B3] text-xs font-bold px-3 py-1 rounded-full mb-4">
                  <FileText className="w-3 h-3" />
                  {article.categorie_label}
                </div>

                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#0066B3] transition-colors line-clamp-2">
                  {article.titre_court}
                </h3>

                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {article.corps_texte.introduction}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.temps_lecture}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(article.date_publication).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#E31E24] to-[#ff4444] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-black rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
                <Shield className="w-5 h-5 text-white" />
                <span className="text-white font-medium">Garantie {contentData.site_config.guarantee_days} jours</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Besoin d&apos;une intervention à {city_name} ?
              </h2>
              <p className="text-white/90 mb-8 max-w-xl mx-auto">
                Notre équipe intervient en moins de 2h avec la technologie HugeTri400™. 
                Traitement 100% efficace, garanti {contentData.site_config.guarantee_days} jours.
              </p>

              <a 
                href={`tel:${contentData.site_config.phone_raw}`}
                className="inline-flex items-center gap-3 bg-white text-[#E31E24] px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-white/20 transition-all"
              >
                <Phone className="w-6 h-6" />
                {contentData.site_config.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PillarTemplate;
