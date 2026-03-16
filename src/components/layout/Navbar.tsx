import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { cn } from '../../utils/cn';
import { MagneticButton } from '../ui/MagneticButton';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
      >
        <div 
          className={cn(
            "flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 max-w-5xl w-full",
            isScrolled 
              ? "glass-panel bg-dark-card/50 shadow-[0_0_30px_rgba(0,240,255,0.05)] border-neon-cyan/20" 
              : "bg-transparent"
          )}
        >
          {/* Logo */}
          <a 
            href="#"
            className="font-heading font-extrabold text-2xl tracking-tighter text-white hover:text-neon-cyan transition-colors"
          >
            KH<span className="text-neon-cyan">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white relative group overflow-hidden rounded-full"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute inset-0 bg-neon-cyan/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out" />
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <MagneticButton 
                variant="primary" 
                size="sm"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Talk
              </MagneticButton>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-40 flex items-center justify-center px-4 pt-24 pb-10 bg-dark-bg/95 backdrop-blur-xl"
          >
            <div className="w-full max-w-sm flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-heading font-bold text-gray-400 hover:text-white hover:text-gradient transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-8 w-full">
                <MagneticButton 
                  className="w-full text-xl" 
                  size="lg"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Let's Talk
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
