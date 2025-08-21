'use client';

import Header from '../components/Header';
import ChiSono from '../components/ChiSono';
import Footer from '../components/Footer';

export default function ChiSonoPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <ChiSono />
      </div>
      <Footer />
    </div>
  );
}