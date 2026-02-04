import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { 
  Phone, Calendar, Clock, Shield, ChevronRight,
  ArrowLeft, ArrowRight, FileText, User, ExternalLink,
  BookOpen, Tag, Thermometer, Euro, HelpCircle, CheckCircle,
  ChevronDown
} from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import contentData from '../data/content_data.json';
import TrustBar from '../components/shared/TrustBar';
import SEO from '../components/shared/SEO';

// ============================================
// TEMPLATE ARTICLE INFO - LONGUE TRAÎNE SEO
// Design System 2026 High-Tech / Glassmorphism
// ============================================

const ArticleTemplate = () => {
  const { slug } = useParams();
  
  // Récupération des données de l'article
  const article = contentData.articles_info.find(a => a.article_slug === slug);
  
  if (!article) {
    return <Navigate to="/villes" replace />;
  }

  const {
    titre_seo,
    titre_court,
    categorie,
    categorie_label,
    temps_lecture,
    date_publication,
    date_mise_a_jour,
    auteur,
    corps_texte,
    lien_hub_national,
    ancre_lien_hub,
    tags,
    city_slug,
    // Champs enrichis
    grille_tarifaire,
    faq_article
  } = article;

  // Catégorie colors
  const categoryColors = {
    'tarifs': { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
    'reglementation': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
    'technique': { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' }
  };
  const categoryStyle = categoryColors[categorie] || categoryColors['technique'];

  // Autres articles
  const otherArticles = contentData.articles_info.filter(
    a => a.article_slug !== slug
  ).slice(0, 3);

  // Ville associée (si applicable)
  const cityData = city_slug ? contentData.cities.find(c => c.city_slug === city_slug) : null;

  // FAQ pour Schema.org
  const articleFaqs = faq_article ? faq_article.map(f => ({
    question: f.question,
    answer: f.answer
  })) : [];

  return (
    <main className="bg-slate-900 min-h-screen">
      <SEO 
        title={titre_seo}
        description={article.seo_description || corps_texte.introduction.substring(0, 160)}
        canonical={`/guide/${slug}`}
        faqs={articleFaqs}
        cityName={cityData?.city_name}
        article={{
          headline: titre_seo,
          author: auteur,
          datePublished: date_publication,
          dateModified: date_mise_a_jour
        }}
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "Guides", url: "/villes" },
          { name: titre_court }
        ]}
      />
      
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#0066B3]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#10B981]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/villes" className="hover:text-white transition-colors">Guides</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#0066B3] truncate">{titre_court}</span>
          </nav>

          <div className="max-w-4xl">
            {/* Category Badge */}
            <div className={`inline-flex items-center gap-2 ${categoryStyle.bg} ${categoryStyle.text} text-sm font-bold px-4 py-2 rounded-full mb-6 border ${categoryStyle.border}`}>
              <BookOpen className="w-4 h-4" />
              {categorie_label}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {titre_seo}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-slate-400 mb-8">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#0066B3]" />
                <span>{auteur}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#E31E24]" />
                <span>
                  {new Date(date_publication).toLocaleDateString('fr-FR', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#10B981]" />
                <span>{temps_lecture} de lecture</span>
              </div>
            </div>

            {/* Intro */}
            <p className="text-xl text-slate-300 leading-relaxed">
              {corps_texte.introduction}
            </p>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="container mx-auto px-4 -mt-4 relative z-20">
        <TrustBar variant="dark" />
      </div>

      {/* Article Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article className="prose prose-invert prose-lg max-w-none">
                {corps_texte.sections.map((section, index) => (
                  <div key={index} className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                      <span className="w-8 h-8 bg-gradient-to-r from-[#E31E24] to-[#ff6b6b] rounded-lg flex items-center justify-center text-sm">
                        {index + 1}
                      </span>
                      {section.titre}
                    </h2>
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                      <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                        {section.contenu}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Conclusion */}
                <div className="bg-gradient-to-r from-[#0066B3]/20 to-[#0066B3]/5 border border-[#0066B3]/30 rounded-2xl p-6 md:p-8 mt-12">
                  <h2 className="text-2xl font-bold text-white mb-4">
                    En Résumé
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    {corps_texte.conclusion}
                  </p>
                </div>

                {/* ============================================ */}
                {/* GRILLE TARIFAIRE ENRICHIE */}
                {/* ============================================ */}
                {grille_tarifaire && grille_tarifaire.length > 0 && (
                  <div className="mt-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-[#10B981]/20 rounded-xl flex items-center justify-center">
                        <Euro className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">
                        Grille tarifaire {cityData ? cityData.city_name : '2026'}
                      </h2>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {grille_tarifaire.map((tarif, index) => (
                        <div 
                          key={index}
                          className={`rounded-xl p-5 text-center transition-all hover:scale-105 ${
                            index === 1 
                              ? 'bg-[#0066B3]/20 border-2 border-[#0066B3] relative' 
                              : 'bg-white/5 border border-white/10'
                          }`}
                        >
                          {index === 1 && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0066B3] text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                              Le + demandé
                            </div>
                          )}
                          <div className="text-sm text-slate-400 mb-1">{tarif.type}</div>
                          <div className="text-xs text-slate-500 mb-3">{tarif.surface}</div>
                          <div className={`text-2xl font-bold ${index === 1 ? 'text-[#0066B3]' : 'text-[#10B981]'}`}>
                            {tarif.prix_min}€ - {tarif.prix_max}€
                          </div>
                          <div className="text-xs text-slate-500 mt-2">TTC • Garantie 188j</div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-slate-400 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                      Déplacement, diagnostic et certificat inclus
                    </div>
                  </div>
                )}

                {/* ============================================ */}
                {/* FAQ ARTICLE ENRICHIE */}
                {/* ============================================ */}
                {faq_article && faq_article.length > 0 && (
                  <div className="mt-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-[#E31E24]/20 rounded-xl flex items-center justify-center">
                        <HelpCircle className="w-5 h-5 text-[#E31E24]" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">
                        Questions fréquentes
                      </h2>
                    </div>
                    
                    <Accordion type="single" collapsible className="space-y-3">
                      {faq_article.map((faq, index) => (
                        <AccordionItem 
                          key={index} 
                          value={`faq-${index}`}
                          className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
                        >
                          <AccordionTrigger className="px-5 py-4 text-left font-semibold text-white hover:no-underline hover:bg-white/5">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="px-5 pb-4 text-slate-300">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}

                {/* Hub National Link - Important for SEO */}
                <div className="mt-12 bg-gradient-to-r from-[#E31E24]/10 to-[#E31E24]/5 border border-[#E31E24]/30 rounded-2xl p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#E31E24]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Thermometer className="w-6 h-6 text-[#E31E24]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">
                        Pour aller plus loin
                      </h3>
                      <p className="text-slate-400 mb-4">
                        Découvrez le procédé thermique Multi AIR-AIR° développé par Le Congélo Thermique, 
                        notre réseau national d&apos;experts certifiés.
                      </p>
                      <a 
                        href={lien_hub_national}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-full font-bold transition-colors"
                      >
                        {ancre_lien_hub}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-12 flex flex-wrap gap-2">
                  {tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1 bg-white/5 text-slate-300 px-4 py-2 rounded-full text-sm border border-white/10">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Date mise à jour */}
                <div className="mt-8 text-sm text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Dernière mise à jour : {new Date(date_mise_a_jour).toLocaleDateString('fr-FR', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-gradient-to-br from-[#E31E24] to-[#B91C20] rounded-2xl p-6 text-white sticky top-24">
                <h3 className="text-xl font-bold mb-4">
                  Besoin d&apos;un expert ?
                </h3>
                <p className="text-white/90 text-sm mb-6">
                  Notre équipe intervient en moins de 2h dans tout le 92. Diagnostic gratuit et devis immédiat.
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

                <div className="mt-6 pt-6 border-t border-white/20 flex items-center gap-2 text-white/80 text-sm">
                  <Shield className="w-4 h-4" />
                  Garantie {contentData.site_config.guarantee_days} jours
                </div>
              </div>

              {/* Retour Page Ville (si applicable) */}
              {cityData && (
                <Link 
                  to={`/traitement-punaises-de-lit/${city_slug}`}
                  className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-[#0066B3]/50 transition-all group"
                >
                  <ArrowLeft className="w-5 h-5 text-[#0066B3] group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <span className="text-white font-medium">Page {cityData.city_name}</span>
                    <p className="text-sm text-slate-400">Voir nos services locaux</p>
                  </div>
                </Link>
              )}

              {/* Autres Articles */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#0066B3]" />
                  Autres Guides
                </h4>
                <div className="space-y-4">
                  {otherArticles.map((otherArticle) => (
                    <Link 
                      key={otherArticle.article_slug}
                      to={`/guide/${otherArticle.article_slug}`}
                      className="block group"
                    >
                      <div className={`text-xs font-bold ${categoryColors[otherArticle.categorie]?.text || 'text-slate-400'} mb-1`}>
                        {otherArticle.categorie_label}
                      </div>
                      <h5 className="text-sm text-white group-hover:text-[#0066B3] transition-colors line-clamp-2">
                        {otherArticle.titre_court}
                      </h5>
                      <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {otherArticle.temps_lecture}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Hub National Link */}
              <a 
                href={contentData.site_config.hub_national_links.processus.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-[#E31E24]/50 transition-all group"
              >
                <Thermometer className="w-5 h-5 text-[#E31E24]" />
                <div>
                  <span className="text-white font-medium text-sm">Hub National</span>
                  <p className="text-xs text-slate-400">Le Congélo Thermique</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 ml-auto group-hover:translate-x-1 group-hover:text-[#E31E24] transition-all" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ArticleTemplate;
