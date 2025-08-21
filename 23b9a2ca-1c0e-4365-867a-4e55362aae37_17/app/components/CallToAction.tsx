'use client';

import { useState } from 'react';
import ModuloPrenotazione from './ModuloPrenotazione';

export default function CallToAction() {
  const [showBookingModal, setShowBookingModal] = useState(false);

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-teal-600 via-teal-700 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=Abstract%20medical%20background%20with%20soft%20flowing%20lines%2C%20gentle%20waves%2C%20healing%20energy%20patterns%2C%20peaceful%20blue%20and%20teal%20gradient%2C%20minimalist%20wellness%20design%2C%20calming%20therapeutic%20atmosphere%2C%20subtle%20geometric%20shapes&width=1920&height=800&seq=cta-bg-1&orientation=landscape')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-serif text-white mb-6">
            Pronto a Iniziare il Tuo Percorso di Benessere?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Non aspettare che il dolore peggiori. Prenota oggi stesso la tua consulenza gratuita e scopri come l'osteopatia può migliorare la tua qualità di vita.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button
              onClick={() => setShowBookingModal(true)}
              className="bg-white text-teal-700 hover:bg-teal-50 px-10 py-4 rounded-lg text-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-lg"
            >
              Prenota una Visita
            </button>
            <a
              href="tel:+393331234567"
              className="border-2 border-white text-white hover:bg-white hover:text-teal-700 px-10 py-4 rounded-lg text-xl font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Chiama Ora
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-calendar-check-line text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Prenotazione Facile</h3>
              <p className="text-teal-100 text-sm">Prenota online o telefonicamente in pochi minuti</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-time-line text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Orari Flessibili</h3>
              <p className="text-teal-100 text-sm">Appuntamenti anche in orari serali e weekend</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-line text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Prima Visita Gratuita</h3>
              <p className="text-teal-100 text-sm">Valutazione iniziale senza alcun costo</p>
            </div>
          </div>
        </div>
      </section>

      {showBookingModal && (
        <ModuloPrenotazione onClose={() => setShowBookingModal(false)} />
      )}
    </>
  );
}