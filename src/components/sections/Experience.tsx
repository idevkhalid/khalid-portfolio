import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../../data/content';
import { FiBriefcase } from 'react-icons/fi';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">
            Where I've <span className="text-gradient">Been.</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          
          {/* Main glowing timeline line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-neon-cyan via-neon-purple to-transparent md:-translate-x-1/2 opacity-30 rounded-full blur-[1px]" />

          {content.experience.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Center Dot Indicator */}
              <div className="absolute left-4 md:left-1/2 top-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-dark-bg border-2 border-neon-cyan flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,240,255,0.4)] md:transform-gpu">
                <FiBriefcase className="text-neon-cyan w-3 h-3" />
              </div>

              {/* Desktop Spacer */}
              <div className="hidden md:block w-5/12" />

              {/* Content Card */}
              <div className="w-full md:w-5/12 pl-16 md:pl-0">
                <div className="glass-panel p-8 rounded-3xl hover:border-neon-purple/40 hover:shadow-[0_0_30px_rgba(112,0,255,0.1)] transition-all duration-300 group">
                  
                  <span className="inline-block px-3 py-1 bg-white/5 font-mono text-neon-cyan text-xs font-medium rounded-full mb-6">
                    {exp.duration}
                  </span>
                  
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
                    {exp.role}
                  </h3>
                  
                  <h4 className="text-lg font-medium text-neon-purple mb-6 flex items-center">
                    {exp.company}
                  </h4>
                  
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start leading-relaxed">
                        <span className="mr-3 text-white/20 mt-1">▹</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
