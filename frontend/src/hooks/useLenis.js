import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom exponential easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
      infinite: false,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll updates with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Bind Lenis animation loop to GSAP's global ticker
    const updateTicker = (time) => {
      lenis.raf(time * 1000); // Lenis uses milliseconds, GSAP uses seconds
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Attach to window for global access if needed
    window.lenis = lenis;

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
      delete window.lenis;
    };
  }, []);

  return lenisRef.current;
}
