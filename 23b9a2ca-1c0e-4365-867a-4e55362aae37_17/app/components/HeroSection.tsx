'use client';

import { useState } from 'react';
import ModuloPrenotazione from './ModuloPrenotazione';

export default function HeroSection() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-teal-600 via-blue-700 to-emerald-800 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20osteopath%20doctor%20working%20with%20patient%20during%20treatment%20session%2C%20hands-on%20manual%20therapy%20in%20modern%20medical%20clinic%2C%20healthcare%20professional%20performing%20spinal%20adjustment%20on%20treatment%20table%2C%20calm%20therapeutic%20environment%20with%20natural%20lighting%2C%20doctor-patient%20interaction%20during%20osteopathic%20treatment%2C%20medical%20consultation%20and%20physical%20therapy%20session&width=1200&height=800&seq=hero-osteopath-work&orientation=landscape')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="flex items-center justify-center">
            <div className="text-white max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm font-medium tracking-wide">Disponibile per Appuntamenti</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-serif mb-6 leading-tight tracking-tight">
                Il Tuo
                <span className="block text-transparent bg-gradient-to-r from-teal-300 to-blue-300 bg-clip-text font-bold">
                  Benessere
                </span>
                È Priorità
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed font-light tracking-wide max-w-3xl mx-auto">
                Trattamenti osteopatici personalizzati per ritrovare l'equilibrio naturale del tuo corpo. 
                Esperienza, competenza e cura in ogni sessione.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setShowBooking(true)}
                  className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-xl cursor-pointer whitespace-nowrap tracking-wide"
                >
                  Prenota Visita
                </button>
                <button className="border-2 border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all backdrop-blur-sm cursor-pointer whitespace-nowrap tracking-wide">
                  Scopri di Più
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBooking && (
        <ModuloPrenotazione onClose={() => setShowBooking(false)} />
      )}
    </>
  );
}