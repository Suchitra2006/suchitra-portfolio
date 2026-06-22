import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoveredText, setHoveredText] = useState(false);

  // Motion values for smooth trailing
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring config for luxurious physics lag
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable custom cursor listeners on mobile/tablet
    if (window.innerWidth < 1024) {
      return;
    }

    // Detect mouse presence
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Dynamic hover listeners for links and interactive items
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        (typeof target.getAttribute === 'function' && target.getAttribute('role') === 'button') ||
        (target.classList && target.classList.contains('interactive-hover'));
        
      const isTextItem = 
        target.tagName === 'H1' || 
        target.tagName === 'H2' || 
        (target.classList && target.classList.contains('serif-font'));

      setHovered(!!isInteractive);
      setHoveredText(!!isTextItem);
    };

    window.addEventListener('mouseover', handleMouseOver);

    // Disable system cursor where appropriate
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer soft ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-mustard pointer-events-none z-9999 mix-blend-difference hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovered ? 1.8 : hoveredText ? 2.5 : 1,
          backgroundColor: hovered ? 'rgba(242, 177, 27, 0.2)' : 'rgba(242, 177, 27, 0)',
          borderColor: hoveredText ? '#B86A42' : '#F2B11B',
          borderWidth: hoveredText ? '2px' : '1px',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
      {/* Inner solid core */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-cream rounded-full pointer-events-none z-9999 mix-blend-difference hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovered ? 0.5 : hoveredText ? 4 : 1,
          backgroundColor: hoveredText ? '#EFE6D8' : '#EFE6D8',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      />
    </>
  );
}
