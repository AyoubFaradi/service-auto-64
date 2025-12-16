import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTools, FaShieldAlt, FaTachometerAlt, FaCouch, FaBolt, FaCarAlt, FaStar, FaCheck, FaArrowRight } from 'react-icons/fa';

// Tableau des services par catégorie
const servicesData = [
  {
    id: 1,
    title: "MÉCANIQUE",
    icon: <FaTools className="text-3xl" />,
    services: [
      "Diagnostic moteur",
      "Distribution & embrayage",
      "Boîte de vitesses",
      "Vidange & entretien"
    ]
  },
  {
    id: 2,
    title: "SÉCURITÉ",
    icon: <FaShieldAlt className="text-3xl" />,
    services: [
      "Freinage",
      "Suspension",
      "Direction",
      "Contrôle technique"
    ]
  },
  {
    id: 3,
    title: "PERFORMANCE",
    icon: <FaTachometerAlt className="text-3xl" />,
    services: [
      "Électronique moteur",
      "Injecteurs • Turbo • EGR",
      "Optimisation moteur",
      "Contrôle pollution"
    ]
  },
  {
    id: 4,
    title: "CONFORT",
    icon: <FaCouch className="text-3xl" />,
    services: [
      "Climatisation",
      "Chauffage",
      "Filtre habitacle",
      "Confort de conduite"
    ]
  },
  {
    id: 5,
    title: "ÉLECTRICITÉ",
    icon: <FaBolt className="text-3xl" />,
    services: [
      "Diagnostic électronique",
      "Batterie • Alternateur",
      "Démarreur",
      "Capteurs & voyants"
    ]
  },
  {
    id: 6,
    title: "PNEUS",
    icon: <FaCarAlt className="text-3xl" />,
    services: [
      "Montage & équilibrage",
      "Géométrie",
      "Réparation",
      "Usure & pression"
    ]
  },
  {
    id: 7,
    title: "PREMIUM",
    icon: <FaStar className="text-3xl" />,
    services: [
      "Diagnostic complet",
      "Entretien constructeur",
      "Prépa CT",
      "Service rapide RDV"
    ]
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="pt-16 bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-cover bg-center bg-fixed" 
               style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url(https://images.unsplash.com/photo-1608506876688-f0fda0f4a37f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 animate-fade-in">Nos Services d'Expertise</h1>
          <div className="w-32 h-1.5 bg-yellow-400 mx-auto mb-8"></div>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">Découvrez l'ensemble de nos services professionnels pour l'entretien, la réparation et l'optimisation de votre véhicule</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wider text-yellow-500 bg-yellow-50 rounded-full">NOS EXPERTISES</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Des Services Haut de Gamme</h2>
            <div className="w-16 h-1 bg-yellow-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Notre équipe d'experts qualifiés met tout en œuvre pour offrir à votre véhicule les meilleurs soins et la plus haute qualité de service.</p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((category) => (
              <div 
                key={category.id}
                className={`group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl border-t-4 ${
                  activeTab === category.id ? 'border-yellow-400' : 'border-gray-100'
                } hover:border-yellow-400`}
                onMouseEnter={() => setActiveTab(category.id)}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-yellow-50 text-yellow-500 text-3xl mr-4 transform transition-all duration-300 group-hover:rotate-12 group-hover:bg-yellow-100 group-hover:scale-110">
                      {category.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.services.map((service, index) => (
                      <li key={index} className="flex items-start group-hover:translate-x-1 transition-all duration-300 hover:text-yellow-500">
                        <FaCheck className="flex-shrink-0 h-5 w-5 text-yellow-400 mr-3 mt-0.5 group-hover:scale-110" />
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">POURQUOI NOUS CHOISIR</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">L'Excellence Automobile à Votre Service</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Découvrez ce qui fait de Service Auto 64 le partenaire de confiance pour l'entretien et la réparation de votre véhicule.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-3xl mb-6 transform transition-transform duration-300 group-hover:rotate-12">
                🏆
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expertise Certifiée</h3>
              <p className="text-gray-600">Notre équipe de professionnels qualifiés et certifiés assure des prestations de qualité supérieure pour votre véhicule.</p>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <a href="/a-propos" className="text-blue-600 font-medium hover:text-blue-800 transition-colors flex items-center">
                  En savoir plus
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="group p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-3xl mb-6 transform transition-transform duration-300 group-hover:rotate-12">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Service Rapide</h3>
              <p className="text-gray-600">Des interventions efficaces et rapides pour minimiser votre temps d'immobilisation et vous permettre de reprendre la route rapidement.</p>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <a href="/contact" className="text-blue-600 font-medium hover:text-blue-800 transition-colors flex items-center">
                  Prendre RDV
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="group p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-3xl mb-6 transform transition-transform duration-300 group-hover:rotate-12">
                💯
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Satisfaction Garantie</h3>
              <p className="text-gray-600">Votre satisfaction est notre priorité absolue. Nous nous engageons à vous fournir un service personnalisé et de qualité à chaque visite.</p>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <a href="/avis" className="text-blue-600 font-medium hover:text-blue-800 transition-colors flex items-center">
                  Voir les avis
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
