'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-serif mb-6">
              <span className="font-['Pacifico'] text-teal-400">OsteoBalance</span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Il tuo benessere è la nostra priorità. Trattamenti osteopatici personalizzati per ritrovare l'equilibrio del corpo e della mente.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                <i className="ri-linkedin-fill text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
                <i className="ri-youtube-fill text-lg"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6">Contatti</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-1">
                  <i className="ri-map-pin-line text-teal-400"></i>
                </div>
                <div>
                  <p className="text-gray-300">
                    Via della Salute, 123<br />
                    00100 Roma (RM)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-teal-400"></i>
                </div>
                <p className="text-gray-300">+39 333 123 4567</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-teal-400"></i>
                </div>
                <p className="text-gray-300">info@osteobalance.it</p>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6">Servizi</h4>
            <ul className="space-y-3">
              <li>
                <a href="#servizi" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Trattamenti Osteopatici
                </a>
              </li>
              <li>
                <a href="#servizi" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Postura e Riabilitazione
                </a>
              </li>
              <li>
                <a href="#servizi" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Prevenzione e Benessere
                </a>
              </li>
              <li>
                <a href="#servizi" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Consulenza Gratuita
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6">Link Utili</h4>
            <ul className="space-y-3">
              <li>
                <a href="#chi-sono" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Chi Sono
                </a>
              </li>
              <li>
                <a href="#servizi" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Servizi
                </a>
              </li>
              <li>
                <a href="#contatti" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Contatti
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 OsteoBalance. Tutti i diritti riservati.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors cursor-pointer">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors cursor-pointer">
                Termini di Servizio
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors cursor-pointer">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}