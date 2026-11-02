import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { About } from './components/About';
import { Toolkit } from './components/Toolkit';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#e5e1e4] flex flex-col selection:bg-[#ff5544] selection:text-white">
      {/* Top Fixed Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        {/* SECTION 01 — HERO */}
        <Hero />

        {/* SECTION 02 — THE PHILOSOPHY (Warm Ivory) */}
        <Philosophy />

        {/* SECTION 03 — SELECTED WORK (Midnight Black) */}
        <SelectedWork />

        {/* SECTION 04 — WHAT I DO / SERVICES (Warm Ivory) */}
        <Services />

        {/* SECTION 05 — HOW I WORK / PROCESS (Soft Charcoal) */}
        <Process />

        {/* SECTION 06 — BEHIND THE STUDIO / ABOUT (Midnight Black) */}
        <About />

        {/* SECTION 07 — MY TOOLKIT (Warm Ivory) */}
        <Toolkit />

        {/* SECTION 08 — THE EXPERIENCE / WHY WORK WITH ME (Soft Charcoal) */}
        <WhyWorkWithMe />

        {/* SECTION 09 — FAQ (Warm Ivory) */}
        <FAQ />

        {/* SECTION 10 — CONTACT / DIRECT CHANNELS (Midnight Black) */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Floating Personal WhatsApp Quick-Connect Widget */}
      <WhatsAppWidget />
    </div>
  );
}
