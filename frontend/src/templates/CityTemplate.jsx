import React, { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { 
  Phone, MapPin, Users, Clock, CheckCircle, AlertTriangle,
  ArrowRight, Shield, ChevronRight, X, Check, Calendar, Star,
  FileText, Building, Briefcase, Euro, TrendingUp, HelpCircle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../components/ui/accordion';

// Import du fichier de données centralisé
import contentData from '../data/content_data.json';

// Import des données SEO locales enrichies
import { getCitySEOData, generateCitySchema } from '../data/city-seo-data';

// Import du formulaire de devis rapide
import QuickQuoteForm from '../components/forms/QuickQuoteForm';

// Import de la barre de réassurance
import TrustBar from '../components/shared/TrustBar';

// Import SEO
import SEO from '../components/shared/SEO';

// Import composants conversion
import CallbackForm from '../components/shared/CallbackForm';

// ============================================
// COMPOSANTS DU DESIGN SYSTEM (Verrouillés)
// ============================================

// Compteur Animé
const AnimatedCounter = ({ end, duration = 2000, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(end * easeOutQuart));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={ref} className="tabular-nums animate-fade-up">{prefix}{count.toLocaleString('fr-FR')}{suffix}</span>;
};

// Graphique de Saisonnalité
const SeasonalChart = ({ data, cityName }) => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
  const maxValue = Math.max(...data);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 animate-fade-up">
      <h4 className="font-bold text-lg text-gray-800 mb-2">Saisonnalité des infestations</h4>
      <p className="text-sm text-gray-500 mb-6">Indice de risque mensuel à {cityName}</p>
      
      <div className="flex items-end justify-between gap-1 h-40">
        {data.map((value, index) => {
          const height = (value / maxValue) * 100;
          const isHighRisk = value >= 80;
          const isMediumRisk = value >= 50 && value < 80;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2 stagger-children">
              <div className="w-full relative group">
                <div
                  className={`w-full rounded-t-md transition-all duration-300 hover:opacity-80 ${
                    isHighRisk ? 'bg-[#E31E24]' : isMediumRisk ? 'bg-orange-400' : 'bg-[#0066B3]'
                  }`}
                  style={{ height: `${height}%`, minHeight: '8px' }}
                />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">Risque: {value}%</div>
                </div>
              </div>
              <span className="text-xs text-gray-500 font-medium">{months[index]}</span>
            </div>
          );
        })}
      </div>
      
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#E31E24]" /><span className="text-xs text-gray-600">Risque élevé (≥80%)</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-orange-400" /><span className="text-xs text-gray-600">Risque modéré</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-[#0066B3]" /><span className="text-xs text-gray-600">Risque faible</span></div>
      </div>
    </div>
  );
};

