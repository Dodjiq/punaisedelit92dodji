import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { CONTACT, BRAND, NAVIGATION, CITIES } from '../../data/mock';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVillesOpen, setIsVillesOpen] = useState(false);
  const location = useLocation();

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
    <>
      {/* Urgency Banner */}
      <div className="bg-[#E31E24] text-white py-2 px-4 text-center text-sm font-medium">
        <span className="flex items-center justify-center gap-2 flex-wrap">
          <Clock className="w-4 h-4" />
          <span>Urgence punaises de lit ? Intervention en <strong>moins de 2h</strong> dans tout le 92</span>
          <a href={`tel:${CONTACT.phoneRaw}`} className="underline font-bold hover:text-white/90">
            {CONTACT.phone}
          </a>
        </span>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
          : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img 
                src={BRAND.logoUrl} 
                alt={`${BRAND.name} - ${BRAND.network}`}
                className="h-12 md:h-14 w-auto"
              />
              <div className="hidden sm:block">
                <div className="font-bold text-[#1A1A2E] text-lg leading-tight">Expert Punaise</div>
                <div className="text-[#0066B3] text-sm font-medium">Hauts-de-Seine (92)</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAVIGATION.map((item) => (
                item.submenu ? (
                  <div key={item.label} className="relative group">
                    <button 
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#0066B3] transition-colors rounded-lg hover:bg-gray-50"
                      onClick={() => setIsVillesOpen(!isVillesOpen)}
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                      <Link 
                        to="/villes" 
                        className="block px-4 py-2 text-sm font-semibold text-[#0066B3] hover:bg-blue-50"
                      >
                        Toutes les villes du 92
                      </Link>
                      <div className="border-t border-gray-100 my-1"></div>
                      {CITIES.map(city => (
                        <Link 
                          key={city.id}
                          to={`/ville/${city.slug}`}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#E31E24]"
                        >
                          {city.name}
                          <span className="text-xs text-gray-400 ml-2">{city.postalCode}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : item.cta ? (
                  <Link key={item.label} to={item.path}>
                    <Button className="ml-2 bg-[#10B981] hover:bg-[#059669] text-white font-semibold px-5">
                      {item.label}
                    </Button>
                  </Link>
                ) : item.highlight ? (
                  <Link 
                    key={item.label} 
                    to={item.path}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-[#E31E24] hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E31E24] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E31E24]"></span>
                    </span>
                    {item.label}
                  </Link>
                ) : (
                  <Link 
                    key={item.label} 
                    to={item.path}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      location.pathname === item.path 
                        ? 'text-[#0066B3] bg-blue-50' 
                        : 'text-gray-700 hover:text-[#0066B3] hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              ))}
            </nav>

            {/* Phone CTA Desktop */}
            <a 
              href={`tel:${CONTACT.phoneRaw}`}
              className="hidden md:flex lg:hidden xl:flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-4 py-2 rounded-full font-semibold transition-all pulse-glow"
            >
              <Phone className="w-4 h-4" />
              <span>{CONTACT.phone}</span>
            </a>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
            <nav className="container mx-auto px-4 py-4">
              {NAVIGATION.map((item) => (
                item.submenu ? (
                  <div key={item.label}>
                    <button 
                      className="flex items-center justify-between w-full px-4 py-3 text-left font-medium text-gray-700"
                      onClick={() => setIsVillesOpen(!isVillesOpen)}
                    >
                      {item.label}
                      <ChevronDown className={`w-5 h-5 transition-transform ${isVillesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isVillesOpen && (
                      <div className="bg-gray-50 rounded-lg ml-4 py-2">
                        <Link to="/villes" className="block px-4 py-2 text-sm font-semibold text-[#0066B3]">
                          Toutes les villes
                        </Link>
                        {CITIES.map(city => (
                          <Link 
                            key={city.id}
                            to={`/ville/${city.slug}`}
                            className="block px-4 py-2 text-sm text-gray-600"
                          >
                            {city.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.cta ? (
                  <Link key={item.label} to={item.path} className="block mt-4">
                    <Button className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-semibold">
                      {item.label}
                    </Button>
                  </Link>
                ) : (
                  <Link 
                    key={item.label} 
                    to={item.path}
                    className={`block px-4 py-3 font-medium rounded-lg ${
                      item.highlight 
                        ? 'text-[#E31E24] bg-red-50' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              ))}
              
              {/* Mobile Phone CTA */}
              <a 
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-center justify-center gap-2 mt-4 bg-[#E31E24] text-white px-6 py-3 rounded-full font-bold pulse-glow"
              >
                <Phone className="w-5 h-5" />
                <span>Appeler maintenant</span>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
