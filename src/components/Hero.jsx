import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Leaf } from 'lucide-react';
import heroImg from '../assets/Hero.webp';

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const { scrollY } = useScroll();
  
  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);
  }, []);

  // Parallax shifts — disabled on mobile (returns static 0)
  const textBgY = useTransform(scrollY, [0, 500], isMobile ? [0, 0] : [0, -120]);
  const textFgY = useTransform(scrollY, [0, 500], isMobile ? [0, 0] : [0, -80]);
  const portraitY = useTransform(scrollY, [0, 500], isMobile ? [0, 0] : [0, -40]);
  const floatersY = useTransform(scrollY, [0, 500], isMobile ? [0, 0] : [0, -150]);

  // Social icons configuration
  const socials = [
    { 
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ), 
      url: 'https://github.com', 
      label: 'GitHub' 
    },
    { 
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ), 
      url: 'https://linkedin.com/in/suchitra-manyam-897511333', 
      label: 'LinkedIn' 
    },
    { icon: <Mail className="w-4 h-4" />, url: 'mailto:suchitramanyam2006@gmail.com', label: 'Email' }
  ];

  // Simplified motion props for mobile
  const mobileMotion = isMobile 
    ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : {};
  return (
    <section id="hero" className="relative min-h-screen bg-gradient-to-b from-forest-deep to-forest flex items-center justify-center overflow-hidden pt-16 lg:pt-0 px-4 sm:px-6 md:px-12">
      
      {/* Editorial Giant Faded Background Word */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-5">
        <h1 className="text-[20vw] font-serif text-cream font-bold tracking-tighter">
          IMAGINE
        </h1>
      </div>

      {/* Decorative Blur Spots (Glow Layers) — hidden on mobile via CSS */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full blur-[120px] glow-spot-1 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] rounded-full blur-[140px] glow-spot-2 pointer-events-none" />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-center py-2 lg:py-0">
        
        {/* Left Side: Editorial Intro & Social Links */}
        <div className="lg:col-span-4 flex flex-col justify-center order-2 lg:order-1 relative z-30">
          
          {/* Asymmetric Paragraph Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: isMobile ? 0.4 : 1.2, delay: isMobile ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 lg:mb-8 max-w-xs sm:max-w-sm md:max-w-md"
          >
            <div className="flex items-center gap-2 mb-2 lg:mb-4">
              <span className="w-6 h-[1px] bg-mustard"></span>
              <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] text-mustard font-semibold">
                Computer Science Student · 2023–2027
              </span>
            </div>

            <p className="font-sans text-sm sm:text-base text-cream-light/75 leading-relaxed mb-3 lg:mb-4">
              Computer Science student passionate about building immersive digital experiences through development, cybersecurity, blockchain innovation, and modern web technologies.
            </p>

            <p className="font-serif text-base sm:text-lg md:text-xl text-cream-light/80 leading-relaxed italic">
              "Blending technology, creativity, and innovation to engineer secure and meaningful digital solutions."
            </p>

            <div className="mt-3 lg:mt-5 space-y-1 font-sans text-xs text-cream/50">
              <p><span className="text-mustard/80 uppercase tracking-widest text-[10px]">Location</span> · Vizianagaram, India</p>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.3 : 1, delay: isMobile ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 lg:gap-6"
          >
            {socials.map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream-light/70 hover:text-mustard hover:border-mustard/40 hover:scale-110 active:scale-95 transition-all duration-300 interactive-hover"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Center/Right: Cinematic Portrait & Overlapping Typography */}
        <div className="lg:col-span-8 relative flex items-center justify-center h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-auto order-1 lg:order-2">
          
          {/* BACKGROUND TEXT LAYER (Outlined, placed behind image) */}
          <motion.div 
            style={isMobile ? {} : { y: textBgY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: isMobile ? 0.4 : 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-10 w-[140%] select-none pointer-events-none text-center lg:text-right right-[-10%] lg:right-[-15%]"
          >
            <h2 className="text-[13vw] lg:text-[10vw] font-serif leading-[0.8] uppercase tracking-tighter text-outline-cream font-bold opacity-60">
              CREATIVE
            </h2>
            <h2 className="text-[13vw] lg:text-[10vw] font-serif leading-[0.8] uppercase tracking-tighter text-outline-cream font-bold opacity-60">
              ENGINEER
            </h2>
          </motion.div>

          {/* CINEMATIC PORTRAIT FRAME */}
          <motion.div
            style={isMobile ? {} : { y: portraitY }}
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            transition={{ duration: isMobile ? 0.5 : 1.4, ease: [0.16, 1, 0.3, 1], delay: isMobile ? 0 : 0.2 }}
            className="relative z-20 w-[210px] h-[280px] sm:w-[260px] sm:h-[340px] md:w-[320px] md:h-[420px] rounded-3xl overflow-hidden shadow-2xl border-4 border-cream/5 hover:border-mustard/40 transition-colors duration-500 group"
          >
            {/* Dark clay/orange hue filter overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-clay/35 via-transparent to-transparent z-10 mix-blend-color-burn" />
            <div className="absolute inset-0 bg-forest/20 z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-700" />
            <img
              src={heroImg}
              alt="Suchi - Creative Engineer Portrait"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
            />
            {/* Subtle soft shadow frame overlay */}
            <div className="absolute inset-0 border border-cream/10 rounded-2xl pointer-events-none z-20" />
          </motion.div>

          {/* FOREGROUND TEXT LAYER (Solid, overlapping the image) */}
          <motion.div 
            style={isMobile ? {} : { y: textFgY }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: isMobile ? 0.4 : 1.6, ease: [0.16, 1, 0.3, 1], delay: isMobile ? 0 : 0.4 }}
            className="absolute z-30 select-none pointer-events-none text-center lg:text-left left-[0%] lg:left-[-10%] bottom-[102%] sm:bottom-[102%] lg:bottom-[20%]"
          >
            <h2 className="text-[6vw] lg:text-[4.5vw] font-serif leading-[0.8] uppercase tracking-tighter text-mustard font-bold drop-shadow-md">
              CODE WITH
            </h2>
            <h2 className="text-[6vw] lg:text-[4.5vw] font-serif leading-[0.8] uppercase tracking-tighter text-cream font-bold pl-[2vw] drop-shadow-md">
              SOUL
            </h2>
          </motion.div>

          {/* PARALLAX FLOATING DECORATIONS — disabled on mobile */}
          {!isMobile && (
            <motion.div style={{ y: floatersY }} className="absolute inset-0 pointer-events-none z-40">
              {/* Floating Autumn Leaf 1 */}
              <motion.div 
                className="absolute top-[15%] left-[20%] text-clay"
                animate={{ y: [0, -12, 0], rotate: [0, 20, -20, 0], scale: [1, 1.1, 0.9, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Leaf className="w-6 h-6" />
              </motion.div>

              {/* Floating Autumn Leaf 2 */}
              <motion.div 
                className="absolute bottom-[25%] right-[15%] text-mustard opacity-80"
                animate={{ y: [0, 15, 0], rotate: [0, -25, 25, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <Leaf className="w-5 h-5" />
              </motion.div>
            </motion.div>
          )}

        </div>
      </div>

      {/* Decorative subtle bottom border line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cream/20 to-transparent" />
    </section>
  );
}
