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
import { CONTACT, BRAND, STATS, CITIES, SERVICES, FAQ, TESTIMONIALS } from '../../data/mock';

const HomePage = () => {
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a 
                href={`tel:${CONTACT.phoneRaw}`}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#E31E24] hover:bg-[#B91C20] text-white px-8 py-4 rounded-full font-bold text-lg transition-all pulse-glow shadow-lg shadow-[#E31E24]/30"
              >
                <Phone className="w-6 h-6" />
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
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-12 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={STATS.interventions} suffix="+" />
              </div>
              <div className="text-gray-400">Interventions réalisées</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#10B981] mb-2">
                <AnimatedCounter end={STATS.satisfaction} suffix="%" />
              </div>
              <div className="text-gray-400">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-2">
                <AnimatedCounter end={STATS.guarantee} />
              </div>
              <div className="text-gray-400">Jours de garantie</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0066B3] mb-2">
                <AnimatedCounter end={STATS.responseTime} prefix="<" suffix="h" />
              </div>
              <div className="text-gray-400">Temps d'intervention</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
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
            {SERVICES.map((service, index) => {
              const IconComponent = {
                AlertCircle: Clock,
                Flame: Flame,
                Shield: Shield,
                Building: Building
              }[service.icon] || Zap;

              return (
                <div 
                  key={service.id}
                  className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
                    index === 0 ? 'bg-[#E31E24]/10' :
                    index === 1 ? 'bg-orange-100' :
                    index === 2 ? 'bg-[#10B981]/10' :
                    'bg-[#0066B3]/10'
                  }`}>
                    <IconComponent className={`w-7 h-7 ${
                      index === 0 ? 'text-[#E31E24]' :
                      index === 1 ? 'text-orange-500' :
                      index === 2 ? 'text-[#10B981]' :
                      'text-[#0066B3]'
                    }`} />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-2 group-hover:text-[#0066B3] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-[#10B981]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== TECHNOLOGY SECTION ===== */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#E31E24] font-semibold text-sm uppercase tracking-wider">Technologie exclusive</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-6">
                HugeTri400 : Le traitement thermique de référence
              </h2>
              <p className="text-gray-600 mb-6">
                Notre technologie brevetée chauffe l'ensemble de votre logement entre <strong>58°C et 88°C</strong>, 
                éliminant 100% des punaises de lit, larves et œufs en un seul passage.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  { icon: Thermometer, title: 'Chaleur létale', desc: '58°C-88°C : température mortelle pour tous les stades de vie' },
                  { icon: Leaf, title: 'Zéro chimie', desc: 'Aucun produit toxique, 100% sûr pour votre famille' },
                  { icon: Zap, title: '1 seul passage', desc: 'Résultat définitif en une journée, vs 3-5 passages chimiques' },
                  { icon: Shield, title: 'Process Multi AIR-AIR°', desc: 'Circulation d\'air optimisée pour une couverture totale' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100">
                    <div className="w-10 h-10 bg-[#E31E24]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#E31E24]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1A1A2E]">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/technologie">
                <Button className="bg-[#E31E24] hover:bg-[#B91C20] text-white">
                  Découvrir notre technologie
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Comparison Table */}
            <div>
              <ComparisonTable />
            </div>
          </div>
        </div>
      </section>

      {/* ===== CITIES HUB SECTION ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">Zone d'intervention</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Nous intervenons dans tout le 92
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Couverture complète des Hauts-de-Seine. Sélectionnez votre ville pour des informations locales détaillées.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {CITIES.slice(0, 8).map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/villes">
              <Button variant="outline" className="border-2 border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                <MapPin className="w-4 h-4 mr-2" />
                Voir toutes les villes du 92
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TEAM SECTION ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src={BRAND.images.teamPortrait} 
                  alt="Équipe Expert Punaise 92 - Techniciens certifiés"
                  className="rounded-2xl w-full h-64 object-cover shadow-lg"
                />
                <img 
                  src={BRAND.images.teamAction} 
                  alt="Traitement thermique HugeTri400 en action"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg"
                />
              </div>
              <div className="pt-8">
                <img 
                  src={BRAND.images.teamVehicle} 
                  alt="Véhicule Le Congélo Thermique - Intervention discrète"
                  className="rounded-2xl w-full h-80 object-cover shadow-lg"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="text-[#10B981] font-semibold text-sm uppercase tracking-wider">Notre équipe</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-6">
                Des experts certifiés à votre service
              </h2>
              <p className="text-gray-600 mb-6">
                Notre équipe de techniciens est formée aux dernières techniques de traitement thermique. 
                Équipés du matériel <strong>HugeTri400</strong>, ils interviennent avec professionnalisme 
                et discrétion dans tout le département des Hauts-de-Seine.
              </p>
              
              <div className="space-y-4">
                {[
                  { title: 'Formation certifiée', desc: '120h de formation initiale + recyclages annuels' },
                  { title: 'Véhicules banalisés', desc: 'Discrétion totale pour préserver votre image' },
                  { title: 'Matériel professionnel', desc: 'Technologie HugeTri400 dernière génération' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#10B981]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-[#10B981]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1A1A2E]">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/certifications">
                  <Button className="bg-[#0066B3] hover:bg-[#004A82] text-white">
                    Voir nos certifications
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#10B981] font-semibold text-sm uppercase tracking-wider">Témoignages</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
              Ce que nos clients disent
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <StarRating rating={testimonial.rating} />
                <p className="text-gray-700 my-4 text-sm leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-[#0066B3] rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section id="faq" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-[#0066B3] font-semibold text-sm uppercase tracking-wider">FAQ</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mt-2 mb-4">
                Questions fréquentes
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {FAQ.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-6 data-[state=open]:bg-white data-[state=open]:shadow-lg data-[state=open]:border-[#0066B3]/20"
                >
                  <AccordionTrigger className="text-left font-semibold text-[#1A1A2E] hover:text-[#0066B3] py-5 hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA SECTION ===== */}
      <section className="py-16 md:py-24 bg-[#1A1A2E] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E31E24]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0066B3]/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ne laissez pas les punaises de lit gâcher votre quotidien
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Chaque jour d'attente permet à l'infestation de s'étendre. 
              Agissez maintenant pour retrouver un logement sain.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-center gap-3 bg-[#E31E24] hover:bg-[#B91C20] text-white px-8 py-4 rounded-full font-bold text-lg transition-all pulse-glow"
              >
                <Phone className="w-6 h-6" />
                <span>{CONTACT.phone}</span>
              </a>
              <Link to="/devis">
                <Button 
                  variant="outline" 
                  className="h-14 px-8 text-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-[#1A1A2E] rounded-full"
                >
                  Demander un devis gratuit
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 mt-10 text-gray-400">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>Certifié Certibiocide</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>Garantie 188 jours</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
