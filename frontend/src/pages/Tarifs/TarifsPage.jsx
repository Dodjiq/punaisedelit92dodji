import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Euro, Calculator, CheckCircle, Phone, Building, Home,
  ArrowRight, Info, FileText, Shield, Clock, Zap,
  HelpCircle, Users, Award
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../../components/ui/accordion';
import SEO from '../../components/shared/SEO';
import CallbackForm from '../../components/shared/CallbackForm';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { CONTACT, BRAND } from '../../data/mock';

// Données tarifaires structurées pour SEO
const TARIFS_PARTICULIERS = [
  { surface: '1 à 15 m²', prix: '988€ TTC', description: 'Studio, chambre isolée' },
  { surface: '16 à 25 m²', prix: '1 188€ TTC', description: 'T1, petit appartement' },
  { surface: '26 à 35 m²', prix: '1 388€ TTC', description: 'T2, appartement standard' },
  { surface: '36 à 45 m²', prix: '1 688€ TTC', description: 'T3, grand appartement' },
  { surface: '46 à 55 m²', prix: '1 888€ TTC', description: 'T4, appartement familial' },
  { surface: '56 à 65 m²', prix: '2 288€ TTC', description: 'T5+, grande surface' },
];

const TARIFS_PROS = [
  { chambres: '1 à 30 chambres', prix: '48€/mois', equivalent: '1,60€/jour', description: 'Petits hôtels, gîtes' },
  { chambres: '31 à 50 chambres', prix: '68€/mois', equivalent: '1,36€/jour', description: 'Hôtels moyens, résidences' },
  { chambres: '51 à 70 chambres', prix: '88€/mois', equivalent: '1,25€/jour', description: 'Grands établissements' },
];

const FAQ_TARIFS = [
  {
    question: "Pourquoi le traitement thermique coûte-t-il plus cher que le chimique ?",
    answer: "Le traitement thermique nécessite un équipement professionnel spécialisé (HugeTri400) et des techniciens certifiés. Cependant, il élimine 100% des punaises en UN SEUL passage, là où le chimique nécessite 3 à 5 passages. Au final, le coût total est souvent équivalent voire inférieur, avec une garantie de résultat de 188 jours incluse."
  },
  {
    question: "Le diagnostic est-il vraiment gratuit ?",
    answer: "Oui, le diagnostic sur place est entièrement gratuit et sans engagement. Un technicien se déplace pour évaluer le niveau d'infestation, identifier les zones touchées et établir un devis précis adapté à votre situation. Vous décidez ensuite librement de poursuivre ou non."
  },
  {
    question: "Y a-t-il des frais supplémentaires possibles ?",
    answer: "Les tarifs affichés sont indicatifs pour un logement standard (propre, rangé, hauteur sous plafond 2,40m). Des ajustements peuvent intervenir en cas de : encombrement important, configuration atypique (duplex, combles), forte infestation nécessitant un temps de traitement prolongé, ou distance supérieure à 50km de notre base."
  },
  {
    question: "Le traitement est-il remboursé par l'assurance habitation ?",
    answer: "Certaines assurances habitation couvrent les traitements anti-nuisibles. Nous fournissons systématiquement un certificat de traitement détaillé que vous pouvez transmettre à votre assureur. Vérifiez les conditions de votre contrat ou contactez votre assureur."
  },
  {
    question: "Proposez-vous des facilités de paiement ?",
    answer: "Oui, nous proposons le paiement en plusieurs fois sans frais pour les interventions supérieures à 1000€. Le règlement peut se faire par carte bancaire, virement ou chèque. Un acompte de 30% est demandé à la commande."
  },
  {
    question: "Que comprend exactement le tarif affiché ?",
    answer: "Le tarif comprend : le déplacement du technicien, l'installation du matériel HugeTri400, le traitement thermique complet de la zone concernée, le contrôle post-traitement, le certificat d'intervention, et la garantie 188 jours avec retraitement gratuit si nécessaire."
  },
  {
    question: "Le tarif change-t-il en fonction du niveau d'infestation ?",
    answer: "Le tarif est principalement calculé sur la surface à traiter, pas sur le niveau d'infestation. Une infestation très importante peut nécessiter un temps de chauffe plus long, mais le traitement thermique élimine toutes les punaises quel que soit leur nombre. Seuls les cas extrêmes nécessitant plusieurs équipements simultanés peuvent impacter le tarif."
  },
  {
    question: "Comment sont calculés les tarifs pour les professionnels ?",
    answer: "Les contrats professionnels incluent : inspections préventives régulières, priorité d'intervention en cas d'infestation (sous 24h), tarifs préférentiels sur les traitements curatifs (-20%), et un interlocuteur dédié. Le tarif mensuel est calculé selon le nombre de chambres/lots à surveiller."
  }
];

