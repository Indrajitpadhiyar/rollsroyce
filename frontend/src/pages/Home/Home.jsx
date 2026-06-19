import React, { useState } from 'react';
import useLenis from '../../hooks/useLenis';
import PremiumCursor from '../../components/Navbar/PremiumCursor';
import Navbar from '../../components/Navbar/Navbar';
import FloatingAppointment from '../../components/Navbar/FloatingAppointment';
import Hero from '../../components/Hero/Hero';
import Collection from '../../components/Collection/Collection';
import Bespoke from '../../components/Bespoke/Bespoke';
import Specs from '../../components/Specs/Specs';
import Legacy from '../../components/Legacy/Legacy';
import Footer from '../../components/Footer/Footer';

export default function Home() {
  // Smooth scroll activation
  useLenis();

  return (
    <div className="relative min-h-screen bg-dark text-white overflow-x-hidden select-none">
      
      {/* 1. Cinematic Film-Grain Texture Overlay */}
      <div className="noise-overlay" />

      {/* 2. Custom Spring-Physics Cursor */}
      <PremiumCursor />

      {/* 3. Top Translucent Floating Header */}
      <Navbar />

      {/* 4. Scrollable Sections Layout */}
      <main>
        {/* Section 1 — Hero Gate & Intro */}
        <Hero />

        {/* Section 2 — Grid Selector Page */}
        <Collection />

        {/* Section 3 — Bespoke Detail Showcase */}
        <Bespoke />

        {/* Section 4 — Technical Specs Accordion Grid */}
        <Specs />

        {/* Section 5 — Legacy & Appointment Gate (Originally Legacy & Contact) */}
        <Legacy />
      </main>

      {/* 5. Sticky Rotating Action Badge */}
      <FloatingAppointment />

      {/* 6. Magazine-Style Footnote */}
      <Footer />

    </div>
  );
}
