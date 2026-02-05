import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, Shield, Clock } from 'lucide-react';
import { CONTACT, BRAND } from '../../data/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-white">
      {/* Main Footer - Compact 5 colonnes */}
      <div className="py-10 border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
            
            {/* Contact */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Contact</h4>
              <div className="space-y-2">
                <a 
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="flex items-center gap-2 text-gray-300 hover:text-[#E31E24] transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-[#E31E24]" />
                  <span className="font-semibold">{CONTACT.phone}</span>
                </a>
                <a 
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 text-[#0066B3]" />
                  {CONTACT.email}
                </a>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 text-[#10B981]" />
                  81 rue de Bezons, 92400 Courbevoie
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-xs mt-2">
                  <Clock className="w-3 h-3" />
                  7j/7 • 24h/24 • Intervention &lt;2h
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Services</h4>
              <ul className="space-y-1.5">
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
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Ressources</h4>
              <ul className="space-y-1.5">
                {[
                  { label: 'Tarifs 2026', path: '/tarifs' },
                  { label: 'Garantie 188 jours', path: '/garantie' },
                  { label: 'État des lieux 92', path: '/etat-des-lieux-92' },
                  { label: 'FAQ', path: '/faq' },
                  { label: 'Glossaire', path: '/glossaire' }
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

            {/* Entreprise */}
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Entreprise</h4>
              <ul className="space-y-1.5">
                {[
                  { label: 'Notre Équipe', path: '/equipe' },
                  { label: 'À propos', path: '/a-propos' },
                  { label: 'Certifications', path: '/certifications' },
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
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white">Interventions</h4>
              <ul className="space-y-1.5">
                {[
                  { label: 'Boulogne-Billancourt', path: '/traitement-punaises-de-lit/boulogne-billancourt' },
                  { label: 'Nanterre', path: '/traitement-punaises-de-lit/nanterre' },
                  { label: 'Courbevoie', path: '/traitement-punaises-de-lit/courbevoie' },
                  { label: 'Levallois-Perret', path: '/traitement-punaises-de-lit/levallois-perret' },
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
                <li>
                  <Link 
                    to="/villes"
                    className="text-[#E31E24] hover:text-white transition-colors text-sm font-medium"
                  >
                    Toutes les villes →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Plus compact */}
      <div className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Gauche - Brand + Réseau */}
            <div className="flex items-center gap-3 text-sm">
              <span className="font-bold text-white">{BRAND.name}</span>
              <span className="text-gray-600">•</span>
              <a 
                href="https://lecongelothermique.fr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-gray-400 hover:text-[#E31E24] transition-colors"
              >
                Réseau {BRAND.network}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-gray-600">•</span>
              <div className="flex items-center gap-1 text-gray-500">
                <Shield className="w-3 h-3 text-[#10B981]" />
                <span>Certibiocide</span>
              </div>
            </div>
            
            {/* Droite - Copyright */}
            <div className="text-xs text-gray-500">
              © {currentYear} {BRAND.name}. Tous droits réservés.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
