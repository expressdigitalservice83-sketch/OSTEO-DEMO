'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Quanto dura una seduta?",
      answer: "Una seduta osteopatica dura generalmente tra i 45 e i 60 minuti. Il tempo può variare in base alla complessità del caso e alle tecniche utilizzate durante il trattamento."
    },
    {
      question: "Serve prescrizione medica?",
      answer: "No, non è necessaria alcuna prescrizione medica per sottoporsi a trattamenti osteopatici. Puoi prenotare direttamente una visita in completa autonomia."
    },
    {
      question: "È adatto anche ai bambini?",
      answer: "Sì, l'osteopatia è molto efficace e sicura per i bambini. Utilizziamo tecniche dolci e appropriate per l'età, ideali per trattare disturbi come coliche, problemi posturali e molto altro."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            FAQ Rapide
          </h2>
          <p className="text-xl text-gray-600">
            Le domande più frequenti sui nostri trattamenti osteopatici
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-slate-100 transition-colors cursor-pointer"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <h3 className="text-xl font-semibold text-gray-800 tracking-wide">
                  {faq.question}
                </h3>
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className={`ri-${openFaq === index ? 'subtract' : 'add'}-line text-teal-600 text-xl transition-transform duration-200`}></i>
                </div>
              </button>
              
              {openFaq === index && (
                <div className="px-8 pb-6 border-t border-slate-200">
                  <p className="text-gray-600 leading-relaxed pt-4 tracking-wide">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Hai altre domande? Non esitare a contattarci
          </p>
          <a
            href="/contatti"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-message-3-line"></i>
            Contattaci
          </a>
        </div>
      </div>
    </section>
  );
}