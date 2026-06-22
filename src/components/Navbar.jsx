import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import resumePdf from '../assets/Resume.pdf';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];
  const handleMobileNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500">
      {/* Mobile Menu Trigger — top right */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className={`md:hidden fixed top-4 right-4 z-[60] p-2.5 rounded-full border text-cream hover:text-mustard transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-forest/80 backdrop-blur-md border-cream/10 shadow-lg'
            : 'bg-forest-deep/50 border-cream/10'
        }`}
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Outer wrapper with padding, matching magazine composition */}
      <div className="max-w-7xl mx-auto px-6 py-4 md:px-12">
        <motion.nav 
          className={`hidden md:flex items-center justify-center gap-6 px-6 py-3 rounded-full border transition-all duration-300 w-fit mx-auto ${
            isScrolled 
              ? 'bg-forest/80 backdrop-blur-md border-cream/10 shadow-lg' 
              : 'bg-transparent border-transparent'
          }`}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >

          {/* Desktop Nav Items */}
          <div className="flex items-center gap-5">
            {navItems.map((item, i) => (
              <a
                key={item.name}
                href={item.href}
                className="font-sans text-xs uppercase tracking-widest text-cream/70 hover:text-mustard transition-colors relative py-1 group interactive-hover"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-mustard transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Action CTA Button */}
          <div>
            <a
              href={resumePdf}
              download
              className="px-6 py-2.5 bg-mustard hover:bg-mustard/90 text-forest-deep text-xs uppercase font-semibold tracking-widest rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 inline-block interactive-hover"
            >
              Resume
            </a>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden fixed inset-0 w-screen h-screen bg-forest-deep/98 backdrop-blur-lg z-50 flex flex-col justify-center items-center overflow-hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleMobileNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-3xl text-cream hover:text-mustard transition-colors tracking-wide block"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.a
                href={resumePdf}
                download
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 px-8 py-3 bg-mustard hover:bg-mustard/90 text-forest-deep text-sm uppercase font-semibold tracking-widest rounded-full w-fit mx-auto block"
              >
                Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
