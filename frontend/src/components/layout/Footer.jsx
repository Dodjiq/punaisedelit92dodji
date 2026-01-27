import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Shield, CheckCircle } from 'lucide-react';
import { CONTACT, BRAND, FOOTER_LINKS } from '../../data/mock';

// Logos de certification
const CERTIFICATION_LOGOS = [
  {
    id: 'certibiocide',
    name: 'Certibiocide',
    src: '/assets/logos/certibiocide.png',
    alt: 'Certification Certibiocide'
  },
  {
    id: 'google',
    name: 'Google Avis',
    src: '/assets/logos/google.webp',
    alt: 'Avis Google'
  },
  {
    id: 'certiphyto',
    name: 'Certiphyto',
    src: '/assets/logos/certiphyto.jpg',
    alt: 'Certification Certiphyto'
  }
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A2E] text-white">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#E31E24] to-[#B91C20] py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Besoin d'une intervention urgente ?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Notre équipe intervient en moins de 2 heures dans tout le département des Hauts-de-Seine. 
            Diagnostic gratuit et devis immédiat.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={`tel:${CONTACT.phoneRaw}`}
              className="flex items-center gap-2 bg-white text-[#E31E24] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              <Phone className="w-6 h-6" />
              <span>{CONTACT.phone}</span>
            </a>
            <Link 
              to="/devis"
              className="flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Demander un devis gratuit
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Company Info */}
            <div>
              <img 
                src={BRAND.logoAlt} 
                alt={BRAND.name}
                className="h-16 w-auto mb-6 brightness-0 invert"
              />
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Expert en élimination de punaises de lit dans les Hauts-de-Seine (92). 
                Traitement thermique professionnel, sans produits chimiques, 
                garanti 188 jours.
              </p>
              <div className="flex items-center gap-3">
                {CERTIFICATION_LOGOS.map(logo => (
                  <div 
                    key={logo.id}
                    className="h-10 w-auto bg-white rounded-lg p-1.5 flex items-center justify-center"
                    title={logo.name}
                  >
                    <img 
                      src={logo.src} 
                      alt={logo.alt}
                      className="h-full w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            {FOOTER_LINKS.map((section) => (
              <div key={section.title}>
                <h4 className="font-bold text-lg mb-5 text-white">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link 
                        to={link.path}
                        className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"
                      >
                        <CheckCircle className="w-3 h-3 text-[#10B981]" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-lg mb-5 text-white">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a 
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#E31E24] mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">{CONTACT.phone}</div>
                      <div className="text-xs">7j/7 - 24h/24</div>
                    </div>
                  </a>
                </li>
                <li>
                  <a 
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#0066B3] mt-0.5" />
                    <div>
                      <div className="text-sm">{CONTACT.email}</div>
                      <div className="text-xs">Réponse sous 2h</div>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-[#10B981] mt-0.5" />
                  <div>
                    <div className="text-sm">Zone d'intervention</div>
                    <div className="text-xs">Tout le département 92</div>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <Clock className="w-5 h-5 text-yellow-500 mt-0.5" />
                  <div>
                    <div className="text-sm">Intervention express</div>
                    <div className="text-xs">Moins de 2h</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <div>
              © {currentYear} {BRAND.name} - Réseau {BRAND.network}. Tous droits réservés.
            </div>
            <div className="flex items-center gap-6">
              <Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions légales</Link>
              <Link to="/confidentialite" className="hover:text-white transition-colors">Confidentialité</Link>
              <Link to="/cgv" className="hover:text-white transition-colors">CGV</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
