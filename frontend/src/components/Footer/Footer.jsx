import React from 'react';

export default function Footer() {
  const handleScrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#070708] border-t border-white/5 py-16 px-6 md:px-12 select-none z-10 text-left">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-12">
        
        {/* Upper Footer: Branding & Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Column 1 (5 cols): Brand Monogram & Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <button
                onClick={handleScrollToTop}
                className="flex flex-col items-start select-none cursor-magnetic group text-left mb-6"
              >
                <span className="font-serif text-3xl font-light tracking-[0.25em] text-white group-hover:text-gold transition-colors duration-500 leading-none">
                  R
                </span>
                <span className="font-serif text-3xl font-light tracking-[0.25em] text-white group-hover:text-gold transition-colors duration-500 leading-none mt-[-8px]">
                  R
                </span>
              </button>
              <p className="text-xs text-white/50 font-light max-w-[280px] leading-relaxed">
                The Home of Rolls-Royce Motor Cars. Engineered with silent V12 engines and bespoke starlight headliners.
              </p>
            </div>
            
            <div className="mt-8 text-[10px] tracking-widest text-gold font-sans font-medium uppercase">
              Chichester, West Sussex, UK
            </div>
          </div>

          {/* Column 2 (3 cols): Atelier Services */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-sans font-semibold mb-2">
              Atelier Services
            </h4>
            <a href="#legacy" className="text-xs text-white/60 hover:text-gold transition-colors duration-300 font-light">Armor Armoured Protection</a>
            <a href="#legacy" className="text-xs text-white/60 hover:text-gold transition-colors duration-300 font-light">Provenance Pre-Owned</a>
            <a href="#legacy" className="text-xs text-white/60 hover:text-gold transition-colors duration-300 font-light">Whisper Room Insulations</a>
          </div>

          {/* Column 3 (4 cols): Concierge Contact */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-sans font-semibold mb-2">
              Concierge Contact
            </h4>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Clients may request a private chauffeur session or secure encrypted video call with an executive consultant.
            </p>
            <p className="text-xs text-gold font-medium mt-2">
              atelier.service@rolls-royce.com
            </p>
          </div>

        </div>

        {/* Lower Footer: Copyright & Fine Print */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[10px] text-white/30 font-light tracking-wider uppercase font-sans">
          
          <div>
            © 2026 Rolls-Royce Motor Cars. Strictly Confidential.
          </div>
          
          <div className="flex flex-wrap gap-6">
            <a href="#privacy" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-gold transition-colors">Terms of Atelier</a>
            <a href="#cookies" className="hover:text-gold transition-colors">Cookie Preferences</a>
            <button
              onClick={handleScrollToTop}
              className="text-gold border-b border-gold/20 hover:border-gold pb-0.5 transition-all focus:outline-none cursor-magnetic"
            >
              Back to Goodwood Top ↑
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
