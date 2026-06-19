import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoLoader from './LogoLoader';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);

  // Preloader and Sequence States
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLogoDrawn, setIsLogoDrawn] = useState(false);
  const [isPreloaderDismissed, setIsPreloaderDismissed] = useState(false);
  const [loadingWord, setLoadingWord] = useState('ATELIER');

  // Parallax Mouse States (Only active after preloader dismisses)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const TOTAL_FRAMES = 240;
  const currentFramePath = (index) => `/rolles-royce/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

  // 1. Image Caching & Real Network Progress Loop
  useEffect(() => {
    let loadedCount = 0;
    const preloadedImages = [];

    const handleImageLoad = () => {
      loadedCount++;
      const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
      setLoadingProgress(percent);

      // Smoothly transition cinematic status texts
      const words = ['ATELIER', 'GOODWOOD', 'CRAFTSMANSHIP', 'BESPOKE DESIGN', 'EXCLUSIVITY'];
      const wordIdx = Math.min(Math.floor((loadedCount / TOTAL_FRAMES) * words.length), words.length - 1);
      setLoadingWord(words[wordIdx]);
    };

    const handleImageError = () => {
      loadedCount++;
      const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
      setLoadingProgress(percent);
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = currentFramePath(i);
      img.onload = handleImageLoad;
      img.onerror = handleImageError;
      preloadedImages.push(img);
    }

    imagesRef.current = preloadedImages;
  }, []);

  // 2. Automatically transition on completed load and logo animation completion
  useEffect(() => {
    if (loadingProgress === 100 && isLogoDrawn) {
      // Small delay to allow the shine sweep to finish cleanly, then dissolve preloader
      const timer = setTimeout(() => {
        setIsPreloaderDismissed(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [loadingProgress, isLogoDrawn]);

  // 3. Canvas Resizing and Scroll-Trigger timeline integration
  useEffect(() => {
    if (!isPreloaderDismissed || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    const handleResize = () => {
      // Set canvas to match viewport size exactly for full screen coverage
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(Math.floor(sequence.frame));
    };

    const drawFrame = (index) => {
      const img = imagesRef.current[index];
      if (!img) return;

      context.clearRect(0, 0, canvas.width, canvas.height);

      const imgRatio = img.width / img.height;
      const canvasRatio = canvas.width / canvas.height;

      let drawWidth, drawHeight, drawX, drawY;

      // Full screen cover rendering math
      if (imgRatio > canvasRatio) {
        // Image is wider than viewport
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        drawX = (canvas.width - drawWidth) / 2;
        drawY = 0;
      } else {
        // Image is taller than viewport
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
      }

      context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    // Initialize dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(0);

    // Track state object for scrubbing frame index
    const sequence = { frame: 0 };

    const ctx = gsap.context(() => {
      // Build scroll-driven sequence timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current, // Pin the Hero viewport itself!
          pin: true, // Let GSAP lock this viewport completely in place
          pinSpacing: true, // Push subsequent page sections down during the pin
          start: 'top top',
          end: '+=200%', // Pinned for 200% of viewport scroll distance
          scrub: 0.5,
          invalidateOnRefresh: true,
        }
      });

      // Part A: Scrub the frame indices
      tl.to(sequence, {
        frame: TOTAL_FRAMES - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => {
          drawFrame(Math.floor(sequence.frame));
        }
      }, 0);

      // Part B: Slow cinematic background zoom
      tl.to(canvas, {
        scale: 1.08,
        ease: 'none'
      }, 0);

      // Part C: Stagger-reveal and dissolve the main copy
      tl.fromTo('.hero-text-content',
        { opacity: 0, y: 50, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.3, ease: 'power2.out' }
        , 0.1) // emerges around 10% scroll progress

        .to('.hero-text-content', { opacity: 1, duration: 0.4 }) // holds visible in middle

        .to('.hero-text-content', {
          opacity: 0,
          y: -50,
          filter: 'blur(12px)',
          duration: 0.25,
          ease: 'power2.in'
        }); // dissolves towards the end of scroll sequence

      // Part D: Zoom in deeply and fade out canvas at end for seamless section handoff
      tl.to(canvas, {
        opacity: 0.05,
        scale: 1.15,
        duration: 0.2
      }, '>-0.2');

    }, containerRef);

    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, [isPreloaderDismissed]);

  const handleExplore = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#legacy', { offset: 0, duration: 1.8 });
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-screen overflow-hidden bg-dark flex flex-col justify-between items-center relative z-10 select-none"
    >
      {/* Full-Screen Canvas Cover */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-0 origin-center pointer-events-none"
      />

      {/* Ambient Dark Overlay Vignette for Editorial Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/45 via-transparent to-dark/85 z-[1] pointer-events-none" />

      {/* 1. Cinematic Preloader Opening Experience */}
      <AnimatePresence>
        {!isPreloaderDismissed && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-[999] bg-[#0A0A0A] flex flex-col justify-between items-center p-12 pointer-events-auto"
          >
            <div /> {/* Top spacer */}

            {/* Large Monogram Logo: Sequential Drawing and Shine */}
            <div className="flex flex-col items-center gap-6">
              <LogoLoader onComplete={() => setIsLogoDrawn(true)} />
              {/* Progress Indicators */}
              <div className="flex flex-col items-center mt-6">
                <span className="text-[10px] tracking-[0.4em] uppercase text-white/50 mb-3 select-none h-6 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={loadingWord}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="text-gold font-medium"
                    >
                      {loadingWord}
                    </motion.span>
                  </AnimatePresence>
                </span>

                <div className="w-40 h-[1px] bg-white/10 relative overflow-hidden">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-gold"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <span className="text-[9px] tracking-widest text-white/30 font-sans mt-2">
                  {loadingProgress}%
                </span>
              </div>
            </div>

            {/* Atelier Chichester footnote */}
            <div className="text-[8px] tracking-[0.3em] uppercase text-white/20">
              Goodwood, England • Est. 1904
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Scroll-Controlled Movie Content Overlay */}
      {isPreloaderDismissed && (
        <div className="absolute inset-0 z-10 flex flex-col justify-between items-center p-8 md:p-16 w-full h-full pointer-events-none">
          <div /> {/* Spacing */}

          {/* Central Typography: Emerges on Scroll */}
          <div className="hero-text-content flex flex-col items-center text-center gap-4 max-w-[800px] pointer-events-auto">
            <span className="text-gold tracking-[0.45em] text-[10px] md:text-[11px] font-sans font-semibold uppercase leading-none mb-1">
              Where Engineering Meets Art.
            </span>
            <h1 className="text-white font-serif text-5xl md:text-7xl lg:text-8xl tracking-wide uppercase leading-tight font-light">
              Crafted Beyond Luxury
            </h1>

            {/* Premium Call to Action */}
            <button
              onClick={handleExplore}
              className="mt-8 px-8 py-4 bg-transparent border border-gold/40 hover:border-gold text-gold hover:text-dark hover:bg-gold text-[10px] tracking-[0.3em] uppercase font-sans font-medium transition-all duration-700 rounded-none cursor-magnetic"
            >
              Explore Legacy
            </button>
          </div>

          {/* Scroll Indicator */}
          <div
            className="flex flex-col items-center gap-1 opacity-45 hover:opacity-100 transition-opacity cursor-pointer pointer-events-auto z-20 pb-4"
            onClick={handleExplore}
          >
            <span className="text-[8px] tracking-[0.3em] uppercase font-sans font-light text-white/70">Scroll to Drive</span>
            <ArrowDown className="w-3.5 h-3.5 text-gold animate-bounce" />
          </div>
        </div>
      )}
    </div>
  );
}
