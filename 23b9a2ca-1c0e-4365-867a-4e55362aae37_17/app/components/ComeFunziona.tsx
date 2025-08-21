'use client';

import { useState, useEffect } from 'react';

export default function ComeFunziona() {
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

    const section = document.getElementById('come-funziona');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      number: "1",
      title: "Prenota",
      description: "Prenota la tua visita online o telefonicamente in pochi semplici passi",
      icon: "ri-calendar-check-line",
      color: "from-teal-500 to-teal-600"
    },
    {
      number: "2", 
      title: "Visita",
      description: "Valutazione completa delle tue condizioni e anamnesi dettagliata",
      icon: "ri-stethoscope-line",
      color: "from-blue-500 to-blue-600"
    },
    {
      number: "3",
      title: "Trattamento", 
      description: "Tecniche manuali personalizzate per risolvere i tuoi problemi specifici",
      icon: "ri-hand-heart-line",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      number: "4",
      title: "Follow-up",
      description: "Monitoraggio dei progressi e consigli per mantenere i risultati",
      icon: "ri-line-chart-line",
      color: "from-emerald-500 to-emerald-600"
    }
  ];

  return (
    <section id="come-funziona" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            Come Funziona
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto tracking-wide">
            Il tuo percorso verso il benessere in 4 semplici passaggi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`group transform transition-all duration-700 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center h-full border border-slate-100 group-hover:border-teal-200">
                  <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${step.icon} text-white text-3xl`}></i>
                  </div>
                  
                  <div className="mb-4">
                    <div className={`inline-flex items-center justify-center w-8 h-8 bg-gradient-to-r ${step.color} text-white rounded-full font-bold text-lg mb-2`}>
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-serif text-gray-800 mb-4 group-hover:text-teal-600 transition-colors tracking-wide">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed tracking-wide">
                    {step.description}
                  </p>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-teal-300 to-blue-300 transform -translate-y-1/2 z-10"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto border border-slate-100">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center">
                <i className="ri-heart-pulse-line text-white text-xl"></i>
              </div>
              <h3 className="text-2xl font-serif text-gray-800 tracking-wide">
                Inizia Oggi il Tuo Percorso
              </h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed tracking-wide">
              Non aspettare che il problema peggiori. Prenota subito la tua prima visita e inizia a prenderti cura del tuo benessere.
            </p>
            <a
              href="/prenota"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all cursor-pointer whitespace-nowrap tracking-wide"
            >
              <i className="ri-calendar-check-line"></i>
              Prenota Ora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}