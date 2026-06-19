import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LogoLoader({ onComplete }) {
  const [isDrawn, setIsDrawn] = useState(false);
  const [isShined, setIsShined] = useState(false);

  useEffect(() => {
    // 1. Wait for path drawing to finish (2.2 seconds)
    const drawTimer = setTimeout(() => {
      setIsDrawn(true);
    }, 2200);

    // 2. Wait for the shine sweep to finish (total 3.7 seconds)
    const completeTimer = setTimeout(() => {
      setIsShined(true);
      if (onComplete) onComplete();
    }, 3700);

    return () => {
      clearTimeout(drawTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center py-6 select-none">
      {/* Background radial gold glow behind the logo card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isDrawn ? 0.25 : 0.05, scale: isDrawn ? 1.1 : 1 }}
        transition={{ duration: 1.5 }}
        className="absolute w-48 h-64 bg-gold/15 blur-[60px] rounded-full pointer-events-none -z-10"
      />

      {/* Styled vertical Rolls-Royce luxury card badge */}
      <div 
        className={`relative w-[130px] h-[210px] bg-[#0E0E10]/95 border flex items-center justify-center overflow-hidden rounded-sm transition-all duration-1000 ${
          isDrawn 
            ? 'shadow-[0_0_40px_rgba(201,164,106,0.2)] border-gold/30' 
            : 'border-white/5'
        }`}
      >
        {/* SVG Drawing Canvas */}
        <svg
          width="120"
          height="200"
          viewBox="0 0 120 200"
          className="z-10"
        >
          {/* Outer Rounded Rect Border */}
          <motion.rect
            x="5"
            y="5"
            width="110"
            height="190"
            rx="5"
            stroke="#C9A46A"
            strokeWidth="1.75"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Inner Rounded Rect Border */}
          <motion.rect
            x="9"
            y="9"
            width="102"
            height="182"
            rx="2.5"
            stroke="#C9A46A"
            strokeWidth="0.75"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />

          {/* Top Divider */}
          <motion.line
            x1="9"
            y1="38"
            x2="111"
            y2="38"
            stroke="#C9A46A"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.5 }}
          />

          {/* Bottom Divider */}
          <motion.line
            x1="9"
            y1="162"
            x2="111"
            y2="162"
            stroke="#C9A46A"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.5 }}
          />

          {/* Top Text "ROLLS" */}
          <motion.text
            x="60"
            y="26"
            textAnchor="middle"
            fill="#F8F8F6"
            fontSize="9.5"
            letterSpacing="3.8"
            fontFamily="Playfair Display, serif"
            fontWeight="400"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            ROLLS
          </motion.text>

          {/* Bottom Text "ROYCE" */}
          <motion.text
            x="60"
            y="181"
            textAnchor="middle"
            fill="#F8F8F6"
            fontSize="9.5"
            letterSpacing="3.8"
            fontFamily="Playfair Display, serif"
            fontWeight="400"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            ROYCE
          </motion.text>

          {/* --- Monogram Double R --- */}
          {/* Left R - Stem */}
          <motion.path
            d="M 43, 50 v 76"
            stroke="#C9A46A"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: 'easeInOut', delay: 0.8 }}
          />

          {/* Left R - Loop */}
          <motion.path
            d="M 43, 50 c 16, 0, 22, 6, 22, 18 c 0, 12, -6, 18, -22, 18"
            stroke="#C9A46A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut', delay: 1.0 }}
          />

          {/* Left R - Leg */}
          <motion.path
            d="M 43, 86 c 8, 0, 10, 10, 18, 40"
            stroke="#C9A46A"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 1.2 }}
          />

          {/* Right R - Stem */}
          <motion.path
            d="M 59, 66 v 76"
            stroke="#F8F8F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: 'easeInOut', delay: 1.3 }}
          />

          {/* Right R - Loop */}
          <motion.path
            d="M 59, 66 c 16, 0, 22, 6, 22, 18 c 0, 12, -6, 18, -22, 18"
            stroke="#F8F8F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut', delay: 1.5 }}
          />

          {/* Right R - Leg */}
          <motion.path
            d="M 59, 102 c 8, 0, 10, 10, 18, 40"
            stroke="#F8F8F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 1.7 }}
          />
        </svg>

        {/* Ambient Silver/Gold Shine Sweep Overlay (Triggers once when drawing completes) */}
        <AnimatePresence>
          {isDrawn && !isShined && (
            <motion.div
              initial={{ left: '-150%' }}
              animate={{ left: '250%' }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut'
              }}
              className="absolute top-0 w-[60%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-30deg] pointer-events-none z-20"
            />
          )}
        </AnimatePresence>

        {/* Gloss Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/5 pointer-events-none z-0" />
      </div>
    </div>
  );
}