const TarifsPage = () => {
  // Schema.org pour les tarifs (PriceSpecification)
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Traitement thermique punaises de lit - Hauts-de-Seine",
    "provider": {
      "@type": "LocalBusiness",
      "name": BRAND.name,
      "telephone": CONTACT.phone,
      "areaServed": "Hauts-de-Seine (92)"
    },
    "serviceType": "Pest Control Service",
    "offers": TARIFS_PARTICULIERS.map(t => ({
      "@type": "Offer",
      "name": `Traitement thermique ${t.surface}`,
      "description": t.description,
      "price": t.prix.replace(/[^0-9]/g, ''),
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": t.prix.replace(/[^0-9]/g, ''),
        "priceCurrency": "EUR",
        "valueAddedTaxIncluded": true
      }
    }))
  };

  return (
    <main>
      <SEO 
        title="Tarifs Traitement Punaises de Lit 92 | Prix Intervention Thermique"
        description="Tarifs transparents traitement thermique punaises de lit dans les Hauts-de-Seine. À partir de 988€ TTC. Devis gratuit, garantie 188 jours incluse."
        canonical="/tarifs"
        schema={schemaData}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-white to-green-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#10B981] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Euro className="w-4 h-4" />
                Tarifs transparents, sans surprise
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
                Nos <span className="text-[#10B981]">tarifs</span> traitement thermique
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Des prix clairs calculés au m², incluant la <strong>garantie 188 jours</strong>. 
                Devis gratuit et personnalisé après diagnostic sur place.
              </p>

              {/* Quick Stats */}
              <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <Calculator className="w-5 h-5 text-[#10B981]" />
                  <span className="font-semibold">À partir de 988€ TTC</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <Shield className="w-5 h-5 text-[#0066B3]" />
                  <span className="font-semibold">Garantie 188 jours incluse</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                  <FileText className="w-5 h-5 text-[#E31E24]" />
                  <span className="font-semibold">Devis gratuit</span>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Tarifs Particuliers */}
      <section className="py-16 md:py-24 bg-white" id="particulier">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#0066B3]/10 rounded-xl flex items-center justify-center">
                <Home className="w-6 h-6 text-[#0066B3]" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]">
                  Tarifs Particuliers
                </h2>
                <p className="text-gray-600">Traitement thermique au m² - TTC</p>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Grille tarifaire */}
          <AnimateOnScroll animation="slide-up">
            <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 mb-8">
              {/* Header */}
              <div className="grid grid-cols-3 bg-[#1A1A2E] text-white font-semibold">
                <div className="px-6 py-4">Surface</div>
                <div className="px-6 py-4 text-center">Prix TTC</div>
                <div className="px-6 py-4 hidden md:block">Type de logement</div>
              </div>
              {/* Rows */}
              {TARIFS_PARTICULIERS.map((tarif, index) => (
                <div 
                  key={index}
                  className={`grid grid-cols-3 items-center ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} border-b border-gray-100 last:border-0`}
                >
                  <div className="px-6 py-4 font-medium text-[#1A1A2E]">{tarif.surface}</div>
                  <div className="px-6 py-4 text-center">
                    <span className="text-xl md:text-2xl font-bold text-[#10B981]">{tarif.prix}</span>
                  </div>
                  <div className="px-6 py-4 text-gray-600 hidden md:block">{tarif.description}</div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Note explicative */}
          <AnimateOnScroll animation="fade-in">
            <div className="bg-[#0066B3]/5 border border-[#0066B3]/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Info className="w-6 h-6 text-[#0066B3] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#1A1A2E] mb-2">Comment sont calculés nos tarifs ?</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Ces tarifs indicatifs sont basés sur un logement standard : propre, rangé, meublé sans surcharge, 
                    hauteur sous plafond de 2,40m, dans un rayon de 50km. Un devis personnalisé confirme le tarif 
                    exact après diagnostic gratuit sur place.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                      <span>Déplacement inclus</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                      <span>Garantie 188 jours incluse</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10B981]" />
                      <span>Certificat de traitement</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* CTA */}
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mt-10">
              <p className="text-gray-600 mb-4">Surface supérieure à 65m² ou configuration particulière ?</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-xl font-bold transition-colors btn-hover-lift"
                >
                  <Phone className="w-5 h-5" />
                  Appeler pour un devis
                </a>
                <Link to="/devis">
                  <Button variant="outline" className="border-[#0066B3] text-[#0066B3] hover:bg-[#0066B3] hover:text-white">
                    Devis en ligne gratuit
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Tarifs Professionnels */}
      <section className="py-16 md:py-24 bg-gray-50" id="professionnel">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-[#E31E24]/10 rounded-xl flex items-center justify-center">
                <Building className="w-6 h-6 text-[#E31E24]" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]">
                  Contrats Professionnels
                </h2>
                <p className="text-gray-600">Hôtels, résidences, gîtes, EHPAD, gestionnaires</p>
              </div>
            </div>
          </AnimateOnScroll>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Grille tarifaire pros */}
            <AnimateOnScroll animation="slide-in-left">
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 h-full">
                <div className="bg-[#1A1A2E] text-white p-6">
                  <h3 className="text-xl font-bold mb-2">Contrat d'inspection annuel</h3>
                  <p className="text-gray-400 text-sm">Surveillance + intervention prioritaire</p>
                </div>
                <div className="p-6 space-y-4">
                  {TARIFS_PROS.map((tarif, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <div className="font-semibold text-[#1A1A2E]">{tarif.chambres}</div>
                        <div className="text-sm text-gray-500">{tarif.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-[#E31E24]">{tarif.prix}</div>
                        <div className="text-xs text-gray-400">{tarif.equivalent}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-6 pb-6">
                  <p className="text-sm text-gray-500 mb-4">
                    Au-delà de 70 chambres : devis personnalisé selon configuration.
                  </p>
                  <Link to="/professionnels">
                    <Button className="w-full bg-[#E31E24] hover:bg-[#B91C20] text-white">
                      Découvrir l'offre Pro
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Avantages contrat */}
            <AnimateOnScroll animation="slide-in-right">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 h-full">
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-6">Ce que comprend le contrat</h3>
                <div className="space-y-4">
                  {[
                    { icon: Clock, title: 'Intervention prioritaire', desc: 'En cas d\'infestation, intervention sous 24h garantie' },
                    { icon: Shield, title: 'Inspections préventives', desc: 'Visites régulières pour détecter les problèmes en amont' },
                    { icon: Euro, title: 'Tarifs préférentiels', desc: '-20% sur tous les traitements curatifs' },
                    { icon: Users, title: 'Interlocuteur dédié', desc: 'Un référent unique pour votre établissement' },
                    { icon: FileText, title: 'Rapports détaillés', desc: 'Compte-rendus d\'inspection pour vos assurances' },
                    { icon: Award, title: 'Discrétion totale', desc: 'Véhicules et équipes banalisés sur demande' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#1A1A2E]">{item.title}</div>
                        <div className="text-sm text-gray-600">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Pourquoi nos tarifs */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-4">
                Pourquoi choisir le traitement thermique ?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Un investissement rentable comparé aux multiples passages chimiques
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <AnimateOnScroll animation="scale-up" delay={1}>
              <div className="text-center p-6">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-red-600">3-5x</span>
                </div>
                <h3 className="font-bold text-[#1A1A2E] mb-2">Traitement chimique</h3>
                <p className="text-gray-600 text-sm">
                  Nécessite 3 à 5 passages à 150-300€ chacun. 
                  Coût total : <strong>450€ à 1500€</strong> sur 6-8 semaines, sans garantie de résultat.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="scale-up" delay={2}>
              <div className="text-center p-6 bg-[#10B981]/5 rounded-2xl border-2 border-[#10B981]">
                <div className="w-20 h-20 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-white">1x</span>
                </div>
                <h3 className="font-bold text-[#1A1A2E] mb-2">Traitement thermique</h3>
                <p className="text-gray-600 text-sm">
                  1 seul passage, résultat immédiat et définitif.
                  <strong className="text-[#10B981]"> Garantie 188 jours</strong> incluse avec retraitement gratuit.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="scale-up" delay={3}>
              <div className="text-center p-6">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="font-bold text-[#1A1A2E] mb-2">Économies réelles</h3>
                <p className="text-gray-600 text-sm">
                  Pas de jours de congés perdus, pas de stress prolongé, 
                  pas de risque de réinfestation. <strong>ROI immédiat.</strong>
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* FAQ Tarifs */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <AnimateOnScroll animation="fade-in">
              <div className="flex items-center gap-3 mb-8">
                <HelpCircle className="w-8 h-8 text-[#0066B3]" />
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]">
                  Questions sur nos tarifs
                </h2>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up">
              <Accordion type="single" collapsible className="space-y-4">
                {FAQ_TARIFS.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-xl border border-gray-200">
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

      {/* CTA Final */}
      <section className="py-16 md:py-20 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
            <AnimateOnScroll animation="slide-in-left">
              <div className="text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Obtenez votre devis personnalisé
                </h2>
                <p className="text-gray-400 mb-6">
                  Diagnostic gratuit sur place par un technicien certifié. 
                  Devis détaillé et transparent, sans engagement.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-xl font-bold transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    {CONTACT.phone}
                  </a>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-in-right">
              <CallbackForm variant="compact" />
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TarifsPage;
