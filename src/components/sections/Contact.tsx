import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../../data/content';
import { FiMail, FiGithub, FiLinkedin, FiArrowUpRight } from 'react-icons/fi';
import { MagneticButton } from '../ui/MagneticButton';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative z-10 overflow-hidden bg-black rounded-t-[3rem] mt-24">
      {/* Immersive glowing orbs specific to footer */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neon-purple/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-neon-cyan/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-heading font-black text-white/90 tracking-tighter hover:text-white transition-colors cursor-default mb-6">
            LET'S <br className="md:hidden" />
            <span className="text-gradient">WORK</span> <br className="hidden md:block" />
            TOGETHER.
          </h2>
          <p className="text-xl md:text-3xl text-gray-400 font-medium max-w-3xl mx-auto">
            Ready to bring your next big mobile application to life?
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="w-full max-w-2xl flex flex-col items-center gap-12"
        >
          {/* Main CTA */}
          <a href={`mailto:${content.contact.email}`} className="w-full group">
            <div className="glass-panel p-6 md:p-10 rounded-[2.5rem] flex items-center justify-between hover:bg-white/10 transition-colors border-white/10 hover:border-neon-cyan/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-neon-cyan/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiMail className="w-8 h-8 text-neon-cyan" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-bold tracking-widest uppercase mb-1">Email Me Directly</p>
                  <p className="text-xl md:text-3xl font-heading font-bold text-white group-hover:text-neon-cyan transition-colors truncate">
                    {content.contact.email}
                  </p>
                </div>
              </div>
              <FiArrowUpRight className="w-10 h-10 text-white/30 group-hover:text-neon-cyan group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </div>
          </a>

          {/* Socials / Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
             <a 
              href={content.contact.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 glass-panel rounded-full flex items-center gap-3 hover:bg-white/10 hover:text-white transition-all group"
            >
               <FiGithub className="w-6 h-6 text-gray-400 group-hover:text-white" />
               <span className="font-heading font-bold text-lg">GitHub Profile</span>
            </a>
            
             <a 
              href={content.contact.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 glass-panel rounded-full flex items-center gap-3 hover:bg-white/10 hover:text-white transition-all group border-white/10 hover:border-neon-purple/50"
            >
               <FiLinkedin className="w-6 h-6 text-neon-purple group-hover:text-white" />
               <span className="font-heading font-bold text-lg text-neon-purple group-hover:text-white">LinkedIn</span>
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
