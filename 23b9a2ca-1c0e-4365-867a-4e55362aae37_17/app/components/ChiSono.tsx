'use client';

import { useState, useEffect } from 'react';

export default function ChiSono() {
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

    const section = document.getElementById('chi-sono');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="chi-sono" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <h2 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
              Chi Sono
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Sono un osteopata con oltre 10 anni di esperienza nel campo della salute e del benessere. La mia formazione mi ha portato ad acquisire competenze approfondite nell'anatomia, fisiologia e nelle tecniche manuali osteopatiche.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Il mio approccio è centrato sulla persona, non solo sui sintomi. Credo fermamente che ogni individuo sia unico e meriti un trattamento personalizzato che tenga conto della sua storia, del suo stile di vita e dei suoi obiettivi di salute.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              La mia missione è aiutare i pazienti a raggiungere il loro massimo potenziale di salute attraverso un approccio olistico che combina competenza tecnica, empatia e attenzione ai dettagli.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-teal-600 mb-1">10+</div>
                <div className="text-sm text-gray-600">Anni di Esperienza</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-teal-600 mb-1">500+</div>
                <div className="text-sm text-gray-600">Pazienti Trattati</div>
              </div>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20osteopath%20performing%20manual%20therapy%20treatment%20on%20patient%20lying%20on%20treatment%20table%2C%20focused%20concentration%20during%20spinal%20manipulation%2C%20clean%20modern%20clinic%20environment%2C%20natural%20lighting%2C%20healthcare%20professional%20in%20white%20coat%20working%20with%20hands%20on%20patient%20back%2C%20therapeutic%20session%20in%20progress&width=600&height=700&seq=osteopath-work-1&orientation=portrait"
                alt="Osteopata al lavoro durante trattamento"
                className="w-full h-96 object-cover object-top rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-teal-600 text-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center">
                    <i className="ri-shield-check-line text-white text-xl"></i>
                  </div>
                  <div>
                    <div className="font-semibold">Certificato</div>
                    <div className="text-sm text-teal-100">Albo Professionale</div>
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
