'use client';

import Header from '../components/Header';
import ModuloContatto from '../components/ModuloContatto';
import Footer from '../components/Footer';

export default function ContattiPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <ModuloContatto />
      </div>
      <Footer />
    </div>
  );
}