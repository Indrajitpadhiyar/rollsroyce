import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, User, MapPin, Compass, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Legacy() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    model: 'spectre',
    location: 'goodwood',
    requests: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    
    // Simulate premium secure API submission
    setFormSubmitted(true);
  };

  return (
    <section
      id="legacy"
      className="relative min-h-screen bg-dark py-24 px-6 md:px-12 flex flex-col justify-center overflow-hidden border-b border-white/5"
    >
      {/* Cinematic Mansion/Estate background image with heavy dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2070" // Luxury estate backdrop
          alt="Goodwood Estate"
          className="w-full h-full object-cover opacity-20 filter grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/95 to-dark z-10" />
      </div>

      <div className="max-w-[1600px] mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column (5 cols): Brand Heritage & Cinematic Statement */}
        <div className="lg:col-span-5 text-left flex flex-col space-y-6">
          <p className="text-[10px] tracking-[0.4em] uppercase text-gold font-sans font-semibold">
            The Goodwood Philosophy
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white uppercase leading-tight tracking-wider">
            Timeless Heritage
          </h2>
          <p className="text-sm text-white/50 font-light leading-relaxed">
            Since 1904, Rolls-Royce has defined the absolute boundaries of motor travel. Built in Goodwood, England, every vehicle is a bespoke testament to your unique legacy. We carry this heritage forward, translating timeless artisan wood carvings and hand-stitched hides into the modern digital age.
          </p>
          
          <div className="pt-8 border-t border-white/5">
            <p className="font-serif italic text-2xl lg:text-3xl text-gold font-light leading-relaxed">
              "Luxury Is Not Purchased. It Is Experienced."
            </p>
          </div>
        </div>

        {/* Right Column (7 cols): Elite Appointment Form */}
        <div className="lg:col-span-7 bg-[#0E0E0E]/90 border border-white/5 p-8 md:p-12 backdrop-blur-md relative overflow-hidden rounded-none">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-serif text-white uppercase tracking-wider">
                    Private Concierge Request
                  </h3>
                  <p className="text-[10px] text-white/40 tracking-wider font-light mt-1">
                    Book a secure private viewing or custom atelier commission.
                  </p>
                </div>

                {/* Input Name */}
                <div className="relative border-b border-white/10 focus-within:border-gold py-2 transition-colors duration-300">
                  <User className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                  <input
                    type="text"
                    required
                    placeholder="FULL NAME"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-7 bg-transparent border-none text-xs text-white placeholder-white/20 tracking-[0.25em] font-sans focus:outline-none uppercase"
                  />
                </div>

                {/* Input Email */}
                <div className="relative border-b border-white/10 focus-within:border-gold py-2 transition-colors duration-300">
                  <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                  <input
                    type="email"
                    required
                    placeholder="PRIVATE EMAIL ADDRESS"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-7 bg-transparent border-none text-xs text-white placeholder-white/20 tracking-[0.25em] font-sans focus:outline-none uppercase"
                  />
                </div>

                {/* Grid Inputs for Model and Location selectors */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Select Model */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[8px] tracking-[0.25em] text-white/40 uppercase font-sans">
                      Vehicle of Interest
                    </label>
                    <div className="relative border border-white/10 px-3 py-2.5 bg-[#0A0A0A]">
                      <Compass className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 pointer-events-none" />
                      <select
                        value={formData.model}
                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                        className="w-full bg-transparent border-none text-[10px] text-white tracking-widest font-sans focus:outline-none uppercase appearance-none"
                      >
                        <option value="phantom">Phantom Coupe</option>
                        <option value="ghost">Ghost Post-Opulent</option>
                        <option value="cullinan">Cullinan SUV</option>
                        <option value="spectre">Spectre Electric</option>
                        <option value="blackbadge">Black Badge Wraith</option>
                        <option value="custom">Bespoke Atelier Commission</option>
                      </select>
                    </div>
                  </div>

                  {/* Select Location */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[8px] tracking-[0.25em] text-white/40 uppercase font-sans">
                      Viewing Location
                    </label>
                    <div className="relative border border-white/10 px-3 py-2.5 bg-[#0A0A0A]">
                      <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 pointer-events-none" />
                      <select
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-transparent border-none text-[10px] text-white tracking-widest font-sans focus:outline-none uppercase appearance-none"
                      >
                        <option value="goodwood">Goodwood Atelier, UK</option>
                        <option value="monaco">Monaco Private Yacht Harbor</option>
                        <option value="pebble">Pebble Beach, California</option>
                        <option value="dubai">Dubai Marina Atelier</option>
                        <option value="residence">Private Residence Viewing</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="flex flex-col gap-2">
                  <label className="text-[8px] tracking-[0.25em] text-white/40 uppercase font-sans">
                    Special Accommodations / Custom Veneers
                  </label>
                  <textarea
                    rows="3"
                    placeholder="SPECIFY ANY BESPOKE PREFERENCES (E.G. CHILLED CHAMPAGNE CABINETS, GOLD HOOD INLAYS, OR INHERITED WOOD MARQUETRY)"
                    value={formData.requests}
                    onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                    className="w-full p-3 bg-[#0A0A0A] border border-white/10 text-[10px] text-white placeholder-white/15 tracking-wider focus:border-gold focus:outline-none uppercase leading-relaxed font-sans"
                  />
                </div>

                {/* Submission CTA */}
                <button
                  type="submit"
                  className="w-full py-4 mt-2 bg-gold hover:bg-paper text-dark hover:text-dark text-xs uppercase tracking-[0.3em] font-sans font-semibold transition-all duration-500 flex items-center justify-center gap-3 cursor-magnetic"
                >
                  <span>Request Private Session</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8 text-gold" />
                </div>
                
                <span className="text-[10px] tracking-[0.4em] uppercase text-gold font-sans font-semibold">
                  Secure Connection Established
                </span>
                
                <h3 className="text-3xl font-serif text-white uppercase tracking-wider mt-2">
                  Session Requested
                </h3>
                
                <p className="text-xs text-white/60 font-light max-w-[450px] leading-relaxed mt-4">
                  Thank you, <span className="text-white font-medium">{formData.name}</span>. A private luxury concierge has been assigned to your profile. We will contact you at <span className="text-white font-medium">{formData.email}</span> within 2 hours to arrange secure transport to your viewing location.
                </p>

                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-8 px-6 py-2.5 border border-white/10 hover:border-gold/50 text-white/60 hover:text-gold text-[9px] uppercase tracking-[0.2em] font-sans transition-colors duration-300"
                >
                  Back to Form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
