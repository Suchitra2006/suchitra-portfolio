import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Terminal, Sparkles, Shield, Cpu, Code2 } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Development',
      icon: <Code2 className="w-5 h-5 text-mustard" />,
      skills: ['React', 'Next.js', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS', 'C', 'C++', 'Java', 'Python'],
      bgWord: 'BUILD',
      position: 'lg:col-span-4'
    },
    {
      title: 'CS Domains',
      icon: <Cpu className="w-5 h-5 text-clay" />,
      skills: ['Blockchain', 'Cybersecurity', 'IoT', 'Smart Contracts', 'Distributed Ledger', 'PoW / PoS', 'Cryptographic Hashing'],
      bgWord: 'INNOVATE',
      position: 'lg:col-span-4'
    },
    {
      title: 'Tools & Platforms',
      icon: <Sparkles className="w-5 h-5 text-mustard" />,
      skills: ['GitHub', 'VS Code', 'Figma', 'Canva', 'MySQL', 'Swagger / OpenAPI', 'REST APIs'],
      bgWord: 'CREATE',
      position: 'lg:col-span-4'
    }
  ];

  return (
    <section 
      id="skills" 
      className="relative min-h-screen bg-forest-dark py-24 px-6 md:px-12 flex flex-col justify-center overflow-hidden"
    >
      {/* Editorial Background Word */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-[0.02]">
        <h1 className="text-[25vw] font-serif text-cream font-bold">
          CREATE
        </h1>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-20">
        
        {/* Section Heading */}
        <div className="mb-16 md:mb-24">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-mustard font-bold mb-4 block">
            02 // Technical Botanics
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream tracking-tight leading-tight">
            Creative Competencies.
          </h2>
          <p className="font-sans text-sm md:text-base text-cream/60 max-w-md mt-4 font-light">
            A curated taxonomy of my technical toolkits, spanning standard engineering, physics-driven animations, and emerging computer science domains.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, delay: catIdx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`${category.position} relative bg-forest-deep/60 rounded-3xl p-8 md:p-10 border border-cream/5 flex flex-col justify-between overflow-hidden group hover:border-mustard/20 transition-colors duration-500`}
            >
              
              {/* Giant background typography for each block */}
              <div className="absolute -bottom-10 -right-5 select-none pointer-events-none opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-500">
                <span className="text-[8vw] font-serif font-bold text-cream">
                  {category.bgWord}
                </span>
              </div>

              {/* Title & Icon Header */}
              <div>
                <div className="flex items-center gap-3.5 mb-8">
                  <div className="w-10 h-10 rounded-2xl bg-forest/40 border border-cream/5 flex items-center justify-center">
                    {category.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-cream">
                    {category.title}
                  </h3>
                </div>

                {/* Floating Skill Pills container */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skillIdx}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-forest/20 hover:bg-mustard hover:text-forest-deep text-cream-light border border-cream/10 px-4 py-2.5 rounded-full font-sans text-xs font-light tracking-wider transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:border-mustard/30 inline-block interactive-hover"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Minimal footer metadata for styling */}
              <div className="mt-12 flex justify-between items-center text-[10px] font-sans tracking-widest text-cream/30 uppercase border-t border-cream/5 pt-4">
                <span>Domain Class // 0{catIdx + 1}</span>
                <span className="text-mustard">✦ Active</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
