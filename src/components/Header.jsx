import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Fermer le menu mobile lors du changement de page
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Gérer le défilement de la page
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const navLinks = [
    { to: "/", text: "Accueil" },
    { to: "/services", text: "Services" },
    { to: "/a-propos", text: "À Propos" },
    { to: "/contact", text: "Contact" },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 shadow-md py-2' : 'bg-black/90 backdrop-blur-md py-3'} md:py-3`}>
      <div className="container mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between">
          {/* Logo avec effet de survol */}
          <Link 
            to="/" 
            className="group flex items-center space-x-2 md:space-x-3"
            onClick={() => window.scrollTo(0, 0)}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
              <img 
                src="/Service.svg" 
                alt="Logo Service Auto 64" 
                className="w-full h-full"
              />
            </div>
            <span className="text-xl md:text-2xl font-extrabold">
              <span className="text-yellow-400">Service</span> <span className="text-white">Auto 64</span>
            </span>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center space-x-1 bg-white/80 backdrop-blur-md rounded-full px-2 py-1.5 shadow-sm">
            {navLinks.map((link, index) => (
              <Link 
                key={index}
                to={link.to}
                onClick={() => window.scrollTo(0, 0)}
                className={`px-4 py-2 md:px-5 md:py-2.5 text-sm font-medium rounded-full transition-all duration-300 relative group ${
                  location.pathname === link.to 
                    ? 'text-black bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-md' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-gray-50'
                }`}
              >
                {link.text}
                <span className={`absolute -bottom-1 left-1/2 w-0 h-0.5 bg-yellow-500 transition-all duration-300 transform -translate-x-1/2 ${
                  location.pathname === link.to ? 'w-0' : 'group-hover:w-6'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Bouton d'appel sur mobile */}
          <div className="lg:hidden flex items-center">
            <a 
              href="tel:0559520397"
              className="md:hidden mr-3 p-2 text-yellow-400 hover:text-yellow-300 transition-colors"
              aria-label="Appeler"
            >
              <i className="fas fa-phone-alt text-xl"></i>
            </a>
            
            {/* Bouton Menu Mobile */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 md:p-3 text-white hover:text-yellow-400 focus:outline-none transition-all duration-300 rounded-full ${
                isMenuOpen ? 'bg-yellow-500 text-black' : 'hover:bg-gray-800'
              }`}
              aria-label="Menu"
              aria-expanded={isMenuOpen}
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block w-5 h-0.5 bg-current transform transition duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : 'mb-1.5'}`}></span>
                <span className={`block w-5 h-0.5 bg-current transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'mb-1.5'}`}></span>
                <span className={`block w-5 h-0.5 bg-current transform transition duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </nav>

        {/* Menu Mobile */}
        <div 
          className={`lg:hidden transition-all duration-300 overflow-hidden bg-black/95 backdrop-blur-md shadow-lg ${
            isMenuOpen ? 'max-h-screen py-4 mt-2 rounded-xl' : 'max-h-0 py-0 mt-0 opacity-0'
          }`}
          style={{
            boxShadow: isMenuOpen ? '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' : 'none'
          }}
        >
          <div className="flex flex-col space-y-4 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => {
                  setIsMenuOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`py-3 px-4 text-base font-medium rounded-lg transition-colors duration-200 flex items-center ${
                  location.pathname === link.to
                    ? 'bg-yellow-500/10 text-yellow-400 font-semibold border-l-4 border-yellow-500'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {link.text}
                <i className="fas fa-chevron-right ml-auto text-sm opacity-70"></i>
              </Link>
            ))}
            
            <div className="pt-2">
              <a 
                href="tel:0559520397" 
                className="flex items-center justify-center w-full py-3 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition-colors duration-300"
              >
                <i className="fas fa-phone-alt mr-2"></i>
                Appeler le 05 59 52 03 97
              </a>
              
              <div className="mt-3 text-center text-sm text-gray-400">
                <p>Ouvert du lundi au samedi</p>
                <p className="text-yellow-400 font-medium">9h - 12h / 14h - 19h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
