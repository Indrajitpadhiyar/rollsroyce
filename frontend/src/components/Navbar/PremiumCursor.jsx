import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function PremiumCursor() {
  const [hoverState, setHoverState] = useState('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  // Motion positions
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs to eliminate lag and mimic heavy luxury tracking
  const springConfig = { damping: 40, stiffness: 300, mass: 0.8 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Enable custom cursor styles on document body
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e) => {
      // Find closest interactive element
      const target = e.target.closest('a, button, select, [role="button"], .interactive-luxury');
      if (target) {
        if (target.getAttribute('data-cursor-text')) {
          setHoverState('text');
          setCursorText(target.getAttribute('data-cursor-text'));
        } else if (target.classList.contains('cursor-magnetic') || target.tagName === 'BUTTON' || target.tagName === 'A') {
          setHoverState('hovered');
        } else {
          setHoverState('active');
        }
      } else {
        setHoverState('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  // Render cursor variant styling
  const variants = {
    default: {
      width: 12,
      height: 12,
      backgroundColor: '#C9A46A',
      border: '0px solid transparent',
    },
    hovered: {
      width: 48,
      height: 48,
      backgroundColor: 'transparent',
      border: '1px solid #C9A46A',
    },
    text: {
      width: 80,
      height: 80,
      backgroundColor: 'rgba(10, 10, 10, 0.85)',
      border: '1px solid #C9A46A',
    },
    active: {
      width: 30,
      height: 30,
      backgroundColor: 'transparent',
      border: '1px solid #FFFFFF',
    }
  };

  const currentVariant = variants[hoverState] || variants.default;

  return (
    <>
      {/* Heavy outer spring ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 hidden lg:flex"
        style={{
          x: cursorX,
          y: cursorY,
          ...currentVariant,
        }}
        animate={{
          scale: hoverState !== 'default' ? 1.15 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        {hoverState === 'text' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] tracking-[0.2em] font-sans font-medium text-gold uppercase"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Immediate center pointer dot */}
      <motion.div
        className="fixed w-2 h-2 bg-paper rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: hoverState === 'default' ? 1 : 0,
        }}
      />
    </>
  );
}
