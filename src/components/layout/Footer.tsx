import React from 'react';
import { content } from '../../data/content';
import { FiHeart } from 'react-icons/fi';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
        
        <div className="font-heading font-extrabold text-2xl text-white tracking-tighter">
          KH<span className="text-neon-cyan">.</span>
        </div>
        
        <p className="text-gray-500 font-medium text-sm flex items-center">
          Crafted with <FiHeart className="mx-2 text-neon-purple animate-pulse" /> by {content.hero.name}
        </p>

        <p className="text-gray-600 font-medium text-sm">
          &copy; {currentYear} All systems nominal.
        </p>
      </div>
    </footer>
  );
};
