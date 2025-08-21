'use client';

import Header from '../components/Header';
import PrenotaVisita from './PrenotaVisita';
import Footer from '../components/Footer';

export default function PrenotaPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <PrenotaVisita />
      </div>
      <Footer />
    </div>
  );
}