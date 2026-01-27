import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Shield, Flame, Clock, Award, CheckCircle, 
  ArrowRight, MapPin, Star, Building, Users, Zap,
  Thermometer, Leaf, BadgeCheck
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
import TrustBar from '../../components/shared/TrustBar';

// Import données dynamiques
import contentData from '../../data/content_data.json';

// Mapping des icônes
const iconMap = {
  Clock: Clock,
  Flame: Flame,
  Shield: Shield,
  Building: Building,
  Zap: Zap
};

const HomePage = () => {
  // Extraire les données du JSON
  const { site_config, homepage, cities } = contentData;
  const { hero, stats, services, faq, testimonials } = homepage;

  return (
    <main className="overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 py-12 md:py-20">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#E31E24]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#0066B3]/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <BadgeCheck className="w-4 h-4" />
              {hero.badge}
            </div>

            {/* Main Title - Dynamique */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-6 leading-tight">
              {hero.title_line1} <span className="text-[#E31E24]">{hero.title_highlight}</span> {hero.title_line2} <span className="text-[#0066B3]">{hero.title_zone}</span>
            </h1>

            {/* Subtitle - Dynamique */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a 
                href={`tel:${site_config.phone_raw}`}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#E31E24] hover:bg-[#B91C20] text-white px-8 py-4 rounded-full font-bold text-lg transition-all pulse-glow shadow-lg shadow-[#E31E24]/30"
              >
                <Phone className="w-6 h-6" />
                <span>{hero.cta_primary} : {site_config.phone}</span>
              </a>
              <Link to="/devis">
                <Button 
                  variant="outline" 
                  className="w-full sm:w-auto h-14 px-8 text-lg font-semibold border-2 border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white rounded-full"
                >
                  {hero.cta_secondary}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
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
                  <div className="text-sm text-gray-500">{site_config.guarantee_days} jours</div>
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
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar variant="light" className="py-2" />

      {/* ===== STATS SECTION - Dynamique ===== */}
      <section className="py-12 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={stats.interventions} suffix="+" />
              </div>
              <div className="text-gray-400">{stats.interventions_label}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#10B981] mb-2">
                <AnimatedCounter end={stats.satisfaction} suffix="%" />
              </div>
              <div className="text-gray-400">{stats.satisfaction_label}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-2">
                <AnimatedCounter end={stats.guarantee} />
              </div>
              <div className="text-gray-400">{stats.guarantee_label}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0066B3] mb-2">
                <AnimatedCounter end={stats.response_time} prefix="<" suffix="h" />
              </div>
              <div className="text-gray-400">{stats.response_time_label}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION - Dynamique ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Nos services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Une solution pour chaque situation
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Du particulier au professionnel, nous adaptons notre intervention à vos besoins spécifiques.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon] || Zap;

              return (
                <div 
                  key={service.id}
                  className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#E31E24]/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#E31E24]/10 to-[#0066B3]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7 text-[#E31E24]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <Link to={service.link} className="inline-flex items-center text-[#0066B3] font-semibold text-sm hover:text-[#E31E24] transition-colors">
                    En savoir plus
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CITIES SECTION - Dynamique ===== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Zones d&apos;intervention</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Nous intervenons dans tout le 92
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {cities.length} villes couvertes avec intervention en moins de 2h. Cliquez sur votre ville pour plus d&apos;informations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cities.slice(0, 8).map((city) => (
              <Link 
                key={city.city_slug}
                to={`/traitement-punaises-de-lit/${city.city_slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#0066B3]/30"
              >
                <div className="relative h-32 overflow-hidden">
                  <img 
                    src={city.city_image} 
                    alt={city.city_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <div>
                      <h3 className="text-white font-bold">{city.city_name}</h3>
                      <span className="text-white/80 text-sm">{city.zip_code}</span>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      city.risk_level >= 5 ? 'bg-red-500 text-white' :
                      city.risk_level >= 4 ? 'bg-orange-500 text-white' :
                      'bg-yellow-500 text-black'
                    }`}>
                      {city.infestation_index}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{city.intervention_total} interventions</span>
                    <span className="text-[#0066B3] font-semibold">{city.intervention_speed}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/villes">
              <Button variant="outline" className="border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                Voir toutes les villes
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== COMPARISON TABLE ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#10B981] font-semibold text-sm uppercase tracking-wider">Comparatif</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Pourquoi choisir le traitement thermique ?
            </h2>
          </div>
          <ComparisonTable />
        </div>
      </section>

      {/* ===== TESTIMONIALS - Dynamique ===== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Témoignages</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Ce que disent nos clients
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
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
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ - Dynamique ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">FAQ</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                Questions fréquentes
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faq.map((item, index) => (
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
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[#1A1A2E] to-[#2D2D44]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Besoin d&apos;une intervention urgente ?
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Notre équipe est disponible 24h/7j pour intervenir rapidement dans tout le {hero.title_zone}.
          </p>
          <a 
            href={`tel:${site_config.phone_raw}`}
            className="inline-flex items-center gap-3 bg-[#E31E24] hover:bg-[#B91C20] text-white px-10 py-5 rounded-full font-bold text-xl transition-all pulse-glow shadow-lg shadow-[#E31E24]/30"
          >
            <Phone className="w-7 h-7" />
            {site_config.phone}
          </a>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
