
'use client';

import { useState, useEffect } from 'react';

export default function Testimonianze() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonianza, setActiveTestimonianza] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('testimonianze');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonianza((prev) => (prev + 1) % testimonianze.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const testimonianze = [
    {
      nome: 'Gianni Ramella',
      eta: '48 anni',
      professione: 'Architetto',
      testimonianza: 'Dopo anni di dolori lombari causati dalle lunghe ore al computer, finalmente ho trovato sollievo grazie ai trattamenti osteopatici. Il professionista mi ha aiutato a comprendere le cause del problema e a risolverle definitivamente. Ora lavoro senza dolore.',
      valutazione: 5,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20a%20friendly%20middle-aged%20Italian%20architect%20with%20graying%20hair%2C%20warm%20smile%2C%20wearing%20casual%20business%20attire%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20high%20quality%20headshot&width=120&height=120&seq=testimonianza-gianni&orientation=squarish'
    },
    {
      nome: 'Luca Gelso',
      eta: '32 anni', 
      professione: 'Ingegnere',
      testimonianza: 'Le tensioni cervicali e il mal di testa costante stavano rovinando la mia vita lavorativa. Con il percorso terapeutico personalizzato ho risolto completamente i problemi posturali. Ora mi sento rinato e molto più produttivo al lavoro.',
      valutazione: 5,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20a%20young%20Italian%20engineer%20with%20dark%20hair%2C%20confident%20expression%2C%20wearing%20modern%20casual%20clothing%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20high%20quality%20headshot&width=120&height=120&seq=testimonianza-luca&orientation=squarish'
    },
    {
      nome: 'Anna Zegna',
      eta: '39 anni',
      professione: 'Insegnante',
      testimonianza: 'I dolori alla schiena mi impedivano di svolgere serenamente il mio lavoro con i bambini. Grazie al trattamento osteopatico ho ritrovato mobilità e benessere. Il mio approccio è stato davvero professionale e attento alle mie esigenze specifiche.',
      valutazione: 5,
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20an%20elegant%20Italian%20teacher%20woman%20with%20brown%20hair%2C%20kind%20smile%2C%20wearing%20professional%20attire%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20high%20quality%20headshot&width=120&height=120&seq=testimonianza-anna&orientation=squarish'
    }
  ];

  return (
    <section id="testimonianze" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            Testimonianze dei Clienti
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La soddisfazione dei nostri pazienti è la nostra più grande ricompensa
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeTestimonianza * 100}%)` }}
            >
              {testimonianze.map((testimonianza, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className={`bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 lg:p-12 border border-slate-100 transform transition-all duration-700 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}>
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                      <div className="flex-shrink-0">
                        <img
                          src={testimonianza.avatar}
                          alt={testimonianza.nome}
                          className="w-32 h-32 rounded-full object-cover object-top shadow-lg border-4 border-white"
                        />
                      </div>
                      
                      <div className="flex-1 text-center lg:text-left">
                        <div className="flex justify-center lg:justify-start mb-4">
                          {[...Array(testimonianza.valutazione)].map((_, i) => (
                            <div key={i} className="w-6 h-6 flex items-center justify-center">
                              <i className="ri-star-fill text-yellow-400 text-lg"></i>
                            </div>
                          ))}
                        </div>
                        
                        <blockquote className="text-lg lg:text-xl text-gray-700 italic leading-relaxed mb-6">
                          "{testimonianza.testimonianza}"
                        </blockquote>
                        
                        <div>
                          <h4 className="text-xl font-semibold text-gray-800">
                            {testimonianza.nome}
                          </h4>
                          <p className="text-gray-600">
                            {testimonianza.eta} • {testimonianza.professione}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 gap-3">
            {testimonianze.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonianza(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeTestimonianza ? 'bg-teal-600 w-8' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        <div className={`mt-16 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl lg:text-3xl font-serif mb-4">
              Anche tu puoi ritrovare il benessere
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Unisciti ai nostri pazienti soddisfatti e inizia il tuo percorso verso una vita senza dolore
            </p>
            <button 
              onClick={() => window.location.href = '/prenota'}
              className="bg-white text-teal-600 hover:bg-gray-50 px-8 py-4 rounded-lg text-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Prenota la Tua Visita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}