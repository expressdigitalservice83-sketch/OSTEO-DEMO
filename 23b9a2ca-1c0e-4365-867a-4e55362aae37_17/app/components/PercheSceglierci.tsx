'use client';

import { useState, useEffect } from 'react';

export default function PercheSceglierci() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('perche-sceglierci');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const puntiForza = [
    {
      icon: 'ri-award-line',
      title: 'Professionalità',
      description: 'Competenza e serietà nel trattamento osteopatico, con continui aggiornamenti e formazione per offrire sempre le migliori cure possibili.',
      bgColor: 'from-teal-500 to-teal-600'
    },
    {
      icon: 'ri-user-heart-line',
      title: 'Trattamenti Personalizzati',
      description: 'Ogni paziente è unico. Creiamo piani terapeutici specifici basati sulle esigenze individuali e sui problemi da risolvere.',
      bgColor: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'ri-time-line',
      title: 'Esperienza Consolidata',
      description: 'Anni di pratica clinica e migliaia di pazienti trattati con successo. La nostra esperienza è la tua garanzia di qualità.',
      bgColor: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <section id="perche-sceglierci" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            Perché Scegliere Noi
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La tua salute merita il meglio. Scopri cosa ci rende la scelta ideale per il tuo benessere
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {puntiForza.map((punto, index) => (
            <div
              key={index}
              className={`group transform transition-all duration-700 hover:scale-105 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full border border-slate-100">
                <div className={`w-20 h-20 bg-gradient-to-br ${punto.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300`}>
                  <i className={`${punto.icon} text-white text-3xl`}></i>
                </div>
                
                <h3 className="text-2xl font-serif text-gray-800 text-center mb-4 group-hover:text-teal-600 transition-colors">
                  {punto.title}
                </h3>
                
                <p className="text-gray-600 text-center leading-relaxed">
                  {punto.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto border border-slate-100">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-serif text-gray-800 mb-4">
                  Risultati Garantiti
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Il nostro approccio olistico e personalizzato ha aiutato centinaia di pazienti a ritrovare il benessere e migliorare la qualità della vita.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-teal-600">500+</div>
                    <div className="text-sm text-gray-500">Pazienti Soddisfatti</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">10+</div>
                    <div className="text-sm text-gray-500">Anni di Esperienza</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-indigo-600">98%</div>
                    <div className="text-sm text-gray-500">Tasso di Successo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}