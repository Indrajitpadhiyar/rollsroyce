import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle } from 'lucide-react';
import { VEHICLES } from '../../utils/media';

export default function Collection() {
  const [selectedCar, setSelectedCar] = useState(null);

  // Smooth scroll back to top of the page when "X" is clicked
  const handleCloseGrid = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Smooth scroll to appointment form
  const handleScrollToConcierge = () => {
    setSelectedCar(null);
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo('#legacy', { duration: 1.5 });
      } else {
        const el = document.getElementById('legacy');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <section
      id="collection"
      className="relative w-full min-h-screen bg-[#F8F8F6] text-[#1A1A1A] py-16 px-6 md:px-12 flex flex-col items-center select-none overflow-hidden"
    >
      {/* Top Header Section */}
      <div className="w-full max-w-[1400px] flex justify-between items-center mb-8 relative z-10">
        <div className="w-12 h-12" /> {/* Spacer to center logo */}
        
        {/* Rolls-Royce Monogram Logo (Black & Gold Theme) */}
        <div className="flex flex-col items-center">
          <svg width="45" height="45" viewBox="0 0 50 50" className="opacity-90">
            {/* Left R - Dark Charcoal */}
            <path
              d="M 17, 10 v 26"
              stroke="#1A1A1A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 17, 10 c 7.5, 0, 11, 3, 11, 8.5 c 0, 5.5, -3.5, 8.5, -11, 8.5"
              stroke="#1A1A1A"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M 17, 27 c 4, 0, 5, 4, 8.5, 9"
              stroke="#1A1A1A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Right R - Gold */}
            <path
              d="M 26, 17 v 26"
              stroke="#C9A46A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 26, 17 c 7.5, 0, 11, 3, 11, 8.5 c 0, 5.5, -3.5, 8.5, -11, 8.5"
              stroke="#C9A46A"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M 26, 34 c 4, 0, 5, 4, 8.5, 9"
              stroke="#C9A46A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Close Button X */}
        <button
          onClick={handleCloseGrid}
          className="w-10 h-10 rounded-full border border-black/10 hover:border-gold/50 flex items-center justify-center transition-colors group cursor-magnetic"
          title="Return to Top"
        >
          <X className="w-5 h-5 text-[#1A1A1A] group-hover:text-gold transition-colors" />
        </button>
      </div>

      {/* Page Title */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-2xl md:text-3xl font-serif tracking-[0.25em] text-[#1A1A1A] uppercase font-light">
          CHOOSE YOUR ROLLS-ROYCE
        </h2>
      </div>

      {/* Grid of Vehicles */}
      <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16 relative z-10 px-4">
        {VEHICLES.map((car, idx) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedCar(car)}
            className="flex flex-col items-center group cursor-pointer"
          >
            {/* Image Container */}
            <div className="w-full aspect-[2.1] relative flex items-center justify-center overflow-hidden mb-5">
              <motion.img
                src={car.image}
                alt={car.name}
                className="w-[90%] h-auto object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:translate-x-2"
              />
              
              {/* Luxury shadow effect beneath vehicle */}
              <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[85%] h-2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.1)_0%,transparent_75%)] opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Typography */}
            <h4 className="text-base font-serif tracking-[0.2em] font-semibold text-[#1A1A1A] uppercase transition-colors duration-500 group-hover:text-gold mb-1">
              {car.name}
            </h4>
            <p className="text-[10px] tracking-[0.08em] text-[#808080] font-sans font-light uppercase">
              {car.tagline}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Detailed Spec Modal Overlay */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/55 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#F8F8F6] text-[#1A1A1A] w-full max-w-[900px] border border-black/5 relative overflow-hidden rounded-none p-6 md:p-12 shadow-2xl flex flex-col md:flex-row gap-8"
            >
              {/* Gold border draw accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gold" />

              {/* Close Modal Button */}
              <button
                onClick={() => setSelectedCar(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-black/10 hover:border-gold/50 flex items-center justify-center transition-colors group cursor-magnetic"
              >
                <X className="w-4 h-4 text-[#1A1A1A] group-hover:text-gold transition-colors" />
              </button>

              {/* Column 1: Image & Highlight Color */}
              <div className="flex-1 flex flex-col justify-center items-center">
                <span className="text-[9px] tracking-[0.45em] uppercase text-gold font-sans font-semibold mb-3 self-start md:self-center">
                  {selectedCar.type}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] uppercase tracking-widest leading-none mb-6 self-start md:self-center">
                  {selectedCar.name}
                </h3>
                <div className="w-full aspect-[1.8] flex items-center justify-center relative my-4">
                  <img
                    src={selectedCar.image}
                    alt={selectedCar.name}
                    className="w-full h-auto object-contain"
                  />
                  <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[85%] h-2.5 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.12)_0%,transparent_75%)]" />
                </div>
              </div>

              {/* Column 2: Specs & Details */}
              <div className="flex-1 flex flex-col justify-between border-t md:border-t-0 md:border-l border-black/10 pt-6 md:pt-0 md:pl-10 text-left">
                <div>
                  <h4 className="text-[10px] tracking-[0.25em] text-[#808080] uppercase font-sans mb-3">
                    Bespoke Atelier Profile
                  </h4>
                  <p className="text-xs text-[#555555] font-light leading-relaxed mb-6 font-sans">
                    {selectedCar.description}
                  </p>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-b border-black/5 py-5 mb-8">
                    <div>
                      <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-sans">Engine Cylinders</p>
                      <p className="text-xs text-[#1A1A1A] font-semibold mt-1 font-serif tracking-wide">{selectedCar.engine}</p>
                    </div>
                    <div>
                      <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-sans">Output rating</p>
                      <p className="text-xs text-[#1A1A1A] font-semibold mt-1 font-serif tracking-wide">{selectedCar.power}</p>
                    </div>
                    <div>
                      <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-sans">Sprint (0-60)</p>
                      <p className="text-xs text-[#1A1A1A] font-semibold mt-1 font-serif tracking-wide">{selectedCar.acceleration}</p>
                    </div>
                    <div>
                      <p className="text-[8px] tracking-[0.2em] uppercase text-[#808080] font-sans">Est. Value</p>
                      <p className="text-xs text-gold font-semibold mt-1 font-serif tracking-wide">{selectedCar.price}</p>
                    </div>
                  </div>
                </div>

                {/* Booking Call-To-Action */}
                <button
                  onClick={handleScrollToConcierge}
                  className="w-full py-3.5 bg-[#1A1A1A] hover:bg-gold text-white hover:text-dark text-[10px] uppercase tracking-[0.25em] font-sans font-semibold transition-all duration-500 flex items-center justify-center gap-3 cursor-magnetic rounded-none shadow-md"
                >
                  <span>Request Atelier Consult</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
