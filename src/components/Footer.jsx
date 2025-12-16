import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { to: "/", text: "Accueil" },
    { to: "/services", text: "Nos services" },
    { to: "/a-propos", text: "À propos" },
    { to: "/contact", text: "Contact" }
  ];

  const contactInfo = [
    { 
      icon: "fas fa-map-marker-alt", 
      text: "50 Boulevard du BAB, 64100 Bayonne, France" 
    },
    { 
      icon: "fas fa-phone-alt", 
      text: "05 59 52 03 97",
      description: "Appelez-nous pour un devis rapide"
    },
    { 
      icon: "fas fa-envelope", 
      text: "servicesautos40@gmail.com",
      description: "Réponse sous 24h ouvrées"
    },
    { 
      icon: "far fa-clock", 
      text: "Lun-Ven: 9h-12h | 14h-19h" 
    }
  ];

  const socialLinks = [
    { icon: "fab fa-facebook-f", url: "#" },
    { icon: "fab fa-twitter", url: "#" },
    { icon: "fab fa-instagram", url: "#" },
    { icon: "fab fa-linkedin-in", url: "#" },
    { icon: "fab fa-youtube", url: "#" },
  ];

  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo et description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                <img 
                  src="/Service.svg" 
                  alt="Logo Service Auto 64" 
                  className="w-full h-full"
                />
              </div>
              <span className="text-2xl font-extrabold">
                <span className="text-yellow-400">Service</span> <span className="text-white">Auto 64</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Votre partenaire de confiance pour l'entretien et la réparation automobile à Bayonne et ses environs.
              Professionnalisme et qualité à votre service depuis plus de 10 ans.
            </p>
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-yellow-500 hover:text-black flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={`Suivez-nous sur ${social.icon.includes('facebook') ? 'Facebook' : 
                    social.icon.includes('twitter') ? 'Twitter' : 
                    social.icon.includes('instagram') ? 'Instagram' : 
                    social.icon.includes('linkedin') ? 'LinkedIn' : 'YouTube'}`}
                >
                  <i className={`${social.icon} text-sm ${social.icon.includes('youtube') ? 'text-white' : 'text-yellow-400'} group-hover:text-black`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 pb-2 border-b border-gray-800">Liens rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 transform group-hover:scale-150 transition-transform duration-300"></span>
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 pb-2 border-b border-gray-800">Horaires d'ouverture</h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm py-1 border-b border-gray-800">
                <span className="text-gray-400">Lundi - Vendredi</span>
                <span className="text-white font-medium">9h - 12h | 14h - 19h</span>
              </li>
              <li className="flex justify-between text-sm py-1 border-b border-gray-800">
                <span className="text-gray-400">Samedi</span>
                <span className="text-white font-medium">9h - 18h</span>
              </li>
              <li className="flex justify-between text-sm py-1">
                <span className="text-gray-400">Dimanche</span>
                <span className="text-gray-500">Fermé</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 pb-2 border-b border-gray-800">Contactez-nous</h4>
            <ul className="space-y-4">
                {contactInfo.map((info, index) => (
                  <li key={index} className="flex items-start space-x-3 group mb-4">
                    <div className="w-9 h-9 rounded-xl bg-gray-800 group-hover:bg-yellow-500 group-hover:text-black flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                      <i className={`${info.icon} text-yellow-500 group-hover:text-black text-sm`}></i>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 group-hover:text-white transition-colors duration-300">{info.text}</p>
                      {info.description && (
                        <p className="text-xs text-gray-500 mt-1">{info.description}</p>
                      )}
                    </div>
                  </li>
                ))}
            </ul>
            
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <p className="text-sm text-gray-500 text-center">
            &copy; {currentYear} <span className="text-yellow-400">Service</span> <span className="text-white">Auto 64</span>. Tous droits réservés.
          </p>
          {/* Liens de pied de page supprimés */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
