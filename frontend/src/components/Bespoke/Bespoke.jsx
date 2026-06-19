import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Gauge, Scale, BatteryCharging, Timer, Play, Eye } from 'lucide-react';

export default function Bespoke() {
  const containerRef = useRef(null);

  // Triggers animation when section enters viewport
  const isInView = useInView(containerRef, { once: true, margin: '-20%' });

  // Smooth scroll to booking section
  const handleBuildClick = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#legacy', { duration: 1.5 });
    } else {
      const el = document.getElementById('legacy');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Variants for Car Entrance (slide down from top)
  const carVariants = {
    hidden: { y: -300, opacity: 0, scale: 0.85 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1.2, // Settle at a larger scale for massive presence
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] // Custom luxury cubic-bezier ease-out
      }
    }
  };

  // Variants for Information Panels (fade and slide in after car lands)
  const infoVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 1.0, // Triggers after car animation completes
        ease: 'easeOut'
      }
    }
  };

  return (
    <section
      ref={containerRef}
      id="bespoke-section"
      className="relative w-full min-h-screen bg-[#F0F1F3] text-[#1A1A1A] py-16 px-6 md:px-12 flex items-center justify-center select-none overflow-hidden"
    >
      {/* Dynamic Background Noise Texture overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.015] pointer-events-none" />

      {/* Main Container matching the screenshot layout */}
      <div className="max-w-[1500px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">

        {/* LEFT COLUMN: Specs and Brand Titles (col-span-3) */}
        <motion.div
          variants={infoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="lg:col-span-3 flex flex-col justify-center text-left space-y-6 order-2 lg:order-1"
        >
          {/* Badge */}
          <div className="self-start">
            <span className="bg-[#1A1A1A] text-white text-[9px] font-sans font-bold tracking-[0.25em] px-3.5 py-1.5 uppercase rounded-full">
              Electric Atelier
            </span>
          </div>

          {/* Titles */}
          <div className="space-y-1.5">
            <h3 className="text-2xl md:text-3xl font-sans font-normal text-[#808080] tracking-wide uppercase leading-none">
              SPECTRE
            </h3>
            <h2 className="text-4xl md:text-5xl font-sans font-extrabold text-[#1A1A1A] tracking-wider uppercase leading-none">
              ELECTRIC
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-xs md:text-sm text-[#555555] font-light leading-relaxed max-w-[380px] font-sans">
            Iconic presence, silent power, a plethora of bespoke options for you to personalize your Spectre with.
          </p>

          {/* Pricing */}
          <div className="space-y-0.5">
            <span className="text-[10px] text-[#808080] tracking-widest uppercase font-sans font-light">From*</span>
            <h4 className="text-xl font-sans font-bold text-[#1A1A1A]">$420,000</h4>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleBuildClick}
              className="bg-[#1A4BFF] hover:bg-[#002BE6] text-white py-3.5 px-8 rounded-full transition-all duration-300 font-sans tracking-[0.18em] font-semibold text-[10px] shadow-[0_4px_12px_rgba(26,75,255,0.25)] hover:shadow-[0_6px_16px_rgba(26,75,255,0.35)] cursor-magnetic"
            >
              BUILD YOUR SPECTRE
            </button>
            <button
              onClick={handleBuildClick}
              className="w-11 h-11 rounded-full bg-white hover:bg-gold/10 border border-black/5 hover:border-gold/30 flex items-center justify-center transition-all duration-300 shadow-sm cursor-magnetic group"
              title="Quick specs overview"
            >
              <Eye className="w-4 h-4 text-[#1A1A1A] group-hover:text-gold transition-colors" />
            </button>
          </div>
        </motion.div>

        {/* CENTER COLUMN: Top-Down view of Spectre (col-span-6) */}
        <div className="lg:col-span-6 flex items-center justify-center order-1 lg:order-2 py-8 lg:py-0 z-20">
          <motion.div
            variants={carVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="w-[95%] lg:w-[110%] relative flex justify-center"
          >
            {/* Top-Down view of the Spectre */}
            <img
              src="/rollesroyceimage.png"
              alt="Rolls-Royce Spectre Top-Down View"
              className="w-full h-auto object-contain z-10"
            />
            {/* Soft, premium drop shadow beneath the vehicle for depth */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,transparent_75%)] blur-md scale-y-110 z-0 pointer-events-none" />
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Performance cards and media video preview (col-span-3) */}
        <motion.div
          variants={infoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="lg:col-span-3 flex flex-col space-y-6 order-3"
        >
          {/* 2x2 Grid of specifications */}
          <div className="grid grid-cols-2 gap-4">

            {/* Stat 1: Speed */}
            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/40 flex flex-col justify-between items-start text-left">
              <div className="w-8 h-8 rounded-full bg-[#E5ECFF] flex items-center justify-center mb-4">
                <Gauge className="w-4 h-4 text-[#1A4BFF]" />
              </div>
              <div>
                <h5 className="text-lg font-sans font-bold text-[#1A1A1A]">155mph</h5>
                <p className="text-[9px] tracking-wider text-[#808080] font-sans font-light uppercase mt-0.5">Top Speed</p>
              </div>
            </div>

            {/* Stat 2: Weight */}
            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/40 flex flex-col justify-between items-start text-left">
              <div className="w-8 h-8 rounded-full bg-[#F4E5FF] flex items-center justify-center mb-4">
                <Scale className="w-4 h-4 text-[#B54BFF]" />
              </div>
              <div>
                <h5 className="text-lg font-sans font-bold text-[#1A1A1A]">6,400 lbs</h5>
                <p className="text-[9px] tracking-wider text-[#808080] font-sans font-light uppercase mt-0.5">Weight</p>
              </div>
            </div>

            {/* Stat 3: Range */}
            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/40 flex flex-col justify-between items-start text-left">
              <div className="w-8 h-8 rounded-full bg-[#E5FFF0] flex items-center justify-center mb-4">
                <BatteryCharging className="w-4 h-4 text-[#2CD873]" />
              </div>
              <div>
                <h5 className="text-lg font-sans font-bold text-[#1A1A1A]">320 mi</h5>
                <p className="text-[9px] tracking-wider text-[#808080] font-sans font-light uppercase mt-0.5">Range</p>
              </div>
            </div>

            {/* Stat 4: Acceleration */}
            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/40 flex flex-col justify-between items-start text-left">
              <div className="w-8 h-8 rounded-full bg-[#FFEFE5] flex items-center justify-center mb-4">
                <Timer className="w-4 h-4 text-[#FF8E4B]" />
              </div>
              <div>
                <h5 className="text-lg font-sans font-bold text-[#1A1A1A]">4.4s</h5>
                <p className="text-[9px] tracking-wider text-[#808080] font-sans font-light uppercase mt-0.5">0-60 mph</p>
              </div>
            </div>

          </div>

          {/* Bottom video/interior preview thumbnail card */}
          <div className="relative w-full aspect-[2.1] rounded-2xl overflow-hidden shadow-md border border-white/50 group cursor-pointer">
            <img
              src="/rolles-royce/spectre_interior.png"
              alt="Spectre Interior Starlight Cabin"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark/gradient overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                <Play className="w-5 h-5 text-[#1A1A1A] fill-[#1A1A1A] ml-0.5" />
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
