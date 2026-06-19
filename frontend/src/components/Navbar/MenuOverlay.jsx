import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

const MENU_LINKS = [
  { label: '01 / Brand Legacy', href: '#legacy', img: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?q=80&w=600' },
  { label: '02 / Private Concierge', href: '#legacy', img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=600' }
];

export default function MenuOverlay({ isOpen, onClose }) {
  const [activeImage, setActiveImage] = useState(MENU_LINKS[0].img);
  const [isHoveringImage, setIsHoveringImage] = useState(false);

  const handleLinkClick = (href) => {
    onClose();
    // Smooth scroll using Lenis global object if available, otherwise native scroll
    if (window.lenis) {
      window.lenis.scrollTo(href, { offset: 0, duration: 1.5 });
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 w-screen h-screen bg-dark z-[999] flex flex-col justify-between p-6 lg:p-16 overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 radial-glow opacity-30 pointer-events-none" />

          {/* Header */}
          <div className="flex justify-between items-center z-10 w-full">
            <span className="font-serif italic text-lg lg:text-xl tracking-[0.1em] text-gold">
              Home of Rolls-Royce
            </span>
            <button
              onClick={onClose}
              className="w-12 h-12 rounded-full border border-white/10 hover:border-gold/50 flex items-center justify-center transition-colors group"
            >
              <X className="w-5 h-5 text-paper group-hover:text-gold transition-colors" />
            </button>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10">
            {/* Nav Links */}
            <div className="lg:col-span-7 flex flex-col space-y-4 lg:space-y-6">
              {MENU_LINKS.map((link, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    onMouseEnter={() => {
                      setActiveImage(link.img);
                      setIsHoveringImage(true);
                    }}
                    onMouseLeave={() => setIsHoveringImage(false)}
                    className="text-left font-serif text-3xl md:text-5xl lg:text-6xl text-white/50 hover:text-gold hover:translate-x-4 transition-all duration-500 uppercase tracking-wide flex items-center gap-4 group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-gold" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Premium Preview Image Frame */}
            <div className="hidden lg:block lg:col-span-5 h-[400px] relative overflow-hidden rounded-md border border-gold/10 glass-luxury">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt="Prestige Visual"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.65 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] tracking-[0.3em] uppercase text-gold">Goodwood Atelier</p>
                <h4 className="text-lg text-white font-serif mt-1">Bespoke Architectural Masterpiece</h4>
              </div>
            </div>
          </div>

          {/* Footer of Menu */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end border-t border-white/5 pt-6 z-10 text-xs text-white/40 font-light">
            <div>
              <p className="tracking-widest uppercase text-[9px] text-gold mb-1">HQ Coordinates</p>
              <p>50.8540° N, 0.7580° W</p>
              <p>Chichester, West Sussex, England</p>
            </div>
            <div>
              <p className="tracking-widest uppercase text-[9px] text-gold mb-1">Strictly Confidential</p>
              <p>© 2026 Rolls-Royce Motor Cars. All rights reserved.</p>
            </div>
            <div className="md:text-right flex flex-col md:items-end">
              <p className="tracking-widest uppercase text-[9px] text-gold mb-1">Connect Privately</p>
              <div className="flex gap-4 mt-1">
                <a href="#instagram" className="hover:text-gold transition-colors">Instagram</a>
                <a href="#youtube" className="hover:text-gold transition-colors">YouTube</a>
                <a href="#concierge" className="hover:text-gold transition-colors">VHNW Concierge</a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
