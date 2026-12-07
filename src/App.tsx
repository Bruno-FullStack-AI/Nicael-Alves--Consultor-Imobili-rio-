import React from 'react';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { AuthorityBar } from './components/sections/AuthorityBar';
import { ApartmentsShowcase } from './components/sections/ApartmentsShowcase';
import { BentoDifferentials } from './components/sections/BentoDifferentials';
import { AboutMicael } from './components/sections/AboutMicael';
import { QuickSimulationCTA } from './components/sections/QuickSimulationCTA';
import { Footer } from './components/sections/Footer';
import { FloatingWhatsAppDock } from './components/sections/FloatingWhatsAppDock';

export function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-[#D4AF37]/30 selection:text-[#F3DFA2]">
      <Header />

      <main>
        <HeroSection />
        <AuthorityBar />
        <ApartmentsShowcase />
        <BentoDifferentials />
        <AboutMicael />
        <QuickSimulationCTA />
      </main>

      <Footer />
      <FloatingWhatsAppDock />
    </div>
  );
}

export default App;
