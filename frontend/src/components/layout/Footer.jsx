import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { CONTACT, BRAND } from '../../data/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-white">
      {/* Main Footer */}
      <div className="py-12 border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Contact - Première colonne */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Contact</h4>
              <div className="space-y-3">
                <a 
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center gap-3 text-gray-300 hover:text-[#E31E24] transition-colors group"
                >
                  <div className="w-9 h-9 bg-[#E31E24]/10 group-hover:bg-[#E31E24] rounded-lg flex items-center justify-center transition-colors">
                    <Phone className="w-4 h-4 text-[#E31E24] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{CONTACT.phone}</div>
                    <div className="text-xs text-gray-500">7j/7 - 24h/24</div>
                  </div>
                </a>
                <a 
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-gray-300 hover:text-[#0066B3] transition-colors group"
                >
                  <div className="w-9 h-9 bg-[#0066B3]/10 group-hover:bg-[#0066B3] rounded-lg flex items-center justify-center transition-colors">
                    <Mail className="w-4 h-4 text-[#0066B3] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm">{CONTACT.email}</div>
                    <div className="text-xs text-gray-500">Réponse sous 2h</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-9 h-9 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-[#10B981]" />
                  </div>
                  <div>
                    <div className="text-sm">Hauts-de-Seine (92)</div>
                    <div className="text-xs text-gray-500">Intervention &lt;2h</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Services</h4>
              <ul className="space-y-2">
                {[
                  { label: 'Urgence 24h/7j', path: '/urgence' },
                  { label: 'Traitement Thermique', path: '/technologie' },
                  { label: 'Professionnels B2B', path: '/professionnels' },
                  { label: 'Devis Gratuit', path: '/devis' }
                ].map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Informations */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Informations</h4>
              <ul className="space-y-2">
                {[
                  { label: 'Nos Tarifs', path: '/tarifs' },
                  { label: 'Notre Garantie', path: '/garantie' },
                  { label: 'État des lieux 92', path: '/etat-des-lieux-92' },
                  { label: 'FAQ', path: '/faq' },
                  { label: 'Glossaire', path: '/glossaire' },
                  { label: 'Certifications', path: '/certifications' }
                ].map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* À propos */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">À propos</h4>
              <ul className="space-y-2">
                {[
                  { label: 'Notre Équipe', path: '/equipe' },
                  { label: 'Qui sommes-nous', path: '/a-propos' },
                  { label: 'Mentions légales', path: '/mentions-legales' }
                ].map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zones d'intervention */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Zones d'intervention</h4>
              <ul className="space-y-2">
                {[
                  { label: 'Boulogne-Billancourt', path: '/traitement-punaises-de-lit/boulogne-billancourt' },
                  { label: 'Nanterre', path: '/traitement-punaises-de-lit/nanterre' },
                  { label: 'Courbevoie', path: '/traitement-punaises-de-lit/courbevoie' },
                  { label: 'Levallois-Perret', path: '/traitement-punaises-de-lit/levallois-perret' },
                  { label: 'Toutes les villes →', path: '/villes' }
                ].map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo + Brand */}
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-white">{BRAND.name}</span>
              <span className="text-gray-500">|</span>
              <a 
                href="https://lecongelothermique.fr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-gray-400 hover:text-[#E31E24] transition-colors"
              >
                Réseau {BRAND.network}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            {/* Copyright */}
            <div className="text-sm text-gray-500">
              © {currentYear} {BRAND.name}. Tous droits réservés.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
