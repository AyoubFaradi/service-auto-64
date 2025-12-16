import { Link } from 'react-router-dom';

export default function APropos() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-32 bg-cover bg-center overflow-hidden" 
               style={{ backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url(https://images.unsplash.com/photo-1583121274602-3e2820c6988f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}>
        <div className="container mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Qui sommes-nous ?</h1>
          <p className="text-xl max-w-3xl mx-auto">Découvrez l'histoire et les valeurs qui nous animent depuis plus de 10 ans</p>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
                <h2 className="text-4xl font-bold mb-8 text-gray-900 relative">
                  Notre Histoire
                  <span className="absolute bottom-0 left-0 w-20 h-1 bg-yellow-500 rounded-full"></span>
                </h2>
              </div>
              
              <div className="space-y-6 text-gray-700">
                <div className="relative pl-6 border-l-2 border-yellow-400">
                  <div className="absolute left-0 top-0 w-0.5 h-full bg-gradient-to-b from-yellow-400 to-transparent"></div>
                  <p className="mb-6">
                    <span className="font-semibold text-gray-900">Depuis 2013</span>, Service Auto 64 accompagne ses clients avec un engagement clair : offrir des services automobiles fiables, transparents et durables. Spécialisés dans la vente de véhicules d'occasion et la réparation automobile, nous avons bâti notre réputation sur la qualité de nos prestations, le respect de nos engagements et la satisfaction de notre clientèle.
                  </p>
                  
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-600">
                        <i className="fas fa-check"></i>
                      </div>
                    </div>
                    <p>
                      Chaque véhicule proposé à la vente fait l'objet d'un <span className="font-medium">contrôle rigoureux</span> et d'une préparation minutieuse pour garantir sécurité, performance et conformité aux normes en vigueur.
                    </p>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-600">
                        <i className="fas fa-tools"></i>
                      </div>
                    </div>
                    <p>
                      Nos interventions en atelier sont réalisées par une équipe de <span className="font-medium">techniciens qualifiés</span>, régulièrement formés aux dernières technologies automobiles pour répondre aux exigences des véhicules modernes.
                    </p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4 text-yellow-500">
                      <i className="fas fa-star"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 mb-2">Notre engagement</p>
                      <p className="text-gray-600">
                        Nous accordons une importance particulière à la transparence : diagnostics clairs, devis détaillés, délais respectés et conseils personnalisés. Chaque client est accompagné avant, pendant et après l'intervention, avec un service garanti et un suivi attentif.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <img 
                  src="/images/a propos.jpg" 
                  alt="Notre atelier Service Auto 64" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">Notre objectif</h3>
                  <p className="text-yellow-200">Instaurer une relation de confiance durable avec chaque client.</p>
                </div>
              </div>
              
              <div className="hidden lg:block absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-400 rounded-full -z-10 opacity-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 text-sm font-semibold text-yellow-600 bg-yellow-100 rounded-full mb-4">Nos Valeurs</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ce qui nous guide au quotidien</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Confiance",
                description: "Nous établissons des relations de confiance durables grâce à notre transparence, notre intégrité et notre professionnalisme à chaque interaction.",
                icon: "shield-alt",
                color: "blue"
              },
              {
                title: "Qualité",
                description: "Chaque véhicule est minutieusement inspecté et chaque réparation est réalisée avec des pièces de qualité pour une durabilité optimale.",
                icon: "medal",
                color: "yellow"
              },
              {
                title: "Service",
                description: "Votre satisfaction est notre priorité. Nous nous engageons à vous offrir un service personnalisé, réactif et à l'écoute de vos besoins.",
                icon: "hand-holding-heart",
                color: "red"
              }
            ].map((value, index) => (
              <div 
                key={index} 
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-yellow-100"
              >
                <div className={`w-16 h-16 rounded-2xl bg-${value.color}-50 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`fas fa-${value.icon} text-2xl text-${value.color}-500`}></i>
                </div>
                <h3 className="text-xl font-bold text-center text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 text-center">{value.description}</p>
                <div className="mt-6 text-center">
                  <span className="inline-block w-8 h-1 bg-yellow-400 rounded-full group-hover:w-12 transition-all duration-300"></span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-yellow-50 border border-yellow-100 rounded-2xl p-8 md:p-10 text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre promesse</h3>
              <p className="text-gray-700 mb-6">
                Chez Service Auto 64, nous nous engageons à vous fournir une expérience client exceptionnelle, de votre première visite jusqu'à l'achèvement de nos services. Votre satisfaction est au cœur de notre démarche.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="px-4 py-2 bg-white text-sm font-medium text-gray-700 rounded-full shadow-sm border border-gray-200">
                  <i className="fas fa-check-circle text-yellow-500 mr-2"></i> 100% satisfait ou remboursé
                </span>
                <span className="px-4 py-2 bg-white text-sm font-medium text-gray-700 rounded-full shadow-sm border border-gray-200">
                  <i className="fas fa-shield-alt text-yellow-500 mr-2"></i> Garantie 12 mois minimum
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Réalisations */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 text-sm font-semibold text-yellow-600 bg-yellow-100 rounded-full mb-4">Notre Impact</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Des chiffres qui parlent d'eux-mêmes</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Une expérience et une expertise au service de votre satisfaction</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[ 
              { 
                number: "10+", 
                title: "Années d'expérience", 
                icon: "award",
                description: "Plus d'une décennie à servir nos clients avec excellence et professionnalisme."
              },
              { 
                number: "5000+", 
                title: "Clients satisfaits", 
                icon: "smile",
                description: "Des milliers de personnes nous ont fait confiance pour leur projet automobile."
              },
              { 
                number: "100%", 
                title: "Engagement qualité", 
                icon: "check-circle",
                description: "Chaque intervention est réalisée avec le plus grand soin et professionnalisme."
              },
            ].map((item, index) => (
              <div 
                key={index} 
                className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-20 h-20 bg-yellow-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-100 transition-colors duration-300">
                  <i className={`fas fa-${item.icon} text-3xl text-yellow-500`}></i>
                </div>
                <h3 className="text-4xl font-bold text-center text-gray-900 mb-2">{item.number}</h3>
                <h4 className="text-xl font-semibold text-center text-gray-800 mb-3">{item.title}</h4>
                <p className="text-gray-600 text-center text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl p-8 md:p-12 text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white rounded-full"></div>
            </div>
            <div className="relative max-w-5xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Notre expertise à votre service</h3>
                <div className="w-16 h-1 bg-white/50 mx-auto mb-6"></div>
                <p className="text-lg text-white/90 max-w-3xl mx-auto">
                  Forts de notre expérience, nous mettons tout en œuvre pour vous proposer des véhicules de qualité et un service après-vente irréprochable.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                {[
                  { icon: 'car', title: 'Véhicules contrôlés', description: 'Inspection complète avant mise en vente' },
                  { icon: 'shield-alt', title: 'Garanties incluses', description: 'Sécurité et tranquillité d\'esprit' },
                  { icon: 'hand-holding-usd', title: 'Financement', description: 'Solutions adaptées à votre budget' }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/20 transition-colors duration-300">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                      <i className={`fas fa-${item.icon} text-xl text-white`}></i>
                    </div>
                    <h4 className="text-lg font-semibold text-center mb-2">{item.title}</h4>
                    <p className="text-white/80 text-sm text-center">{item.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center justify-center bg-black hover:bg-gray-900 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-black/20"
                >
                  <span>Parler à un expert</span>
                  <i className="fas fa-arrow-right ml-3"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/40 via-yellow-600/20 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-6 py-2 bg-yellow-500/20 backdrop-blur-sm rounded-full mb-6 border border-yellow-400/30">
              <span className="text-yellow-400 font-medium">Service Auto 64</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Prêt à vivre l'expérience <span className="text-yellow-400">Service Auto 64</span> ?
            </h2>
            <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              Notre équipe d'experts est prête à vous accompagner dans votre projet automobile, du choix du véhicule à l'entretien régulier.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            </div>
            
            <div className="inline-flex items-center bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 shadow-lg">
              <div className="flex -space-x-3 mr-4">
                {[1, 2, 3].map((i) => (
                  <div 
                    key={i} 
                    className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden"
                  >
                    <img 
                      src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${i}0.jpg`} 
                      alt={`Client satisfait ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                  <span className="ml-2 text-sm font-medium text-white">5.0</span>
                </div>
                <p className="text-sm text-gray-300">Rejoignez nos <span className="font-semibold text-yellow-400">5000+ clients</span> satisfaits</p>
              </div>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {[
                { icon: 'shield-alt', text: 'Garantie incluse' },
                { icon: 'euro-sign', text: 'Meilleur prix garanti' },
                { icon: 'headset', text: 'Support réactif' }
              ].map((item, i) => (
                <div key={i} className="flex items-center text-sm text-gray-300 bg-white/5 px-4 py-2 rounded-full">
                  <i className={`fas fa-${item.icon} text-yellow-400 mr-2`}></i>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
