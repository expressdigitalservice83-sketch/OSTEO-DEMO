'use client';

import { useState } from 'react';

export default function PrenotaVisita() {
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    telefono: '',
    email: '',
    servizio: '',
    data: '',
    ora: '',
    note: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const servizi = [
    'Trattamenti Osteopatici',
    'Postura e Riabilitazione',
    'Prevenzione e Benessere',
    'Consulenza Gratuita'
  ];

  const orari = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30'
  ];

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-b from-white to-slate-50 min-h-[80vh] flex items-center">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <i className="ri-check-line text-green-600 text-4xl"></i>
            </div>
            <h1 className="text-4xl font-serif text-gray-800 mb-4">Prenotazione Ricevuta!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Grazie per aver scelto OsteoBalance. Ti contatteremo entro 24 ore per confermare il tuo appuntamento.
            </p>
            <div className="bg-teal-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-gray-800 mb-2">Riepilogo Prenotazione:</h3>
              <div className="text-left space-y-2 max-w-md mx-auto">
                <p><strong>Nome:</strong> {formData.nome} {formData.cognome}</p>
                <p><strong>Servizio:</strong> {formData.servizio}</p>
                <p><strong>Data:</strong> {formData.data}</p>
                <p><strong>Orario:</strong> {formData.ora}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  nome: '',
                  cognome: '',
                  telefono: '',
                  email: '',
                  servizio: '',
                  data: '',
                  ora: '',
                  note: ''
                });
              }}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Nuova Prenotazione
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            Prenota una Visita
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Compila il modulo sottostante per prenotare il tuo appuntamento. Ti contatteremo per confermare data e orario.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="text-center p-6 bg-teal-50 rounded-xl">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-calendar-check-line text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Flessibilità</h3>
              <p className="text-gray-600 text-sm">Orari flessibili dal lunedì al sabato</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-line text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Sicurezza</h3>
              <p className="text-gray-600 text-sm">Ambiente sanitizzato e protocolli sicuri</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-heart-line text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Professionalità</h3>
              <p className="text-gray-600 text-sm">Trattamenti personalizzati di qualità</p>
            </div>
          </div>

          <form id="prenotazione-visita-osteopata" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Cognome *
                </label>
                <input
                  type="text"
                  name="cognome"
                  value={formData.cognome}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Telefono *
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Servizio Richiesto *
              </label>
              <div className="relative">
                <select
                  name="servizio"
                  value={formData.servizio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm appearance-none bg-white"
                  required
                >
                  <option value="">Seleziona un servizio</option>
                  {servizi.map((servizio, index) => (
                    <option key={index} value={servizio}>{servizio}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <i className="ri-arrow-down-s-line text-gray-400"></i>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Data Preferita *
                </label>
                <input
                  type="date"
                  name="data"
                  value={formData.data}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Orario Preferito *
                </label>
                <div className="relative">
                  <select
                    name="ora"
                    value={formData.ora}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm appearance-none bg-white"
                    required
                  >
                    <option value="">Seleziona orario</option>
                    {orari.map((orario, index) => (
                      <option key={index} value={orario}>{orario}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-gray-400"></i>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Note Aggiuntive
              </label>
              <textarea
                name="note"
                value={formData.note}
                onChange={handleInputChange}
                rows={4}
                maxLength={500}
                placeholder="Descrivi brevemente il motivo della visita o eventuali problemi specifici..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm resize-none"
              ></textarea>
              <div className="text-xs text-gray-500 mt-1">
                {formData.note.length}/500 caratteri
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-2">Informazioni Importante:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• La prima visita include una valutazione completa (durata: 60 minuti)</li>
                <li>• Ti contatteremo entro 24 ore per confermare l'appuntamento</li>
                <li>• In caso di disdetta, avvisare almeno 24 ore prima</li>
                <li>• Porta con te eventuali referti medici precedenti</li>
              </ul>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 disabled:from-teal-400 disabled:to-blue-400 text-white py-4 rounded-lg text-lg font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Invio in corso...' : 'Invia Prenotazione'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}