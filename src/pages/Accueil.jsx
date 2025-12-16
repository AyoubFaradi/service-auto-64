import { Link } from 'react-router-dom';

export default function Accueil() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-cover bg-center" 
               style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}>
        <div className="container mx-auto px-6 text-center text-white">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="text-yellow-400">Service</span> <span className="text-white">Auto 64</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8">Votre partenaire de confiance pour tous vos besoins automobiles</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/services" className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
              Voir nos services
            </Link>
            <Link to="/contact" className="bg-transparent hover:bg-white text-white hover:text-yellow-800 font-semibold py-3 px-8 border-2 border-white rounded-full transition duration-300 transform hover:scale-105">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <span className="text-yellow-500 font-semibold text-base sm:text-lg">Nos Services</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 sm:mt-4 mb-4 sm:mb-6">
              <span className="block sm:inline">Des Solutions Complètes</span>{' '}
              <span className="text-yellow-500">Pour Votre Véhicule</span>
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {/* Service 1 - Vente, Achat & Reprise */}
            <div className="group bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-50 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-yellow-100 transition-colors duration-300">
                <i className="fas fa-exchange-alt text-2xl sm:text-3xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-3 sm:mb-4">Vente • Achat • Reprise</h3>
              <p className="text-gray-600 text-center text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Service complet pour votre véhicule : vente de véhicules d'occasion contrôlés, achat de véhicules en l'état et reprise avec estimation gratuite.
              </p>
              <div className="text-center">
                <Link to="/contact" className="inline-flex items-center text-yellow-600 font-semibold text-base sm:text-lg group-hover:text-yellow-700 transition-colors">
                  Nous contacter
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 ml-1 sm:ml-2 transform group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Service 2 - Mécanique Générale */}
            <div className="group bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-50 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-yellow-100 transition-colors duration-300">
                <i className="fas fa-tools text-2xl sm:text-3xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-3 sm:mb-4">Mécanique Générale</h3>
              <p className="text-gray-600 text-center text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Des prestations complètes pour l'entretien et la réparation de votre véhicule, réalisées par nos experts qualifiés avec des pièces de qualité.
              </p>
              <div className="text-center">
                <Link to="/services" className="inline-flex items-center text-yellow-600 font-semibold text-base sm:text-lg group-hover:text-yellow-700 transition-colors">
                  En savoir plus
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 ml-1 sm:ml-2 transform group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Présentation GARAGE SERVICE AUTO 64 */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          {/* En-tête */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Bienvenue chez <span className="text-yellow-500">SERVICE AUTO 64</span>
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-yellow-500 mx-auto mb-6 md:mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Confiez votre véhicule à un garage professionnel, fiable et réactif.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4">
              Chez GARAGE SERVICE AUTO 64, nous prenons en charge tous types de véhicules avec une approche basée sur la qualité, la sécurité et la performance.
            </p>
          </div>

          {/* Section Pourquoi nous choisir */}
          <div className="bg-yellow-50 rounded-xl p-6 sm:p-8 md:p-12 mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8 text-gray-900">
              Pourquoi nous choisir ?
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {[
                "Diagnostic rapide et précis",
                "Respect des normes constructeur",
                "Transparence et conseils personnalisés",
                "Interventions fiables et sécurisées",
                "Service rapide sur rendez-vous"
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-yellow-100 p-1 rounded-full mr-3 mt-1">
                    <i className="fas fa-check text-yellow-600 text-sm"></i>
                  </div>
                  <p className="text-gray-700 text-base sm:text-lg">{item}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-gray-700 italic mt-6 md:mt-8 text-sm sm:text-base">
              Votre satisfaction et votre sécurité sont au cœur de notre engagement.
            </p>
          </div>

          {/* Section Expertise */}
          <div className="mb-12 md:mb-16 px-4">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-4 md:mb-6 text-gray-900">
              Une expertise au service de votre véhicule
            </h3>
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-gray-600 text-center max-w-4xl mx-auto">
                Qu'il s'agisse d'un entretien régulier, d'une réparation mécanique ou d'un diagnostic électronique, notre garage vous accompagne à chaque étape pour assurer la longévité et les performances de votre voiture.
              </p>
              <p className="text-base sm:text-lg text-gray-600 text-center max-w-4xl mx-auto">
                Nous travaillons avec rigueur, professionnalisme et passion pour l'automobile.
              </p>
            </div>
          </div>

          {/* Section Confiance */}
          <div className="bg-yellow-50 rounded-xl p-6 sm:p-8 md:p-12 text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">
              Un garage de confiance, proche de vous
            </h3>
            <p className="text-base sm:text-lg text-gray-700 mb-6 md:mb-8 max-w-3xl mx-auto">
              Chez SERVICE AUTO 64, chaque véhicule est traité avec soin. Nous privilégions une relation de confiance, des explications claires et un service adapté à vos besoins réels.
            </p>
            
            <div className="bg-white inline-block px-6 py-4 sm:px-8 sm:py-6 rounded-lg shadow-md">
              <h4 className="text-xl sm:text-2xl font-bold text-yellow-600 mb-2">SERVICE AUTO 64</h4>
              <p className="text-gray-700 font-medium">Expertise • Sécurité • Performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bouton de téléphone fixe */}
      <a 
        href="tel:0559520397" 
        className="fixed bottom-6 right-6 bg-yellow-500 hover:bg-yellow-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-50 transition-all duration-300 hover:scale-110"
        aria-label="Appeler le 05 59 52 03 97"
      >
        <i className="fas fa-phone-alt text-2xl"></i>
      </a>
    </div>
  );
}