import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, Search, Phone, ChevronRight, 
  Eye, Thermometer, Euro, Shield, ClipboardList, AlertTriangle, MapPin, Lightbulb
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../../components/ui/accordion';
import SEO from '../../components/shared/SEO';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { FAQ_COMPLETE, FAQ_BY_CATEGORY } from '../../data/seo-content';
import { CONTACT } from '../../data/mock';

const CATEGORIES = [
  { id: 'all', label: 'Toutes les questions', icon: HelpCircle, count: FAQ_COMPLETE.length },
  { id: 'identification', label: 'Identification', icon: Eye, count: FAQ_BY_CATEGORY.identification.length },
  { id: 'traitement', label: 'Traitement', icon: Thermometer, count: FAQ_BY_CATEGORY.traitement.length },
  { id: 'tarifs', label: 'Tarifs & Coûts', icon: Euro, count: FAQ_BY_CATEGORY.tarifs.length },
  { id: 'garantie', label: 'Garantie', icon: Shield, count: FAQ_BY_CATEGORY.garantie.length },
  { id: 'preparation', label: 'Préparation', icon: ClipboardList, count: FAQ_BY_CATEGORY.preparation.length },
  { id: 'prevention', label: 'Prévention', icon: AlertTriangle, count: FAQ_BY_CATEGORY.prevention.length },
  { id: 'intervention', label: 'Intervention', icon: MapPin, count: FAQ_BY_CATEGORY.intervention.length },
  { id: 'specifique', label: 'Questions diverses', icon: Lightbulb, count: FAQ_BY_CATEGORY.specifique.length },
];

const FAQPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtrer les FAQ selon la catégorie et la recherche
  const filteredFAQ = FAQ_COMPLETE.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category.toLowerCase() === activeCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Schema.org FAQPage
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_COMPLETE.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <main>
      <SEO 
        title="FAQ Punaises de Lit | 30+ Questions Réponses Expert"
        description="Toutes les réponses à vos questions sur les punaises de lit : identification, traitement thermique, tarifs, garantie. Guide complet par des experts certifiés."
        canonical="/faq"
        schema={schemaData}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-[#0066B3]/10 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <HelpCircle className="w-4 h-4" />
                {FAQ_COMPLETE.length}+ questions répondues
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-6">
                Foire aux <span className="text-[#0066B3]">questions</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Tout ce que vous devez savoir sur les punaises de lit, le traitement thermique, 
                nos tarifs et nos interventions dans le 92.
              </p>

              {/* Search */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher une question..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-[#0066B3] focus:ring-2 focus:ring-[#0066B3]/20 outline-none text-lg"
                />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Categories + FAQ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Categories */}
            <AnimateOnScroll animation="slide-in-left">
              <div className="lg:sticky lg:top-24">
                <h2 className="font-bold text-[#1A1A2E] mb-4">Catégories</h2>
                <div className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors text-left ${
                        activeCategory === cat.id 
                          ? 'bg-[#0066B3] text-white' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <cat.icon className="w-5 h-5" />
                        <span className="font-medium">{cat.label}</span>
                      </div>
                      <span className={`text-sm px-2 py-0.5 rounded-full ${
                        activeCategory === cat.id ? 'bg-white/20' : 'bg-gray-200'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-8 p-4 bg-[#E31E24]/5 border border-[#E31E24]/20 rounded-xl">
                  <p className="text-sm text-gray-600 mb-3">
                    Vous ne trouvez pas votre réponse ?
                  </p>
                  <a
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="flex items-center justify-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Appelez-nous
                  </a>
                </div>
              </div>
            </AnimateOnScroll>

            {/* FAQ List */}
            <div className="lg:col-span-3">
              <AnimateOnScroll animation="fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-[#1A1A2E]">
                    {filteredFAQ.length} question{filteredFAQ.length > 1 ? 's' : ''}
                    {searchQuery && ` pour "${searchQuery}"`}
                  </h2>
                </div>
              </AnimateOnScroll>

              {filteredFAQ.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                  <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Aucune question trouvée pour cette recherche.</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                    className="mt-4 text-[#0066B3] font-semibold hover:underline"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <Accordion type="single" collapsible className="space-y-3">
                  {filteredFAQ.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`item-${index}`} 
                      className="bg-gray-50 hover:bg-gray-100 rounded-xl border-none transition-colors"
                    >
                      <AccordionTrigger className="px-6 py-4 hover:no-underline text-left font-semibold text-[#1A1A2E]">
                        <div className="flex items-start gap-3">
                          <span className="w-6 h-6 bg-[#0066B3]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <HelpCircle className="w-4 h-4 text-[#0066B3]" />
                          </span>
                          <span>{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4 text-gray-600">
                        <div className="pl-9">
                          {faq.answer}
                          {faq.keywords && (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {faq.keywords.map((kw, i) => (
                                <span key={i} className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                                  {kw}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Une question spécifique ?
            </h2>
            <p className="text-gray-400 mb-6">
              Nos experts sont disponibles 24h/24 pour répondre à toutes vos questions 
              et vous conseiller sur la meilleure solution.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-xl font-bold transition-colors"
              >
                <Phone className="w-5 h-5" />
                {CONTACT.phone}
              </a>
              <Link to="/glossaire">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#1A1A2E]">
                  Consulter le glossaire
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FAQPage;
