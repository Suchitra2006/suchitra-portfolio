import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, GitBranch } from 'lucide-react';
import apiFuzzerImg from '../assets/api_fuzzer.webp';
import portfolioSiteImg from '../assets/portfolio_site.webp';

export default function Projects() {
  const projects = [
    {
      title: 'Chaos API Fuzzer',
      type: 'Business Logic Attacker',
      description: 'Developed an automated security testing tool for APIs using OpenAPI (Swagger) specifications. The system generates edge-case API requests, detects business logic vulnerabilities, identifies authorization bypass issues, and analyzes invalid state transitions. Provides clear vulnerability reports with fix recommendations to strengthen API security.',
      image: apiFuzzerImg,
      tech: ['Python', 'APIs', 'Cybersecurity', 'Swagger / OpenAPI'],
      live: 'https://suchitramanyam.netmaxin.in',
      github: 'https://github.com/barigedisaisantoshkumar-ctrl/Chaos-API-Fuzzer',
      accent: 'border-clay/20 text-clay'
    },
    {
      title: 'Personal Portfolio Website',
      type: 'Creative Web Experience',
      description: 'Designed and developed a responsive personal portfolio website with modern UI/UX principles. Features include a responsive frontend, smooth interactions, optimized performance, mobile-friendly layouts, integrated RESTful APIs, and backend-driven contact forms.',
      image: portfolioSiteImg,
      tech: ['React', 'Tailwind CSS', 'REST APIs', 'JavaScript'],
      live: 'https://suchitramanyam.netmaxin.in',
      accent: 'border-mustard/40 text-mustard'
    }
  ];

  return (
    <section 
      id="projects" 
      className="relative min-h-screen bg-cream text-forest py-24 px-6 md:px-12 paper-texture border-b border-forest/10"
    >
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] rounded-full blur-[140px] glow-spot-cream-1 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] rounded-full blur-[140px] glow-spot-cream-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="mb-20 md:mb-28 text-left">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-clay font-bold mb-4 block">
            03 // Selected Exhibits
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-forest-deep tracking-tight leading-none">
            Engineered Systems.
          </h2>
          <p className="font-sans text-sm md:text-base text-forest/60 max-w-md mt-4 font-light">
            A showcasing of core software engineering, system architecture, and cybersecurity deployments.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-32 md:space-y-48">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                
                {/* Visual Image Preview (Asymmetric Layouts) */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-7 relative ${
                    isEven ? 'order-1' : 'order-1 lg:order-2'
                  }`}
                >
                  {/* Decorative Frame */}
                  <div className="absolute -inset-2 rounded-3xl border border-forest/10 scale-98 pointer-events-none z-10" />
                  
                  {/* Image Container with crop & zoom effect */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border border-forest-deep/10 group cursor-pointer">
                    
                    {/* Orange color-burn film shadow filter */}
                    <div className="absolute inset-0 bg-clay/20 mix-blend-color-burn z-20 pointer-events-none group-hover:opacity-0 transition-opacity duration-700" />
                    
                    <img 
                      src={project.image} 
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                    />

                    {/* Glowing Accent Badge */}
                    <div className="absolute top-4 left-4 bg-forest-deep/95 text-cream text-[9px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full border border-cream/10 backdrop-blur-sm z-30 flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-2.5 h-2.5 text-mustard" />
                      <span>{project.type}</span>
                    </div>

                  </div>
                </motion.div>

                {/* Narrative Details */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isEven ? 'order-2' : 'order-2 lg:order-1'
                  }`}
                >
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-clay/80 font-bold mb-2">
                    EXHIBIT // 0{idx + 1}
                  </span>

                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-forest-deep tracking-tight mb-6 leading-tight hover:text-clay transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm md:text-base text-forest/75 font-light leading-relaxed mb-8">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {project.tech.map((tag) => (
                      <span 
                        key={tag}
                        className="bg-forest-deep/5 text-forest font-sans text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-md border border-forest/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-6 border-t border-forest/10 pt-6">
                    <a 
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-forest-deep hover:text-clay font-semibold transition-colors duration-300 interactive-hover"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Launch Exhibit</span>
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-forest/60 hover:text-clay font-semibold transition-colors duration-300 interactive-hover"
                      >
                        <GitBranch className="w-4 h-4" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                  </div>

                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
