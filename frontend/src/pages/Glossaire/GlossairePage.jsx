import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Search, Phone, ChevronRight, ArrowRight, ExternalLink
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import SEO from '../../components/shared/SEO';
import { AnimateOnScroll } from '../../hooks/useAnimations';
import { GLOSSAIRE } from '../../data/seo-content';
import { CONTACT } from '../../data/mock';

const GlossairePage = () => {
  // Schema.org DefinedTermSet
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "name": "Glossaire des termes liés aux punaises de lit",
    "description": "Définitions complètes des termes techniques relatifs aux punaises de lit et aux traitements d'éradication.",
    "hasDefinedTerm": GLOSSAIRE.map(term => ({
      "@type": "DefinedTerm",
      "name": term.term,
      "description": term.definition,
      "inDefinedTermSet": "Glossaire Expert Punaise 92"
    }))
  };

  return (
    <main>
      <SEO 
        title="Glossaire Punaises de Lit | Définitions Techniques Expert"
        description="Glossaire complet des termes techniques : punaise de lit, traitement thermique, HugeTri400, Certibiocide. Définitions claires par des experts certifiés."
        canonical="/glossaire"
        schema={schemaData}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="fade-in">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <BookOpen className="w-4 h-4" />
                {GLOSSAIRE.length} termes définis
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-6">
                Glossaire <span className="text-purple-600">technique</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Toutes les définitions des termes techniques liés aux punaises de lit 
                et aux méthodes de traitement professionnelles.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Glossaire List */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimateOnScroll animation="fade-in">
              <div className="space-y-6">
                {GLOSSAIRE.map((item, index) => (
                  <article 
                    key={index}
                    id={item.slug}
                    className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-purple-200 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h2 className="text-xl md:text-2xl font-bold text-[#1A1A2E]">
                        {item.term}
                      </h2>
                      <a 
                        href={`#${item.slug}`}
                        className="text-gray-400 hover:text-purple-600 transition-colors"
                        title="Lien permanent"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-4">
                      {item.definition}
                    </p>

                    {item.synonyms && item.synonyms.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm text-gray-500">Aussi appelé :</span>
                        {item.synonyms.map((syn, i) => (
                          <span 
                            key={i}
                            className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full"
                          >
                            {syn}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Index alphabétique */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-bold text-[#1A1A2E] mb-4">Index rapide</h2>
            <div className="flex flex-wrap gap-2">
              {GLOSSAIRE.map((item, index) => (
                <a 
                  key={index}
                  href={`#${item.slug}`}
                  className="px-3 py-2 bg-white rounded-lg border border-gray-200 hover:border-purple-400 hover:bg-purple-50 text-sm font-medium text-gray-700 hover:text-purple-700 transition-colors"
                >
                  {item.term}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-6">Pages associées</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <Link 
                to="/faq"
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#0066B3]/5 border border-gray-100 hover:border-[#0066B3]/30 transition-colors group"
              >
                <span className="font-medium text-[#1A1A2E] group-hover:text-[#0066B3]">FAQ complète</span>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#0066B3]" />
              </Link>
              <Link 
                to="/technologie"
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#E31E24]/5 border border-gray-100 hover:border-[#E31E24]/30 transition-colors group"
              >
                <span className="font-medium text-[#1A1A2E] group-hover:text-[#E31E24]">Notre technologie</span>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#E31E24]" />
              </Link>
              <Link 
                to="/tarifs"
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#10B981]/5 border border-gray-100 hover:border-[#10B981]/30 transition-colors group"
              >
                <span className="font-medium text-[#1A1A2E] group-hover:text-[#10B981]">Nos tarifs</span>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#10B981]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-[#1A1A2E]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Besoin d'explications supplémentaires ?
            </h2>
            <p className="text-gray-400 mb-6">
              Nos techniciens certifiés sont disponibles pour répondre à toutes vos questions techniques.
            </p>
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-xl font-bold transition-colors"
            >
              <Phone className="w-5 h-5" />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GlossairePage;
