import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

const SPEC_CATEGORIES = [
  {
    id: 'power',
    title: 'Power unit',
    specs: [
      { label: 'Powertrain', value: 'Dual-Motor Electric (SSM)' },
      { label: 'Total Power Output', value: '584 BHP / 430 kW' },
      { label: 'Maximum Torque', value: '900 Nm' },
      { label: 'Battery Capacity', value: '102 kWh (Usable)' }
    ]
  },
  {
    id: 'performance',
    title: 'Performance',
    specs: [
      { label: 'Top Speed', value: '155 mph / 250 km/h' },
      { label: '0-60 mph Acceleration', value: '4.4 seconds' },
      { label: 'Drag Coefficient', value: '0.25 Cd' },
      { label: 'Active Suspension', value: 'Planar Suspension System' }
    ]
  },
  {
    id: 'body',
    title: 'Body',
    specs: [
      { label: 'Body Style', value: '2-Door Ultra-Luxury Coupe' },
      { label: 'Chassis Platform', value: 'All-Aluminum Spaceframe' },
      { label: 'Seating Configuration', value: '4 Seats (Bespoke Lounges)' },
      { label: 'Doors', value: 'Suicide Coach Doors' }
    ]
  },
  {
    id: 'capacities',
    title: 'Capacities',
    specs: [
      { label: 'Trunk Cargo Volume', value: '380 Liters' },
      { label: 'Gross Vehicle Weight', value: '6,700 lbs / 3,040 kg' },
      { label: 'Curb Weight', value: '5,800 lbs / 2,630 kg' }
    ]
  },
  {
    id: 'consumption',
    title: 'Consumption / Emissions',
    specs: [
      { label: 'EPA Electric Range', value: '320 Miles' },
      { label: 'CO2 Emissions', value: '0 g/km' },
      { label: 'AC Charging Rate', value: '22 kW (Three-Phase)' },
      { label: 'DC Fast Charge Time', value: '34 min (10% to 80%)' }
    ]
  },
  {
    id: 'sound',
    title: 'Sound level',
    specs: [
      { label: 'Idle Cabin Ambient Noise', value: '0 dB (Completely Silent)' },
      { label: 'Soundproofing Material', value: '150 kg Acoustic Dampening' },
      { label: 'Noise Cancellation', value: 'Active Road Cancellation' }
    ]
  }
];

export default function Specs() {
  const [openIndex, setOpenIndex] = useState(0); // Power unit open by default
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-20%' });

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleScrollToConcierge = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#legacy', { duration: 1.5 });
    } else {
      const el = document.getElementById('legacy');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Minimal scroll-triggered entrance variants
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const blueprintVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1.1, // settle at a slightly scaled-up blueprint size
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
    }
  };

  const statsVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }
    }
  };

  return (
    <section
      ref={containerRef}
      id="specs-section"
      className="relative w-full min-h-screen bg-[#FBFBFA] text-[#1A1A1A] py-20 px-6 md:px-12 flex items-center justify-center select-none overflow-hidden border-b border-black/5"
    >
      {/* Background Film Grain Texture overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.012] pointer-events-none" />

      {/* Main Grid Container (col-span-12) */}
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* LEFT COLUMN: Accordions for Technical Specs (col-span-6) */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="lg:col-span-6 flex flex-col text-left justify-center h-full"
        >
          <h2 className="text-3xl font-serif tracking-wider mb-8 text-[#1A1A1A] uppercase font-light">
            Technical Specs
          </h2>

          {/* Accordion Categories Container */}
          <div className="w-full border-t border-black/10">
            {SPEC_CATEGORIES.map((category, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={category.id} className="border-b border-black/10">
                  {/* Category Header */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full py-5 flex justify-between items-center text-left focus:outline-none transition-colors group cursor-magnetic"
                  >
                    <span className={`text-sm tracking-widest font-sans uppercase transition-colors duration-300 ${isOpen ? 'text-gold font-semibold' : 'text-[#1A1A1A]/80 group-hover:text-gold'
                      }`}>
                      {category.title}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-black/50 group-hover:text-gold transition-colors"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  {/* Category Specs Details list (Expandable) */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 space-y-3 font-sans text-xs text-[#555555]">
                          {category.specs.map((spec, specIdx) => (
                            <div key={specIdx} className="flex justify-between items-center border-b border-black/5 py-2">
                              <span className="font-light tracking-wide">{spec.label}</span>
                              <span className="font-medium text-[#1A1A1A]">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Action CTAs at bottom of accordions */}
          <div className="flex gap-4 items-center mt-10">
            <button
              onClick={handleScrollToConcierge}
              className="bg-[#D92C2C] hover:bg-gold text-white hover:text-dark py-3.5 px-8 rounded-none transition-all duration-500 font-sans tracking-[0.2em] font-semibold text-[10px] shadow-sm cursor-magnetic uppercase"
            >
              Build your own
            </button>
            <button
              onClick={handleScrollToConcierge}
              className="border border-[#1A1A1A] hover:border-gold hover:text-gold text-[#1A1A1A] py-3.5 px-8 rounded-none transition-all duration-500 font-sans tracking-[0.2em] font-semibold text-[10px] bg-transparent cursor-magnetic uppercase"
            >
              Compare
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Top-Down Blueprint and Dimensions specs (col-span-6) */}
        <div className="lg:col-span-6 flex flex-col md:flex-row items-center justify-center lg:justify-end gap-10 py-10 lg:py-0">

          {/* Blueprint image container */}
          <motion.div
            variants={blueprintVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative w-full max-w-[380px] md:max-w-[480px] flex justify-center"
          >
            <img
              src="/arc-img.png"
              alt="Rolls-Royce Spectre Blueprint Drawing"
              className="w-full h-auto object-contain select-none"
            />
          </motion.div>

          {/* Dimensions Stats List next to car blueprint */}
          <motion.div
            variants={statsVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col space-y-6 text-left border-l border-black/10 pl-6 md:pl-8 py-4 font-sans"
          >

            {/* Width */}
            <div>
              <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-light">Width</p>
              <p className="text-base text-[#1A1A1A] font-bold mt-0.5 tracking-wide">2,018 mm</p>
            </div>

            {/* Height */}
            <div>
              <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-light">Height</p>
              <p className="text-base text-[#1A1A1A] font-bold mt-0.5 tracking-wide">1,559 mm</p>
            </div>

            {/* Wheelbase */}
            <div>
              <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-light">Wheelbase</p>
              <p className="text-base text-[#1A1A1A] font-bold mt-0.5 tracking-wide">3,210 mm</p>
            </div>

            {/* Length */}
            <div>
              <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-light">Length</p>
              <p className="text-base text-[#1A1A1A] font-bold mt-0.5 tracking-wide">5,475 mm</p>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
