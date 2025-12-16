import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Création du lien mailto avec les données du formulaire
    const email = 'votre-email@serviceauto64.fr'; // Remplacez par votre adresse email
    const subject = encodeURIComponent(`[Contact Site] ${formData.subject || 'Nouveau message'}`);
    const body = encodeURIComponent(
      `Bonjour,\n\n` +
      `Je vous contacte via le formulaire de votre site internet.\n\n` +
      `Nom: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Téléphone: ${formData.phone || 'Non renseigné'}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `Cordialement,\n${formData.name}`
    );
    
    // Ouverture de l'application mail par défaut
    window.open(`mailto:${email}?subject=${subject}&body=${body}`);
    
    // Afficher le message de succès
    setIsSubmitted(true);
    
    // Réinitialiser le formulaire après l'envoi
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    
    // Réinitialiser le message de succès après 5 secondes
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-cover bg-center bg-fixed" 
               style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(https://images.unsplash.com/photo-1601588761811-2f76a36fbb37?q=80&w=2070&auto=format&fit=crop)' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/80"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">Contactez-nous</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">Notre équipe expérimentée est à votre écoute pour répondre à toutes vos questions et vous conseiller au mieux.</p>
          <div className="w-24 h-1.5 bg-blue-400 mx-auto mt-8 rounded-full"></div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">Prenez contact</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comment pouvons-nous vous aider ?</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>
          
          <div className="flex flex-col lg:flex-row -mx-4">
            {/* Contact Form */}
            <div className="w-full lg:w-2/3 px-4 mb-10 lg:mb-0">
              <div className="bg-white rounded-xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:shadow-2xl">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2"><span className="text-yellow-500">Envoyez</span>-nous un message</h2>
                <p className="text-gray-600 mb-8">Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.</p>
                
                {isSubmitted ? (
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r-lg" role="alert">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <i className="fas fa-check-circle text-green-500 text-xl"></i>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800">Message envoyé avec succès !</h3>
                        <div className="mt-2 text-sm text-green-700">
                          <p>Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.</p>
                        </div>
                        <div className="mt-4">
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div className="bg-green-600 h-1.5 rounded-full animate-progress"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom complet <span className="text-red-500">*</span></label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i className="fas fa-user text-gray-400"></i>
                          </div>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-black"
                            placeholder="Votre nom complet"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i className="fas fa-envelope text-gray-400"></i>
                          </div>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-black"
                            placeholder="votre@email.com"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Téléphone</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <i className="fas fa-phone-alt text-gray-400"></i>
                        </div>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-black"
                          placeholder="Votre numéro de téléphone"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Sujet <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <i className="fas fa-tag text-gray-400"></i>
                        </div>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                          required
                        >
                          <option value="">Sélectionnez un sujet</option>
                          <option value="Demande de devis">Demande de devis</option>
                          <option value="Rendez-vous">Prendre un rendez-vous</option>
                          <option value="Question technique">Question technique</option>
                          <option value="Autre">Autre demande</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pointer-events-none">
                          <i className="fas fa-chevron-down"></i>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">Votre message <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <div className="absolute top-3 left-3">
                          <i className="fas fa-comment-alt text-gray-400"></i>
                        </div>
                        <textarea
                          id="message"
                          name="message"
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-black"
                          placeholder="Décrivez-nous votre demande en détail..."
                          required
                        ></textarea>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-400 hover:to-yellow-300 text-black font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                      >
                        <span>Envoyer le message</span>
                        <i className="fas fa-paper-plane"></i>
                      </button>
                      <p className="text-xs text-gray-500 mt-2 text-center">* Champs obligatoires</p>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="w-full lg:w-1/3 px-4">
              <div className="sticky top-6 space-y-6">
                <div className="bg-white rounded-xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Nos coordonnées</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start group">
                      <div className="bg-blue-50 p-3 rounded-xl mr-4 group-hover:bg-blue-100 transition-colors duration-200">
                        <i className="fas fa-map-marker-alt text-blue-600 text-xl"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Adresse</h3>
                        <p className="text-gray-600 mt-1">50 Boulevard du BAB<br />64100 Bayonne, France</p>
                        <a 
                          href="https://www.google.com/maps/place/50+Bd+du+BAB,+64100+Bayonne/@43.4974975,-1.4909695,17z/data=!3m1!4b1!4m6!3m5!1s0xd51405c6d90d621:0x6c0d38d9c1f41324!8m2!3d43.4974936!4d-1.4883946!16s%2Fg%2F11rg639b4f?hl=fr&entry=ttu" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-blue-600 hover:text-blue-800 mt-2 text-sm font-medium transition-colors"
                        >
                          <i className="fas fa-directions mr-1"></i> Voir sur la carte
                        </a>
                      </div>
                    </div>
                    
                    <div className="h-px bg-gray-100 my-2"></div>
                    
                    <div className="flex items-start group">
                      <div className="bg-blue-50 p-3 rounded-xl mr-4 group-hover:bg-blue-100 transition-colors duration-200">
                        <i className="fas fa-phone-alt text-blue-600 text-xl"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Téléphone</h3>
                        <a 
                          href="tel:0559520397" 
                          className="text-gray-700 hover:text-blue-600 text-lg font-medium mt-1 block transition-colors"
                        >
                          05 59 52 03 97
                        </a>
                        <p className="text-sm text-gray-500 mt-1">Appelez-nous pour un devis rapide</p>
                      </div>
                    </div>
                    
                    <div className="h-px bg-gray-100 my-2"></div>
                    
                    <div className="flex items-start group">
                      <div className="bg-blue-50 p-3 rounded-xl mr-4 group-hover:bg-blue-100 transition-colors duration-200">
                        <i className="fas fa-envelope text-blue-600 text-xl"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Email</h3>
                        <a 
                          href="mailto:servicesautos40@gmail.com" 
                          className="text-gray-700 hover:text-blue-600 text-sm font-medium mt-1 block transition-colors break-all"
                        >
                          servicesautos40@gmail.com
                        </a>
                        <p className="text-sm text-gray-500 mt-1">Réponse sous 24h ouvrées</p>
                      </div>
                    </div>
                    
                    <div className="h-px bg-gray-100 my-2"></div>
                    
                    <div className="flex items-start">
                      <div className="bg-blue-50 p-3 rounded-xl mr-4">
                        <i className="fas fa-clock text-blue-600 text-xl"></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">Horaires d'ouverture</h3>
                        <ul className="space-y-2">
                          <li className="flex justify-between text-sm">
                            <span className="text-gray-600">Lundi - Vendredi</span>
                            <span className="font-medium text-gray-800">9h - 12h | 14h - 19h</span>
                          </li>
                          <li className="flex justify-between text-sm">
                            <span className="text-gray-600">Samedi</span>
                            <span className="font-medium text-gray-800">9h - 18h</span>
                          </li>
                          <li className="flex justify-between text-sm">
                            <span className="text-gray-600">Dimanche</span>
                            <span className="font-medium text-gray-500">Fermé</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-xl p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4">Suivez-nous</h3>
                  <p className="text-gray-600 text-sm mb-4">Restez connecté avec nous sur les réseaux sociaux pour les dernières actualités et promotions.</p>
                  <div className="flex space-x-3">
                    <a 
                      href="https://www.facebook.com/profile.php?id=61558836058365" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-600 flex items-center justify-center transition-colors duration-200"
                      aria-label="Facebook"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a 
                      href="https://www.instagram.com/servicesautos40" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-10 h-10 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-600 flex items-center justify-center transition-colors duration-200"
                      aria-label="Instagram"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                    <a 
                      href="https://www.tiktok.com/@servicesautos40" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-900 flex items-center justify-center transition-colors duration-200"
                      aria-label="TikTok"
                    >
                      <i className="fab fa-tiktok"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="relative h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-blue-800/30 z-10"></div>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2901.455123456789!2d-1.4909695!3d43.4974975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd51405c6d90d621%3A0x6c0d38d9c1f41324!2s50%20Bd%20du%20BAB%2C%2064100%20Bayonne!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
          width="100%" 
          height="100%" 
          style={{border:0}} 
          allowFullScreen 
          loading="lazy"
          title="Service Auto 64 - 50 Bd du BAB, 64100 Bayonne"
          referrerPolicy="no-referrer-when-downgrade"
          className="scale-100 hover:scale-105 transition-transform duration-10000 ease-in-out"
        ></iframe>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent py-8 z-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Nous trouver facilement</h3>
              <p className="text-blue-100 max-w-2xl mx-auto">
                Situé au cœur de Bayonne, notre garage est facilement accessible depuis l'autoroute A63. Parking client disponible sur place.
              </p>
              <a 
                href="https://www.google.com/maps/dir//50+Boulevard+du+BAB,+64100+Bayonne/@43.4974975,-1.4909695,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd51405c6d90d621:0x6c0d38d9c1f41324!2m2!1d-1.4883946!2d43.4974936?entry=ttu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center mt-6 bg-white text-blue-700 hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <i className="fas fa-directions mr-2"></i> Itinéraire
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}