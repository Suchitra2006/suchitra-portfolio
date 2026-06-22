import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const emailAddress = 'suchitramanyam2006@gmail.com';

  const connections = [
    {
      index: '01',
      label: 'EMAIL ADDRESS',
      value: emailAddress,
      url: `mailto:${emailAddress}`
    },
    {
      index: '02',
      label: 'LINKEDIN PROFILE',
      value: 'linkedin.com/in/suchitra-manyam-897511333',
      url: 'https://www.linkedin.com/in/suchitra-manyam-897511333'
    },
    {
      index: '03',
      label: 'PORTFOLIO WEBSITE',
      value: 'suchitramanyam.netmaxin.in',
      url: 'https://suchitramanyam.netmaxin.in'
    }
  ];

  return (
    <section 
      id="contact" 
      className="relative min-h-screen bg-forest-deep text-cream py-24 px-6 md:px-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Decorative Glow Spots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] glow-spot-1 pointer-events-none opacity-30" />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-20 my-auto">
        
        {/* Left Side: Statement */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-mustard font-bold mb-4 block">
            06 // Initiate Connection
          </span>
          
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream leading-tight tracking-tight mb-8">
            Let's build <br />
            <span className="text-mustard">beautiful</span> things <br />
            <span className="italic font-light text-cream-light">together.</span>
          </h2>

          <p className="font-sans text-base text-cream/70 font-light leading-relaxed max-w-md">
            Whether you want to discuss a software engineering role, a creative coding partnership, or explore machine learning algorithms and digital gardens, feel free to reach out.
          </p>
        </div>

        {/* Right Side: Large Editorial Links */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-mustard font-bold block mb-4 border-b border-cream/10 pb-4">
            Direct Channels
          </span>
          
          <div className="flex flex-col">
            {connections.map((conn, idx) => (
              <motion.a 
                key={idx}
                href={conn.url}
                target={conn.url.startsWith('mailto:') ? '_self' : '_blank'}
                rel="noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group flex flex-col md:flex-row md:items-center justify-between py-4 md:py-8 border-b border-cream/10 hover:border-mustard/40 transition-colors duration-300 interactive-hover"
              >
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                  <span className="font-sans text-[10px] tracking-widest text-cream/30 uppercase">
                    {conn.index} // {conn.label}
                  </span>
                  <span className="font-serif text-lg sm:text-3xl md:text-4xl font-semibold text-cream-light group-hover:text-mustard transition-colors duration-300">
                    {conn.value}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 md:w-6 h-6 text-cream/30 group-hover:text-mustard group-hover:translate-x-1.5 group-hover:-translate-y-1.5 transition-all duration-300 self-end md:self-auto mt-4 md:mt-0" />
              </motion.a>
            ))}
          </div>
        </div>

      </div>

      {/* Footer Credits area */}
      <div className="max-w-7xl mx-auto w-full border-t border-cream/10 pt-8 mt-16 flex flex-col md:flex-row items-center justify-between gap-6 relative z-20 text-[11px] font-sans tracking-widest text-cream/40 uppercase">
        <div className="flex items-center gap-1.5">
          <span>Manyam Suchitra</span>
          <span className="text-mustard">✦</span>
          <span>Creative Portfolio 2026</span>
        </div>
        
        {/* Subtle Flower vector illustration */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="text-mustard opacity-60 w-5 h-5"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M6,12A2,2 0 0,1 8,10A2,2 0 0,1 10,12A2,2 0 0,1 8,14A2,2 0 0,1 6,12M12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20M18,12A2,2 0 0,1 16,14A2,2 0 0,1 14,12A2,2 0 0,1 16,10A2,2 0 0,1 18,12Z" />
          </svg>
        </motion.div>


      </div>

    </section>
  );
}
