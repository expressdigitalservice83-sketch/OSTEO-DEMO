'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Servizi() {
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

    const section = document.getElementById('servizi');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const servizi = [
    {
      icon: 'ri-hand-heart-line',
      title: 'Trattamenti Osteopatici',
      description: 'Terapie manuali personalizzate per il riequilibrio del sistema muscolo-scheletrico, viscerale e cranio-sacrale.',
      features: ['Valutazione completa', 'Tecniche manuali dolci', 'Approccio globale', 'Trattamento personalizzato'],
      price: 'A partire da €70'
    },
    {
      icon: 'ri-body-scan-line',
      title: 'Postura e Riabilitazione',
      description: 'Correzione dei disturbi posturali e programmi di riabilitazione per il recupero funzionale ottimale.',
      features: ['Analisi posturale', 'Esercizi specifici', 'Rieducazione motoria', 'Follow-up personalizzato'],
      price: 'A partire da €60'
    },
    {
      icon: 'ri-shield-heart-line',
      title: 'Prevenzione e Benessere',
      description: 'Programmi di prevenzione e mantenimento del benessere psico-fisico per una vita più sana.',
      features: ['Check-up preventivi', 'Consigli personalizzati', 'Educazione sanitaria', 'Supporto continuativo'],
      price: 'A partire da €50'
    }
  ];

  return (
    <section id="servizi" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            I Nostri Servizi
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Offriamo una gamma completa di trattamenti osteopatici personalizzati per il tuo benessere
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {servizi.map((servizio, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-slate-100 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className={`${servizio.icon} text-white text-2xl`}></i>
              </div>
              
              <h3 className="text-2xl font-serif text-gray-800 text-center mb-4">
                {servizio.title}
              </h3>
              
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                {servizio.description}
              </p>
              
              <ul className="space-y-3 mb-6">
                {servizio.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-check-line text-teal-600 text-sm"></i>
                    </div>
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="text-center">
                <div className="text-lg font-semibold text-teal-600 mb-4">{servizio.price}</div>
                <Link
                  href="/prenota"
                  className="block w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap text-center"
                >
                  Prenota Ora
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-serif text-gray-800 mb-4">
              Prima Visita Gratuita
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Prenota una consulenza iniziale gratuita per valutare le tue necessità e definire il percorso terapeutico più adatto
            </p>
            <Link
              href="/prenota"
              className="inline-block bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all whitespace-nowrap"
            >
              Prenota Consulenza Gratuita
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}