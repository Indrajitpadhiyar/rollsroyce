import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { Calendar } from 'lucide-react';

export default function FloatingAppointment() {
  const badgeRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic coordinate states
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15 };
  const dX = useSpring(x, springConfig);
  const dY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!badgeRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = badgeRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Calculate distance between mouse and center
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    // Proximity radius check
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    if (distance < 120) {
      x.set(distanceX * 0.45);
      y.set(distanceY * 0.45);
      setIsHovered(true);
    } else {
      x.set(0);
      y.set(0);
      setIsHovered(false);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleClick = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#legacy', { offset: 0, duration: 1.5 });
    } else {
      document.getElementById('legacy')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      ref={badgeRef}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="fixed bottom-8 right-8 z-[900] w-24 h-24 rounded-full flex items-center justify-center cursor-magnetic select-none hidden md:flex"
      style={{
        x: dX,
        y: dY,
      }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Rotating Circular Text SVG */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
          className="absolute w-full h-full"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              />
            </defs>
            <text className="fill-white/70 font-sans uppercase tracking-[0.22em] text-[7px] font-semibold">
              <textPath xlinkHref="#circlePath">
                • book private viewing • goodwood concierge 
              </textPath>
            </text>
          </svg>
        </motion.div>

        {/* Center Chime Button */}
        <motion.div
          animate={{
            scale: isHovered ? 1.15 : 1,
            backgroundColor: isHovered ? '#C9A46A' : 'rgba(10, 10, 10, 0.75)',
            borderColor: isHovered ? '#C9A46A' : 'rgba(201, 164, 106, 0.3)',
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-12 h-12 rounded-full flex items-center justify-center border backdrop-blur-md transition-colors duration-300"
        >
          <Calendar
            className={`w-5 h-5 transition-colors duration-300 ${
              isHovered ? 'text-dark' : 'text-gold'
            }`}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
