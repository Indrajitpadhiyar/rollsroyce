import React, { useState, useEffect } from 'react';
import { Menu, Music, Music2 } from 'lucide-react';
import MenuOverlay from './MenuOverlay';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Invisible at the very top of the page, slides down and fades in after 250px of scroll
      if (window.scrollY > 250) {
        setIsVisible(true);
        setIsScrolled(true);
      } else {
        setIsVisible(false);
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookViewing = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#legacy', { offset: 0, duration: 1.5 });
    } else {
      document.getElementById('legacy')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[990] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-[-100%] opacity-0 pointer-events-none'
        } ${isScrolled ? 'py-4 glass-nav' : 'py-8 bg-transparent'}`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Menu Trigger */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <span className="h-[1px] w-full bg-white group-hover:bg-gold transition-transform duration-300 group-hover:translate-x-1" />
              <span className="h-[1px] w-4/5 bg-white/70 group-hover:bg-gold transition-transform duration-300 group-hover:translate-x-2" />
              <span className="h-[1px] w-full bg-white group-hover:bg-gold transition-transform duration-300 group-hover:translate-x-1" />
            </div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-paper/80 group-hover:text-gold transition-colors font-sans font-medium hidden md:inline">
              Bespoke Menu
            </span>
          </button>

          {/* Luxury Monogram */}
          <a
            href="/"
            className="relative flex items-center justify-center w-16 h-16 select-none cursor-magnetic group"
          >
            <svg
              width="54"
              height="54"
              viewBox="0 0 50 50"
              className="transition-transform duration-500 group-hover:scale-110"
            >
              {/* Left R - Gold */}
              <path
                d="M 17, 10 v 26"
                stroke="#C9A46A"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                className="group-hover:stroke-white transition-colors duration-500"
              />
              <path
                d="M 17, 10 c 7.5, 0, 11, 3, 11, 8.5 c 0, 5.5, -3.5, 8.5, -11, 8.5"
                stroke="#C9A46A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="group-hover:stroke-white transition-colors duration-500"
              />
              <path
                d="M 17, 27 c 4, 0, 5, 4, 8.5, 9"
                stroke="#C9A46A"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                className="group-hover:stroke-white transition-colors duration-500"
              />

              {/* Right R - White */}
              <path
                d="M 26, 17 v 26"
                stroke="#F8F8F6"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                className="group-hover:stroke-gold transition-colors duration-500"
              />
              <path
                d="M 26, 17 c 7.5, 0, 11, 3, 11, 8.5 c 0, 5.5, -3.5, 8.5, -11, 8.5"
                stroke="#F8F8F6"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="group-hover:stroke-gold transition-colors duration-500"
              />
              <path
                d="M 26, 34 c 4, 0, 5, 4, 8.5, 9"
                stroke="#F8F8F6"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                className="group-hover:stroke-gold transition-colors duration-500"
              />
            </svg>
          </a>

          {/* Right Action panel */}
          <div className="flex items-center gap-6 lg:gap-8">
            {/* Premium Call to Action */}
            <button
              onClick={handleBookViewing}
              className="px-5 py-2.5 text-[9px] tracking-[0.25em] uppercase font-sans font-medium border border-gold/40 text-gold bg-transparent hover:bg-gold hover:text-dark transition-all duration-500 rounded-none cursor-magnetic"
            >
              Private Viewing
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Drawer */}
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
