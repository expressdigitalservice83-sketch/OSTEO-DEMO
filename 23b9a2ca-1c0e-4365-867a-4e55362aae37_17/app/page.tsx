'use client';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PercheSceglierci from './components/PercheSceglierci';
import ComeFunziona from './components/ComeFunziona';
import FAQ from './components/FAQ';
import Testimonianze from './components/Testimonianze';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <PercheSceglierci />
      <ComeFunziona />
      <FAQ />
      <Testimonianze />
      <Footer />
    </div>
  );
}