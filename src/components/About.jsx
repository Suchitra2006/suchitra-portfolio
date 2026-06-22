import React from 'react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/aboutimage.webp';

export default function About() {
  const badges = [
    '✦ Frontend Developer',
    '✿ Cybersecurity Enthusiast',
    '✸ UI/UX Creative',
    '★ Blockchain Explorer',
    '♦ IoT Learner'
  ];

  return (
    <section 
      id="about" 
      className="relative min-h-screen bg-cream text-forest py-24 px-6 md:px-12 overflow-hidden paper-texture"
    >
      {/* Decorative Blur Spots for Warm Cream background */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[130px] glow-spot-cream-1 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full blur-[130px] glow-spot-cream-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-20">
        
        {/* Left Side: Editorial Story Layout */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-clay font-bold mb-4 block">
              01 // The Story
            </span>
            
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-forest-deep tracking-tight mb-8 leading-tight">
              Hello, I'm Suchitra!
            </h2>
            
            <div className="space-y-6 font-sans text-base md:text-lg text-forest/80 font-light leading-relaxed max-w-2xl">
              <p>
                I am an aspiring Computer Science Engineer (2023–2027) with a strong interest in IoT, Cybersecurity, and Blockchain Technology. Passionate about creating secure, scalable, and user-friendly applications, I enjoy combining technical problem-solving with modern digital experiences.
              </p>
              
              <p className="font-serif italic text-xl text-clay leading-relaxed">
                "Designing secure digital experiences where creativity meets technology."
              </p>
              
              <p>
                My journey revolves around full-stack development, creative UI design, debugging, testing, and building impactful solutions that merge innovation with functionality.
              </p>
            </div>

            {/* Specialized Area Badges */}
            <div className="flex flex-wrap gap-2.5 mt-8 mb-4 max-w-2xl">
              {badges.map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-forest-deep text-cream hover:bg-mustard hover:text-forest-deep font-sans text-[10px] md:text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-cream/10 shadow-sm transition-all duration-300 whitespace-nowrap cursor-pointer interactive-hover"
                >
                  {badge}
                </motion.div>
              ))}
            </div>

            {/* Asymmetrical Stats Grid */}
            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-forest/10 mt-10">
              <div>
                <h3 className="font-serif text-xl font-bold text-forest-deep">B.Tech CSE</h3>
                <p className="font-sans text-xs uppercase tracking-widest text-forest/60 mt-1">2023 – 2027</p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-forest-deep">IoT · Cyber Security · Blockchain</h3>
                <p className="font-sans text-xs uppercase tracking-widest text-forest/60 mt-1">Specializations</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Creative Framed Portrait */}
        <div className="lg:col-span-5 relative flex justify-center py-12 lg:py-0">
          
          <div className="relative w-[280px] h-[360px] md:w-[320px] md:h-[420px]">
            
            {/* Background clay-colored frame block (asymmetrical offset) */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 12, y: 12 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute inset-0 bg-clay rounded-3xl"
            />

            {/* Image frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 rounded-3xl overflow-hidden border-2 border-forest-deep shadow-xl group z-10"
            >
              <img
                src={aboutImg}
                alt="Suchi portrait artwork"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover brightness-95 transition-all duration-700 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-forest/10 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
            </motion.div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
