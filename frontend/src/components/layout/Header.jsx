import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { CONTACT, BRAND, CITIES } from '../../data/mock';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVillesOpen, setIsVillesOpen] = useState(false);
  const location = useLocation();

  // Navigation simplifiée
  const NAV_ITEMS = [
    { label: 'Accueil', path: '/' },
    { label: 'Technologie', path: '/technologie' },
    { label: 'Tarifs', path: '/tarifs' },
    { label: 'Garantie', path: '/garantie' },
    { label: 'Professionnels', path: '/professionnels' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Villes 92', path: '/villes', submenu: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsVillesOpen(false);
  }, [location]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-md' 
        : 'bg-white border-b border-gray-100'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img 
              src={BRAND.logoUrl} 
              alt={`${BRAND.name} - ${BRAND.network}`}
              className="h-10 md:h-12 w-auto"
            />
            <div className="hidden sm:block">
              <div className="font-bold text-[#1A1A2E] text-base leading-tight">Expert Punaise 92</div>
              <div className="text-[#0066B3] text-xs">Traitement thermique garanti</div>
            </div>
          </Link>

          {/* Desktop Navigation - Simplifiée */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              item.submenu ? (
                <div key={item.label} className="relative group">
                  <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-[#0066B3] transition-colors">
                    {item.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    <Link 
                      to="/villes" 
                      className="block px-4 py-2 text-sm font-semibold text-[#0066B3] hover:bg-blue-50"
                    >
                      Toutes les villes
                    </Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    {CITIES.slice(0, 6).map(city => (
                      <Link 
                        key={city.id}
                        to={`/traitement-punaises-de-lit/${city.slug}`}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#E31E24]"
                      >
                        {city.name}
                      </Link>
                    ))}
                    <Link 
                      to="/villes" 
                      className="block px-4 py-2 text-sm text-[#0066B3] hover:bg-blue-50 border-t border-gray-100 mt-1"
                    >
                      Voir toutes →
                    </Link>
                  </div>
                </div>
              ) : (
                <Link 
                  key={item.label} 
                  to={item.path}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === item.path 
                      ? 'text-[#0066B3]' 
                      : 'text-gray-600 hover:text-[#0066B3]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* CTA unique - Téléphone */}
          <div className="flex items-center gap-3">
            <a 
              href={`tel:${CONTACT.phoneRaw}`}
              className="hidden sm:flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{CONTACT.phone}</span>
            </a>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Simplifié */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <nav className="container mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              item.submenu ? (
                <div key={item.label}>
                  <button 
                    className="flex items-center justify-between w-full px-3 py-2.5 text-left font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                    onClick={() => setIsVillesOpen(!isVillesOpen)}
                  >
                    {item.label}
                    <ChevronDown className={`w-5 h-5 transition-transform ${isVillesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isVillesOpen && (
                    <div className="bg-gray-50 rounded-lg ml-3 mt-1 py-1">
                      <Link to="/villes" className="block px-3 py-2 text-sm font-medium text-[#0066B3]">
                        Toutes les villes
                      </Link>
                      {CITIES.slice(0, 4).map(city => (
                        <Link 
                          key={city.id}
                          to={`/traitement-punaises-de-lit/${city.slug}`}
                          className="block px-3 py-2 text-sm text-gray-600"
                        >
                          {city.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  key={item.label} 
                  to={item.path}
                  className="block px-3 py-2.5 font-medium text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  {item.label}
                </Link>
              )
            ))}
            
            {/* Liens secondaires */}
            <div className="border-t border-gray-100 pt-3 mt-3 space-y-1">
              <Link to="/urgence" className="block px-3 py-2.5 font-medium text-[#E31E24] rounded-lg hover:bg-red-50">
                Urgence 24h/7j
              </Link>
              <Link to="/certifications" className="block px-3 py-2.5 font-medium text-gray-700 rounded-lg hover:bg-gray-50">
                Certifications
              </Link>
              <Link to="/devis" className="block px-3 py-2.5 font-medium text-[#10B981] rounded-lg hover:bg-green-50">
                Devis gratuit
              </Link>
            </div>
            
            {/* Mobile Phone CTA */}
            <a 
              href={`tel:${CONTACT.phoneRaw}`}
              className="flex items-center justify-center gap-2 mt-4 bg-[#E31E24] text-white px-5 py-3 rounded-lg font-bold"
            >
              <Phone className="w-5 h-5" />
              <span>Appeler maintenant</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