// Tableau Comparatif (Verrouillé avec variable {{city_name}})
const ComparisonTable = ({ cityName }) => {
  const { comparison_table } = contentData;
  
  return (
    <div className="animate-fade-up">
      <h3 className="text-xl font-bold text-[#1A1A2E] mb-6">
        Traitement chimique vs thermique à {cityName}
      </h3>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Chimique */}
        <div className="bg-red-50/50 border-2 border-red-200 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">Déconseillé</span>
          </div>
          <h4 className="text-xl font-bold text-red-700 mb-6 flex items-center gap-2">
            <X className="w-6 h-6" />
            {comparison_table.chemical.title}
          </h4>
          <ul className="space-y-4">
            {comparison_table.chemical.points.map((point, index) => (
              <li key={index} className="flex items-start gap-3 stagger-children">
                <div className="w-5 h-5 rounded-full bg-red-200 flex items-center justify-center mt-0.5">
                  <X className="w-3 h-3 text-red-600" />
                </div>
                <div>
                  <span className="text-sm text-gray-500">{point.label}</span>
                  <div className="font-semibold text-gray-800">{point.value}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Thermique */}
        <div className="bg-[#10B981]/5 border-2 border-[#10B981] rounded-2xl p-6 relative overflow-hidden shadow-lg shadow-[#10B981]/10">
          <div className="absolute top-4 right-4">
            <span className="bg-[#10B981] text-white text-xs font-bold px-3 py-1 rounded-full">Recommandé</span>
          </div>
          <h4 className="text-xl font-bold text-[#10B981] mb-6 flex items-center gap-2">
            <Check className="w-6 h-6" />
            {comparison_table.thermal.title}
          </h4>
          <ul className="space-y-4">
            {comparison_table.thermal.points.map((point, index) => (
              <li key={index} className="flex items-start gap-3 stagger-children">
                <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-[#10B981]" />
                </div>
                <div>
                  <span className="text-sm text-gray-500">{point.label}</span>
                  <div className="font-semibold text-gray-800">{point.value}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// Badge Garantie 188 jours (Persistant)
const GuaranteeBadge = () => (
  <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-bold animate-fade-up">
    <Shield className="w-4 h-4" />
    Garantie {contentData.site_config.guarantee_days} jours
  </div>
);

// CTA Pulse Glow (Fixe)
const PulseGlowCTA = ({ className = '' }) => (
  <a 
    href={`tel:${contentData.site_config.phone_raw}`}
    className={`flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-full font-bold transition-all pulse-glow ${className}`}
  >
    <Phone className="w-5 h-5" />
    <span>{contentData.site_config.phone}</span>
  </a>
);

// ============================================
// TEMPLATE VILLE DYNAMIQUE
// ============================================

const CityTemplate = () => {
  const { slug } = useParams();
  
  // Récupération des données de la ville depuis content_data.json
  const cityData = contentData.cities.find(c => c.city_slug === slug);
  
  if (!cityData) {
    return <Navigate to="/villes" replace />;
  }

  // Variables injectables
  const {
    city_name,
    city_slug,
    zip_code,
    pop_count,
    pop_density,
    intervention_speed,
    intervention_total,
    infestation_index,
    risk_level,
    city_image,
    local_situation_text,
    district_tags,
    surveillance_zones,
    seasonal_data,
    faq_list
  } = cityData;

  // Couleurs selon niveau de risque
  const riskColors = {
    5: { bg: 'bg-red-500', light: 'bg-red-50', text: 'text-red-500' },
    4: { bg: 'bg-orange-500', light: 'bg-orange-50', text: 'text-orange-500' },
    3: { bg: 'bg-yellow-500', light: 'bg-yellow-50', text: 'text-yellow-500' },
    2: { bg: 'bg-green-500', light: 'bg-green-50', text: 'text-green-500' },
    1: { bg: 'bg-green-400', light: 'bg-green-50', text: 'text-green-400' }
  };
  const riskStyle = riskColors[risk_level] || riskColors[3];

  // FAQs pour Schema.org
  const cityFaqs = cityData.faq ? cityData.faq.map(f => ({ 
    question: f.question, 
    answer: f.answer 
  })) : [];

  // Données SEO enrichies locales
  const citySEOData = getCitySEOData(slug);
  const enrichedSchema = citySEOData ? generateCitySchema(cityData, citySEOData) : null;

  // Combiner les FAQ existantes avec les FAQ locales enrichies
  const allFaqs = [
    ...cityFaqs,
    ...(citySEOData?.local_faq || [])
  ];

  return (
    <main>
      <SEO 
        title={`Traitement Punaises de Lit ${city_name} (${zip_code}) - Intervention Rapide`}
        description={`Expert en élimination des punaises de lit à ${city_name}. Intervention en ${intervention_speed}, traitement thermique HugeTri400 garanti ${contentData.site_config.guarantee_days} jours. Devis gratuit.`}
        canonical={`/traitement-punaises-de-lit/${city_slug}`}
        faqs={cityFaqs}
        cityName={city_name}
        service={{
          name: `Traitement punaises de lit ${city_name}`,
          description: `Service professionnel d'élimination des punaises de lit à ${city_name} (${zip_code}). Traitement thermique HugeTri400, intervention en ${intervention_speed}.`
        }}
        breadcrumbs={[
          { name: "Accueil", url: "/" },
          { name: "Villes 92", url: "/villes" },
          { name: city_name }
        ]}
      />
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-3 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#0066B3]">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/villes" className="hover:text-[#0066B3]">Villes 92</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#0066B3] font-medium">{city_name}</span>
          </nav>
        </div>
      </div>

      {/* SECTION 1: Hero & Stats */}
      <section className={`relative py-12 md:py-16 ${riskStyle.light}`}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div>
              {/* Badge Risque */}
              <div className={`inline-flex items-center gap-2 ${riskStyle.bg} text-white px-4 py-2 rounded-full text-sm font-bold mb-4 animate-fade-up`}>
                <AlertTriangle className="w-4 h-4" />
                Risque d&apos;infestation {infestation_index.toLowerCase()}
              </div>
              
              {/* Badge Garantie */}
              <div className="mb-4">
                <GuaranteeBadge />
              </div>

              {/* H1 Dynamique */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A2E] mb-4 animate-fade-up">
                Traitement punaises de lit à <span className="text-[#0066B3]">{city_name}</span>
              </h1>

              <p className="text-lg text-gray-600 mb-6 animate-fade-up">
                Expert certifié en élimination de punaises de lit à {city_name} ({zip_code}). 
                Intervention rapide en {intervention_speed}, traitement thermique {contentData.site_config.technology} garanti {contentData.site_config.guarantee_days} jours.
              </p>

              {/* Stats Animées */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 stagger-children">
                  <Users className="w-4 h-4 text-[#0066B3] mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">
                    <AnimatedCounter end={pop_count} />
                  </div>
                  <div className="text-xs text-gray-500">habitants</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 stagger-children">
                  <MapPin className="w-4 h-4 text-[#E31E24] mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">
                    <AnimatedCounter end={pop_density} />
                  </div>
                  <div className="text-xs text-gray-500">hab/km²</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 stagger-children">
                  <Clock className="w-4 h-4 text-[#10B981] mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E] animate-fade-up">{intervention_speed}</div>
                  <div className="text-xs text-gray-500">intervention</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 stagger-children">
                  <CheckCircle className="w-4 h-4 text-orange-500 mb-1" />
                  <div className="text-lg font-bold text-[#1A1A2E]">
                    <AnimatedCounter end={intervention_total} />
                  </div>
                  <div className="text-xs text-gray-500">interventions</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <PulseGlowCTA />
                <Link to="/devis">
                  <Button variant="outline" className="h-12 px-5 border-2 border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                    Devis gratuit à {city_name}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Image Ville avec lazy loading */}
            <div className="relative animate-fade-up">
              <img 
                src={city_image} 
                alt={`${city_name} - Hauts-de-Seine ${zip_code}`}
                loading="lazy"
                decoding="async"
                className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-lg border border-white/10"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling?.classList.remove('hidden');
                }}
              />
              {/* Fallback placeholder si l'image ne charge pas */}
              <div className="hidden absolute inset-0 bg-gradient-to-br from-[#0066B3]/30 via-slate-200 to-[#E31E24]/20 rounded-2xl flex items-center justify-center">
                <span className="text-slate-500 font-medium">{city_name}</span>
              </div>
              {/* Info overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#1A1A2E]">{city_name}</div>
                    <div className="text-sm text-gray-500">Hauts-de-Seine ({zip_code})</div>
                  </div>
                  <div className={`${riskStyle.bg} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {infestation_index}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Barre de réassurance / Certifications */}
        <div className="container mx-auto px-4 -mt-2 pb-6">
          <TrustBar variant="light" />
        </div>
      </section>

      {/* SECTION 2: Contexte Local & SEO */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              {/* Description locale */}
              <div className="animate-fade-up">
                <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">
                  Punaises de lit à {city_name} : situation locale
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {local_situation_text}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Avec une densité de <strong>{pop_density.toLocaleString('fr-FR')} habitants par km²</strong>, 
                  {city_name} figure parmi les communes denses des Hauts-de-Seine. Cette concentration 
                  urbaine, combinée aux flux quotidiens de population, crée un environnement propice à la 
                  propagation des punaises de lit. Nos équipes connaissent parfaitement le terrain et 
                  interviennent en <strong>{intervention_speed}</strong> maximum.
                </p>
              </div>

              {/* Quartiers - district_tags */}
              <div className="animate-fade-up">
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">
                  Quartiers desservis à {city_name}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {district_tags.map((district, i) => (
                    <div key={i} className="flex items-center gap-2 bg-[#0066B3]/10 text-[#0066B3] px-3 py-2 rounded-lg stagger-children">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm font-medium">{district}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zones de surveillance */}
              <div className="animate-fade-up">
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">
                  Zones à surveiller à {city_name}
                </h3>
                <p className="text-gray-600 mb-4">
                  Les punaises de lit se propagent particulièrement dans les zones de forte fréquentation :
                </p>
                <div className="flex flex-wrap gap-2">
                  {surveillance_zones.map((zone, i) => (
                    <span key={i} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium stagger-children">
                      {zone}
                    </span>
                  ))}
                </div>
              </div>

              {/* SECTION 3: Data & Saisonnalité */}
              <SeasonalChart data={seasonal_data} cityName={city_name} />

              {/* Tableau Comparatif */}
              <ComparisonTable cityName={city_name} />

              {/* SECTION 4: FAQ Locale */}
              <div className="animate-fade-up">
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6">
                  Questions fréquentes - {city_name}
                </h3>
                <Accordion type="single" collapsible className="space-y-3">
                  {faq_list.map((item, i) => (
                    <AccordionItem 
                      key={i} 
                      value={`faq-${i}`}
                      className="bg-gray-50 border border-gray-100 rounded-xl px-5 stagger-children"
                    >
                      <AccordionTrigger className="text-left font-semibold text-[#1A1A2E] hover:no-underline py-4">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 pb-4">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-[#E31E24] rounded-2xl p-6 text-white sticky top-24 animate-fade-up">
                <h3 className="text-xl font-bold mb-4">Urgence à {city_name} ?</h3>
                <p className="text-white/90 text-sm mb-6">
                  Intervention en {intervention_speed}. Disponible 24h/7j.
                </p>
                <a 
                  href={`tel:${contentData.site_config.phone_raw}`}
                  className="flex items-center justify-center gap-2 bg-white text-[#E31E24] px-6 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors mb-4"
                >
                  <Phone className="w-5 h-5" />
                  {contentData.site_config.phone}
                </a>
                <Link to="/devis" className="block">
                  <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-[#E31E24]">
                    Devis gratuit
                  </Button>
                </Link>
                
                {/* Badge Garantie dans Sidebar */}
                <div className="mt-4 pt-4 border-t border-white/20 text-center">
                  <div className="inline-flex items-center gap-2 text-white/90 text-sm">
                    <Shield className="w-4 h-4" />
                    Garantie {contentData.site_config.guarantee_days} jours
                  </div>
                </div>
              </div>

              {/* Engagements */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 animate-fade-up">
                <h4 className="font-bold text-[#1A1A2E] mb-4">Nos engagements</h4>
                <ul className="space-y-3">
                  {[
                    `Intervention en ${intervention_speed}`,
                    'Diagnostic gratuit sur place',
                    'Devis immédiat détaillé',
                    `Traitement thermique ${contentData.site_config.technology}`,
                    `Garantie ${contentData.site_config.guarantee_days} jours`,
                    'Intervention discrète'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm stagger-children">
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Autres villes */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 animate-fade-up">
                <h4 className="font-bold text-[#1A1A2E] mb-4">Villes voisines</h4>
                <div className="space-y-2">
                  {contentData.cities.filter(c => c.city_slug !== slug).slice(0, 4).map(otherCity => (
                    <Link 
                      key={otherCity.city_slug}
                      to={`/traitement-punaises-de-lit/${otherCity.city_slug}`}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-700">{otherCity.city_name}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </Link>
                  ))}
                </div>
                <Link to="/villes" className="block mt-4 text-center text-sm text-[#0066B3] font-medium hover:underline">
                  Voir toutes les villes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION INTERVENTIONS & GUIDES */}
      <section className="py-16 md:py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Interventions & Guides à {city_name}
              </h2>
              <p className="text-slate-400">
                Nos dernières interventions et ressources pour {city_name}
              </p>
            </div>
            <Link 
              to={`/interventions-punaises/${slug}`}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-full font-medium hover:bg-white/20 transition-all"
            >
              Voir tout le hub {city_name}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Interventions récentes */}
            {contentData.interventions.slice(0, 2).map((intervention) => (
              <Link 
                key={intervention.intervention_slug}
                to={`/intervention/${intervention.intervention_slug}`}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#E31E24]/50 transition-all"
              >
                {/* Image de l'intervention */}
                <div className="h-40 bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden">
                  {intervention.imageUrl ? (
                    <img 
                      src={intervention.imageUrl}
                      alt={intervention.titre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Building className="w-10 h-10 text-slate-500" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="bg-[#10B981] text-white text-xs font-bold px-2 py-1 rounded-full">
                      100%
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {intervention.city_name}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                    <Calendar className="w-3 h-3" />
                    {intervention.date_display}
                  </div>
                  <h3 className="font-bold text-white group-hover:text-[#E31E24] transition-colors mb-2">
                    {intervention.titre}
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-2">
                    {intervention.type_logement}
                  </p>
                  <div className="flex items-center gap-1 mt-3">
                    {[...Array(intervention.temoignage.note)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </Link>
            ))}

            {/* Articles Guides */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white mb-4">Guides & Ressources</h3>
              {contentData.articles_info.slice(0, 4).map((article) => (
                <Link 
                  key={article.article_slug}
                  to={`/guide/${article.article_slug}`}
                  className="group block bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-[#0066B3]/50 transition-all"
                >
                  <div className="inline-flex items-center gap-2 bg-[#0066B3]/20 text-[#0066B3] text-xs font-bold px-2 py-1 rounded-full mb-3">
                    <FileText className="w-3 h-3" />
                    {article.categorie_label}
                  </div>
                  <h3 className="font-bold text-white group-hover:text-[#0066B3] transition-colors mb-2 line-clamp-2">
                    {article.titre_court}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {article.temps_lecture} min de lecture
                  </div>
                </Link>
              ))}
              
              {/* CTA vers tous les guides */}
              <Link 
                to="/faq"
                className="block text-center py-4 text-[#0066B3] font-medium hover:text-white transition-colors"
              >
                Voir la FAQ complète →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION FORMULAIRE DEVIS EXPRESS */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#0066B3]/5 via-white to-[#10B981]/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Texte d'accroche */}
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 bg-[#E31E24]/10 text-[#E31E24] px-4 py-2 rounded-full text-sm font-bold mb-4">
                <Clock className="w-4 h-4" />
                Devis en 60 secondes
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                Devis gratuit pour <span className="text-[#0066B3]">{city_name}</span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-6">
                Remplissez ce formulaire express et recevez un devis personnalisé en moins de 60 minutes. 
                Nos experts connaissent parfaitement {city_name} et ses quartiers.
              </p>
              
              <ul className="space-y-3 mb-6">
                {[
                  'Diagnostic gratuit sur place',
                  `Intervention en ${intervention_speed}`,
                  `Garantie ${contentData.site_config.guarantee_days} jours`,
                  'Traitement thermique sans produit chimique'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#10B981]" />
                    {item}
                  </li>
                ))}
              </ul>
              
              {/* Badges de confiance */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
                  <Shield className="w-4 h-4 text-[#10B981]" />
                  <span className="text-sm font-medium text-gray-700">Certifié Certibiocide</span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-[#0066B3]" />
                  <span className="text-sm font-medium text-gray-700">+{intervention_total} interventions</span>
                </div>
              </div>
            </div>
            
            {/* Formulaire */}
            <div className="animate-fade-up">
              <QuickQuoteForm cityName={city_name} />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION SEO ENRICHIE - TARIFS LOCAUX */}
      {/* ============================================ */}
      {citySEOData && (
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              {/* Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <Euro className="w-4 h-4" />
                  Tarifs transparents
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                  Prix traitement punaises à {city_name}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Tarifs indicatifs pour le traitement thermique à {city_name} ({zip_code}). 
                  Devis gratuit après diagnostic sur place.
                </p>
              </div>

              {/* Grille tarifaire locale */}
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 text-center hover:border-[#10B981] transition-colors">
                  <div className="text-sm text-gray-500 mb-2">Studio (1-15m²)</div>
                  <div className="text-3xl font-bold text-[#10B981] mb-2">{citySEOData.local_stats.avg_price_studio}</div>
                  <div className="text-xs text-gray-400">TTC - Garantie 188j incluse</div>
                </div>
                <div className="bg-[#0066B3]/5 rounded-2xl p-6 border-2 border-[#0066B3] text-center relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0066B3] text-white text-xs font-bold px-3 py-1 rounded-full">
                    Le plus demandé
                  </div>
                  <div className="text-sm text-gray-500 mb-2">T2 (16-35m²)</div>
                  <div className="text-3xl font-bold text-[#0066B3] mb-2">{citySEOData.local_stats.avg_price_t2}</div>
                  <div className="text-xs text-gray-400">TTC - Garantie 188j incluse</div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 text-center hover:border-[#E31E24] transition-colors">
                  <div className="text-sm text-gray-500 mb-2">T3+ (36m²+)</div>
                  <div className="text-3xl font-bold text-[#E31E24] mb-2">{citySEOData.local_stats.avg_price_t3}</div>
                  <div className="text-xs text-gray-400">TTC - Garantie 188j incluse</div>
                </div>
              </div>

              {/* Stats locales */}
              <div className="bg-[#1A1A2E] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6 text-center">
                  Nos chiffres à {city_name}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#E31E24] mb-1">
                      {citySEOData.local_stats.interventions_2024}
                    </div>
                    <div className="text-sm text-gray-400">Interventions en 2024</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#10B981] mb-1">
                      {citySEOData.local_stats.satisfaction_rate}
                    </div>
                    <div className="text-sm text-gray-400">Clients satisfaits</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#0066B3] mb-1">
                      {citySEOData.local_stats.response_time}
                    </div>
                    <div className="text-sm text-gray-400">Délai intervention</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-500 mb-1">
                      {citySEOData.local_stats.infestation_rate}
                    </div>
                    <div className="text-sm text-gray-400">Taux infestation</div>
                  </div>
                </div>
              </div>

              {/* Lien vers page tarifs */}
              <div className="text-center mt-8">
                <Link to="/tarifs">
                  <Button variant="outline" className="border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                    Voir tous nos tarifs détaillés
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================ */}
      {/* SECTION SEO ENRICHIE - QUARTIERS À RISQUE */}
      {/* ============================================ */}
      {citySEOData && citySEOData.high_risk_zones && (
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-[#E31E24]/10 text-[#E31E24] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <MapPin className="w-4 h-4" />
                  Zones surveillées
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                  Quartiers à risque à {city_name}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Certains quartiers de {city_name} présentent un risque d'infestation plus élevé. 
                  Notre équipe connaît parfaitement ces zones.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {citySEOData.high_risk_zones.map((zone, index) => {
                  const riskColors = {
                    'Critique': { bg: 'bg-red-500', light: 'bg-red-50', border: 'border-red-200' },
                    'Élevé': { bg: 'bg-orange-500', light: 'bg-orange-50', border: 'border-orange-200' },
                    'Modéré': { bg: 'bg-yellow-500', light: 'bg-yellow-50', border: 'border-yellow-200' },
                    'Faible': { bg: 'bg-green-500', light: 'bg-green-50', border: 'border-green-200' }
                  };
                  const style = riskColors[zone.risk] || riskColors['Modéré'];
                  
                  return (
                    <div key={index} className={`${style.light} rounded-xl p-6 border ${style.border}`}>
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-[#1A1A2E] text-lg">{zone.name}</h3>
                        <span className={`${style.bg} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                          {zone.risk}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{zone.reason}</p>
                    </div>
                  );
                })}
              </div>

              {/* Contexte local */}
              {citySEOData.local_context && (
                <div className="mt-10 bg-white rounded-2xl p-8 border border-gray-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#0066B3]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#0066B3]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1A1A2E] mb-2">Situation à {city_name}</h3>
                      <p className="text-gray-600">{citySEOData.local_context}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ============================================ */}
      {/* SECTION SEO ENRICHIE - FAQ LOCALE */}
      {/* ============================================ */}
      {citySEOData && citySEOData.local_faq && citySEOData.local_faq.length > 0 && (
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-[#0066B3]/10 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <HelpCircle className="w-4 h-4" />
                  Questions fréquentes
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
                  FAQ punaises de lit à {city_name}
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                {citySEOData.local_faq.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`local-faq-${index}`} 
                    className="bg-gray-50 rounded-xl border-none"
                  >
                    <AccordionTrigger className="px-6 py-4 hover:no-underline text-left font-semibold text-[#1A1A2E]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {/* Lien vers FAQ complète */}
              <div className="text-center mt-8">
                <Link to="/faq">
                  <Button variant="outline" className="border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                    Voir toutes les questions
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION CTA FINALE - RAPPEL */}
      <section className="py-12 md:py-16 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
            <div className="text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Besoin d'une intervention à {city_name} ?
              </h2>
              <p className="text-gray-400 mb-6">
                Nos techniciens certifiés interviennent en {citySEOData?.local_stats?.response_time || intervention_speed} à {city_name}. 
                Diagnostic gratuit, devis immédiat.
              </p>
              <a
                href={`tel:${contentData.site_config.phone_raw}`}
                className="inline-flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-xl font-bold transition-colors"
              >
                <Phone className="w-5 h-5" />
                {contentData.site_config.phone}
              </a>
            </div>
            <div>
              <CallbackForm variant="compact" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CityTemplate;
