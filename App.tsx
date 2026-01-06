
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Technology from './components/Technology';
import Experience from './components/Experience';
import Differentials from './components/Differentials';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import SocialProof from './components/SocialProof';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen selection:bg-teal-100 selection:text-teal-900 bg-teal-50/20">
      <Header isScrolled={isScrolled} />
      <main className="flex-grow">
        <Hero />
        <Technology />
        <Experience />
        <Differentials />
        <Services />
        <BeforeAfter />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
