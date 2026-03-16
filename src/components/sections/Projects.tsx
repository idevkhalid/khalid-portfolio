import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { content } from '../../data/content';
import { cn } from '../../utils/cn';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative z-10 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">
            Featured <span className="text-gradient">Work.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            A curated selection of my most impactful mobile applications.
          </p>
        </div>

        <div className="space-y-32">
          {content.projects.map((project, index) => (
            <div 
              key={project.title} 
              className={cn(
                "flex flex-col md:flex-row items-center gap-12 lg:gap-20",
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              )}
            >
              
              {/* Image / Abstract Visual block */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="w-full md:w-1/2 relative group perspective"
              >
                <div className="relative rounded-[2.5rem] overflow-hidden glass-panel aspect-[4/3] group-hover:shadow-[0_0_50px_rgba(0,240,255,0.15)] transition-all duration-700 transform-gpu group-hover:scale-[1.02]">
                  {/* Abstract placeholder for project image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-dark-bg flex items-center justify-center overflow-hidden">
                    <div className="absolute w-[200%] h-[200%] bg-[conic-gradient(from_0deg_at_50%_50%,rgba(0,240,255,0.1)_0deg,transparent_60deg,transparent_300deg,rgba(112,0,255,0.1)_360deg)] animate-[spin_10s_linear_infinite]" />
                    <span className="font-heading font-black text-6xl text-white/5 uppercase transform -rotate-12 select-none">
                      {project.platform.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Content block */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="w-full md:w-1/2 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-neon-purple/10 text-neon-purple rounded-full text-xs font-bold tracking-wider uppercase border border-neon-purple/20">
                    {project.platform}
                  </span>
                </div>
                
                <h3 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6 group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
                
                <div className="glass-panel p-6 rounded-2xl mb-8 relative z-10">
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <ul className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-400">
                      <span className="text-neon-cyan mr-2 mt-1">▹</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-6 mt-auto">
                  <div className="flex flex-wrap gap-2 flex-1">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-gray-500 text-sm font-medium">#{tag}</span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-white/10 hover:text-white transition-colors text-gray-400">
                        <FiGithub size={22} />
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-neon-cyan/10 text-neon-cyan rounded-xl hover:bg-neon-cyan/20 transition-all font-semibold font-heading">
                        <span>Live Demo</span>
                        <FiExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
