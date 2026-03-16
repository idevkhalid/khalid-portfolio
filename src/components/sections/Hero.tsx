import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { content } from '../../data/content';
import { MagneticButton } from '../ui/MagneticButton';
import { Button } from '../ui/Button';

export const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Content Column */}
        <div className="flex flex-col items-start text-left flex-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-3 glass-panel px-4 py-2 rounded-full text-sm font-medium mb-8 text-gray-300"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-80"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-cyan shadow-[0_0_10px_#00f0ff]"></span>
            </span>
            <span className="tracking-wide uppercase text-xs">Available for hiring</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-[7.5rem] leading-[1.1] font-heading font-extrabold tracking-tighter text-white mb-6"
          >
            Mobile <br /> 
            <span className="text-gradient drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">Engineer.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="border-l-4 border-neon-cyan pl-6 mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-2">
              I'm <span className="text-white font-bold">{content.hero.name}</span>
            </h2>
            <p className="max-w-xl text-lg text-gray-400 text-balance leading-relaxed">
              Crafting immersive, high-performance native <span className="text-gray-200">Android</span> and <span className="text-gray-200">Flutter</span> applications that blur the line between utility and art.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <a href="#projects">
              <MagneticButton size="lg">
                <span className="mr-2">Explore Work</span>
                <FiArrowRight />
              </MagneticButton>
            </a>
            <div className="flex items-center space-x-6 ml-2">
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" className="p-3 glass-panel rounded-full text-gray-400 hover:text-white hover:border-neon-cyan transition-all group">
                <FiGithub size={20} className="group-hover:drop-shadow-[0_0_8px_#00f0ff]" />
              </a>
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 glass-panel rounded-full text-gray-400 hover:text-white hover:border-neon-purple transition-all group">
                <FiLinkedin size={20} className="group-hover:drop-shadow-[0_0_8px_#7000ff]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Visualizer Column */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex-1 hidden md:flex items-center justify-center relative"
        >
          {/* Abstract App Mockup frame */}
          <div className="relative w-[300px] h-[600px] rounded-[3rem] p-4 glass-panel border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20 overflow-hidden transform rotate-[-5deg] hover:rotate-0 transition-transform duration-700">
            {/* Screen Inner */}
            <div className="w-full h-full bg-dark-bg rounded-[2.25rem] overflow-hidden relative border border-white/5 flex flex-col justify-between p-6">
              {/* App Fake Header */}
              <div className="flex justify-between items-center mb-8">
                <div className="w-12 h-4 rounded-full bg-white/10" />
                <div className="w-8 h-8 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f0ff] animate-pulse" />
                </div>
              </div>

              {/* Fake Code / Activity */}
              <div className="space-y-4 mb-auto">
                 <div className="w-3/4 h-6 rounded-md bg-white/5" />
                 <div className="w-1/2 h-6 rounded-md bg-white/5" />
                 <div className="w-full h-24 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-white/5" />
              </div>

              {/* Floating UI Elements inside */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-6 right-6 h-20 glass-panel rounded-2xl flex items-center justify-center border-neon-cyan/30"
              >
                <span className="text-neon-cyan font-bold tracking-widest uppercase text-sm drop-shadow-[0_0_5px_#00f0ff]">
                  System Active
                </span>
              </motion.div>
            </div>
            {/* Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-30" />
          </div>

          {/* Abstract background elements */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-neon-purple/20 rounded-full border-dashed z-10"
          />
        </motion.div>
      </div>
    </section>
  );
};
