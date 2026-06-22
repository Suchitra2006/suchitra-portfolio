import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ArrowUpRight } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Manager',
      company: 'Netmaxin Group',
      link: 'https://suchitramanyam.netmaxin.in',
      period: 'March 2024 – Present',
      type: 'Leadership',
      icon: <Briefcase className="w-5 h-5 text-mustard" />,
      color: 'border-mustard/30 hover:border-mustard',
      details: [
        'Led team workflow, encouraged innovative ideas, and ensured rigorous testing/bug fixing for consistent high-quality project delivery.',
        'Managed cross-functional teams to deliver high-impact projects aligned with company goals and vision.',
        'Directed strategic projects and promoted innovative technology solutions.'
      ],
      tech: ['Team Leadership', 'Project Delivery', 'Workflow Optimization', 'Quality Assurance']
    }
  ];

  return (
    <section 
      id="experience" 
      className="relative min-h-screen bg-forest-dark py-24 px-6 md:px-12 flex items-center justify-center overflow-hidden"
    >
      {/* Editorial Giant Background Word */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-[0.03]">
        <h1 className="text-[20vw] font-serif text-cream font-bold">
          JOURNEY
        </h1>
      </div>

      {/* Glow Spots */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[130px] glow-spot-1 pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full blur-[130px] glow-spot-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Editorial Headers */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-mustard font-bold mb-4 block">
              04 // Professional Archive
            </span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-cream tracking-tight leading-tight">
              Work & Contributions.
            </h2>
            <p className="font-sans text-sm md:text-base text-cream/60 mt-6 font-light leading-relaxed max-w-sm">
              An archive of my professional leadership, team management, and project execution at Netmaxin Group.
            </p>
            <div className="mt-8 hidden lg:block">
              <div className="h-[1px] w-24 bg-cream/20 mb-4" />
              <span className="font-sans text-[10px] uppercase tracking-widest text-cream/40">
                ✦ Focus // Leadership · Quality · Innovation
              </span>
            </div>
          </div>

          {/* Right Column: Experience Card */}
          <div className="lg:col-span-8 relative pl-4 sm:pl-8">
            
            {/* The vertical timeline thread line - styled to only cover the single item height */}
            <div className="absolute left-[15px] sm:left-[27px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-mustard via-clay to-cream/10" />

            <div className="space-y-12">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative group"
                >
                  {/* Timeline Node dot */}
                  <div className="absolute -left-[24px] sm:-left-[36px] top-4 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-forest-dark border-2 border-cream/20 flex items-center justify-center group-hover:border-mustard group-hover:scale-110 transition-all duration-300 z-10 shadow-lg">
                    <div className="w-2.5 h-2.5 rounded-full bg-cream group-hover:bg-mustard transition-colors duration-300" />
                  </div>

                  {/* Card Container */}
                  <div className={`ml-6 sm:ml-8 bg-forest-deep/60 backdrop-blur-sm border rounded-3xl p-6 sm:p-8 transition-all duration-500 hover:shadow-2xl hover:bg-forest-deep/80 hover:-translate-y-1 ${exp.color}`}>
                    
                    {/* Header: Title, Type Badge & Period */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-cream/10 pb-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-forest/40 rounded-2xl border border-cream/5 text-mustard group-hover:scale-110 transition-transform duration-300">
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream group-hover:text-mustard transition-colors duration-300">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            {exp.link ? (
                              <a 
                                href={exp.link}
                                target="_blank"
                                rel="noreferrer"
                                className="font-sans text-xs uppercase tracking-wider text-clay-light hover:text-mustard font-medium flex items-center gap-1 transition-colors duration-200"
                              >
                                {exp.company}
                                <ArrowUpRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <span className="font-sans text-xs uppercase tracking-wider text-cream/60 font-medium">
                                {exp.company}
                              </span>
                            )}
                            <span className="text-cream/20 text-xs">•</span>
                            <span className="bg-mustard/10 border border-mustard/20 text-mustard text-[9px] tracking-widest uppercase px-2 py-0.5 rounded font-sans font-semibold">
                              {exp.type}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Period calendar display */}
                      <div className="flex items-center gap-2 text-cream/40 font-sans text-xs sm:text-sm self-start sm:self-center">
                        <Calendar className="w-4 h-4 text-cream/30" />
                        <span className="font-light tracking-wide">{exp.period}</span>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-3.5 mb-6 text-cream/80 font-sans text-sm font-light leading-relaxed list-none pl-0">
                      {exp.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-3">
                          <span className="text-mustard text-xs mt-1.5 select-none">✦</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technology Used */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-cream/5">
                      {exp.tech.map((tag, tIdx) => (
                        <span 
                          key={tIdx}
                          className="bg-forest-dark/40 text-cream/70 font-sans text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full border border-cream/5 group-hover:border-cream/10 transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
