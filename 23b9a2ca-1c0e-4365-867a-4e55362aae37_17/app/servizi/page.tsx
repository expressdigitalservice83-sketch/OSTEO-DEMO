'use client';

import Header from '../components/Header';
import Servizi from '../components/Servizi';
import Footer from '../components/Footer';

export default function ServiziPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <Servizi />
      </div>
      <Footer />
    </div>
  );
}