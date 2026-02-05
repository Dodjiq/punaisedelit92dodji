import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Shield, Flame, Clock, Award, CheckCircle, 
  ArrowRight, MapPin, Star, Building, Users, Zap,
  Thermometer, Leaf, BadgeCheck, ChevronDown
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../../components/ui/accordion';
import AnimatedCounter from '../../components/shared/AnimatedCounter';
import ComparisonTable from '../../components/shared/ComparisonTable';
import StarRating from '../../components/shared/StarRating';
import CityCard from '../../components/shared/CityCard';
import SEO from '../../components/shared/SEO';
import VideoTestimonial from '../../components/shared/VideoTestimonial';
import AvailabilityBadge from '../../components/shared/AvailabilityBadge';
import CallbackForm from '../../components/shared/CallbackForm';
import LastIntervention from '../../components/shared/LastIntervention';
import { GoogleReviewsSection, GoogleReviewsBadge } from '../../components/shared/GoogleReviews';
import { AnimateOnScroll, AnimatedNumber } from '../../hooks/useAnimations';
import { CONTACT, BRAND, STATS, CITIES, SERVICES, FAQ, TESTIMONIALS } from '../../data/mock';

const HomePage = () => {
  // FAQs pour Schema.org
  const homeFaqs = FAQ.map(f => ({ question: f.question, answer: f.answer }));
  
  return (
    <main className="overflow-hidden">
      <SEO 
        title="Traitement Punaises de Lit Hauts-de-Seine (92) - Intervention 2h"
        description="Expert en élimination des punaises de lit dans le 92. Traitement thermique HugeTri400 garanti 188 jours. Intervention en moins de 2h. Devis gratuit."
        canonical="/"
        faqs={homeFaqs}
        service={{
          name: "Traitement thermique punaises de lit",
          description: "Élimination 100% des punaises de lit par traitement thermique professionnel HugeTri400. Sans produits chimiques, garanti 188 jours."
        }}
        breadcrumbs={[
          { name: "Accueil" }
        ]}
      />
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 py-12 md:py-20">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#E31E24]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#0066B3]/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <BadgeCheck className="w-4 h-4" />
              Réseau {BRAND.network} - Expert certifié
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-6 leading-tight">
              Élimination <span className="text-[#E31E24]">100% garantie</span> des punaises de lit dans le <span className="text-[#0066B3]">92</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Traitement thermique professionnel <strong>HugeTri400</strong> - Sans produits chimiques, 
              en <strong>1 seul passage</strong>. Intervention en moins de 2h dans tout les Hauts-de-Seine.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-6">
              <a 
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-center justify-center gap-3 bg-[#E31E24] hover:bg-[#B91C20] text-white px-8 py-4 rounded-full font-bold text-lg transition-all pulse-glow shadow-lg shadow-[#E31E24]/30 whitespace-nowrap btn-hover-lift"
              >
                <Phone className="w-6 h-6 flex-shrink-0" />
                <span>Appeler : {CONTACT.phone}</span>
              </a>
              <Link to="/devis">
                <Button 
                  variant="outline" 
                  className="w-full sm:w-auto h-14 px-8 text-lg font-semibold border-2 border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white rounded-full"
                >
                  Devis gratuit en ligne
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Availability Badge */}
            <div className="mb-8">
              <AvailabilityBadge variant="inline" />
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#E31E24]/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#E31E24]" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Intervention</div>
                  <div className="text-sm text-gray-500">En moins de 2h</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#10B981]/10 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#10B981]" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Garantie</div>
                  <div className="text-sm text-gray-500">188 jours</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#0066B3]/10 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-[#0066B3]" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">100% Écologique</div>
                  <div className="text-sm text-gray-500">Sans chimie</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image - Expert Portrait */}
          <div className="relative hidden lg:block">
            {/* Background decorative shape */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#E31E24]/10 via-transparent to-[#0066B3]/10 rounded-3xl transform rotate-3"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/c39taedb_I_want_you_202602031112.jpeg"
                alt="Expert Le Congélo Thermique - Traitement punaises de lit"
                className="w-full h-[500px] object-cover object-top rounded-2xl"
                loading="eager"
              />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/60 via-transparent to-transparent rounded-2xl"></div>
              
              {/* Overlay badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#E31E24]/10 rounded-full flex items-center justify-center">
                    <BadgeCheck className="w-6 h-6 text-[#E31E24]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1A1A2E]">Expert Certifié</div>
                    <div className="text-sm text-gray-500">Réseau Le Congélo Thermique</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating stat badge */}
            <div className="absolute -right-4 top-10 bg-[#10B981] text-white px-4 py-2 rounded-full shadow-lg font-bold text-sm float">
              +{STATS.interventions} interventions
            </div>
          </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
          <div className="scroll-indicator text-gray-400">
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-12 bg-[#1A1A2E] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#E31E24] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#0066B3] rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          {/* Last Intervention Banner */}
          <div className="mb-8">
            <LastIntervention variant="compact" className="justify-center text-white" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimateOnScroll animation="slide-up" delay={1}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter end={STATS.interventions} suffix="+" />
                </div>
                <div className="text-gray-400">Interventions réalisées</div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="slide-up" delay={2}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#10B981] mb-2">
                  <AnimatedCounter end={STATS.satisfaction} suffix="%" />
                </div>
                <div className="text-gray-400">Clients satisfaits</div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="slide-up" delay={3}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-2">
                  <AnimatedCounter end={STATS.guarantee} />
                </div>
                <div className="text-gray-400">Jours de garantie</div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="slide-up" delay={4}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#0066B3] mb-2">
                  <AnimatedCounter end={STATS.responseTime} prefix="<" suffix="h" />
                </div>
                <div className="text-gray-400">Temps d&apos;intervention</div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ===== TEAM & VEHICLE SECTION ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <AnimateOnScroll animation="slide-in-left">
              <div className="relative img-hover-zoom">
                <img 
                  src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/5yftz1cn_Remove_the_street_202601262135.jpeg"
                  alt="Équipe Le Congélo Thermique avec véhicule d'intervention"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                  loading="lazy"
                />
                {/* Badge overlay */}
                <div className="absolute -bottom-4 -right-4 bg-[#E31E24] text-white px-6 py-3 rounded-xl shadow-lg">
                  <div className="font-bold">Équipe certifiée</div>
                  <div className="text-sm text-white/80">Réseau Le Congélo Thermique</div>
                </div>
              </div>
            </AnimateOnScroll>
            
            {/* Content */}
            <AnimateOnScroll animation="slide-in-right">
              <div>
                <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Notre équipe</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                  Des experts à votre service dans tout le 92
                </h2>
                <p className="text-gray-600 mb-6">
                  Notre équipe de techniciens certifiés intervient rapidement et en toute discrétion. 
                  Équipés de la technologie HugeTri400, nous garantissons l'élimination totale des punaises de lit.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Équipe formée et certifiée',
                    'Techniciens expérimentés et équipés',
                    'Intervention en moins de 2h',
                    'Suivi personnalisé post-intervention'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/devis">
                  <Button className="bg-[#E31E24] hover:bg-[#B91C20] text-white h-12 px-6 btn-hover-lift">
                    Demander une intervention
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Nos services</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                Une solution pour chaque situation
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Du particulier au professionnel, nous adaptons notre intervention à vos besoins spécifiques.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => {
              const IconComponent = {
                AlertCircle: Clock,
                Flame: Flame,
                Shield: Shield,
                Building: Building
              }[service.icon] || Zap;

              return (
                <AnimateOnScroll key={service.id} animation="scale-up" delay={index + 1}>
                  <div 
                    className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#E31E24]/30 hover:shadow-xl transition-all duration-300 card-hover h-full"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-[#E31E24]/10 to-[#0066B3]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform icon-hover-rotate">
                      <IconComponent className="w-7 h-7 text-[#E31E24]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <Link to={service.link} className="inline-flex items-center text-[#0066B3] font-semibold text-sm hover:text-[#E31E24] transition-colors link-underline">
                      En savoir plus
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CITIES SECTION ===== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Zones d&apos;intervention</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                Nous intervenons dans tout le 92
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {CITIES.length} villes couvertes avec intervention en moins de 2h. Cliquez sur votre ville pour plus d&apos;informations.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CITIES.slice(0, 8).map((city, index) => (
              <AnimateOnScroll key={city.id} animation="slide-up" delay={(index % 4) + 1}>
                <CityCard city={city} />
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll animation="fade-in">
            <div className="text-center mt-8">
              <Link to="/villes">
                <Button variant="outline" className="border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white btn-hover-lift">
                  Voir toutes les villes
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ===== COMPARISON TABLE ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <span className="text-[#10B981] font-semibold text-sm uppercase tracking-wider">Comparatif</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                Pourquoi choisir le traitement thermique ?
              </h2>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slide-up">
            <ComparisonTable />
          </AnimateOnScroll>
        </div>
      </section>

      {/* ===== TRUST SECTION WITH TEAM ===== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Content */}
            <AnimateOnScroll animation="slide-in-left">
              <div>
                <span className="text-[#10B981] font-semibold text-sm uppercase tracking-wider">Nos valeurs</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                  La confiance au cœur de notre métier
                </h2>
                <p className="text-gray-600 mb-6">
                  Chez Le Congélo Thermique, nous traitons chaque intervention avec le plus grand professionnalisme. 
                  Notre objectif : vous débarrasser des punaises de lit rapidement et définitivement.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: '100%', label: 'Satisfaction client' },
                    { value: '188j', label: 'De garantie' },
                    { value: '<2h', label: 'Temps intervention' },
                    { value: '1', label: 'Seul passage' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 card-hover">
                      <div className="text-2xl font-bold text-[#E31E24]">{stat.value}</div>
                      <div className="text-sm text-gray-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
            
            {/* Image */}
            <AnimateOnScroll animation="slide-in-right">
              <div className="relative img-hover-zoom">
                <img 
                  src="https://customer-assets.emergentagent.com/job_bugbuster-dark/artifacts/7lqr83o8_These_three_people_202602031128.jpeg"
                  alt="Équipe Le Congélo Thermique avec clients satisfaits"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                  loading="lazy"
                />
                {/* Trust badge */}
                <div className="absolute -bottom-4 -left-4 bg-white px-5 py-3 rounded-xl shadow-lg border border-gray-100 float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#10B981]/10 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-[#10B981]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#1A1A2E]">+{STATS.interventions}</div>
                      <div className="text-xs text-gray-500">Clients satisfaits</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Témoignages</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                Ce que disent nos clients
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, index) => (
              <AnimateOnScroll key={testimonial.id} animation="slide-up" delay={index + 1}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover h-full">
                  <div className="flex items-center gap-1 mb-4">
                    <StarRating rating={testimonial.rating} />
                  </div>
                  <p className="text-gray-600 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.city}</div>
                    </div>
                    <span className="text-xs text-gray-400">{testimonial.date}</span>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VIDEO TESTIMONIAL ===== */}
      <VideoTestimonial />

      {/* ===== AVIS GOOGLE ===== */}
      <GoogleReviewsSection variant="light" maxReviews={4} />

      {/* ===== CALLBACK CTA SECTION ===== */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
            {/* Left - Content */}
            <AnimateOnScroll animation="slide-in-left">
              <div>
                <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Besoin d&apos;aide ?</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                  On vous rappelle en 5 minutes
                </h2>
                <p className="text-gray-600 mb-6">
                  Vous avez des doutes sur la présence de punaises ? Un de nos experts vous contacte 
                  immédiatement pour évaluer votre situation et vous conseiller gratuitement.
                </p>
                
                {/* Benefits */}
                <div className="space-y-3 mb-6">
                  {[
                    'Diagnostic téléphonique gratuit',
                    'Conseils personnalisés sans engagement',
                    'Disponible 24h/24, 7j/7'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Availability */}
                <AvailabilityBadge variant="default" />
              </div>
            </AnimateOnScroll>

            {/* Right - Form */}
            <AnimateOnScroll animation="slide-in-right">
              <CallbackForm variant="default" />
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <AnimateOnScroll animation="fade-in">
              <div className="text-center mb-12">
                <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">FAQ</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                  Questions fréquentes
                </h2>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up">
              <Accordion type="single" collapsible className="space-y-4">
                {FAQ.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-gray-50 rounded-xl border-none">
                    <AccordionTrigger className="px-6 py-4 hover:no-underline text-left font-semibold text-[#1A1A2E]">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-gray-600">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
