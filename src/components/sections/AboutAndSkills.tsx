import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../../data/content';
import { FiCode, FiSmartphone, FiDatabase, FiAward, FiStar } from 'react-icons/fi';
import { cn } from '../../utils/cn';

const BentoCard = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className={cn(
      "glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-neon-cyan/30 transition-colors duration-500",
      className
    )}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10 h-full flex flex-col">
      {children}
    </div>
  </motion.div>
);

export const AboutAndSkills = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-4">
            The <span className="text-gradient">Arsenal.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            Everything I use to turn coffee into scalable architecture and fluid interfaces.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          
          {/* Main About Bio (Spans 2x2) */}
          <BentoCard className="md:col-span-2 lg:col-span-2 row-span-2 flex flex-col justify-center" delay={0.1}>
            <FiStar className="text-neon-purple w-8 h-8 mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Passionate Coder</h3>
            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              {content.about.description}
            </p>
            <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-white font-medium">{content.about.education.degree}</p>
                <p className="text-sm text-gray-400">{content.about.education.university}</p>
              </div>
              <span className="px-3 py-1 bg-neon-cyan/10 text-neon-cyan rounded-full text-sm font-bold">
                {content.about.education.graduation}
              </span>
            </div>
          </BentoCard>

          {/* Android Native Card */}
          <BentoCard className="bg-gradient-to-br from-[#0F172A] to-[#1E1B4B]" delay={0.2}>
            <div className="flex-1">
              <div className="w-12 h-12 rounded-2xl bg-neon-cyan/10 flex items-center justify-center mb-4">
                <FiSmartphone className="text-neon-cyan w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Android Native</h3>
              <p className="text-sm text-gray-400">Kotlin, Jetpack, Modern Architecture.</p>
            </div>
            {/* Visual flair */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-neon-cyan/20 blur-2xl rounded-full" />
          </BentoCard>

          {/* Cross Platform Card */}
          <BentoCard delay={0.3}>
            <div className="flex-1">
              <div className="w-12 h-12 rounded-2xl bg-neon-purple/10 flex items-center justify-center mb-4">
                <FiCode className="text-neon-purple w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Cross Platform</h3>
              <p className="text-sm text-gray-400">Flutter, Dart, Write once run anywhere.</p>
            </div>
          </BentoCard>

          {/* Backend Card */}
          <BentoCard className="md:col-span-1 lg:col-span-2" delay={0.4}>
            <div className="flex items-center h-full gap-6">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <FiDatabase className="text-white w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Backend Integration</h3>
                <p className="text-gray-400">Firebase, React, SQL & APIs.</p>
              </div>
            </div>
          </BentoCard>

          {/* Languages Stack Marquee */}
          <BentoCard className="md:col-span-3 lg:col-span-4 h-[120px] overflow-hidden flex flex-col justify-center border-neon-cyan/20 bg-[#0A0F1C]" delay={0.5}>
            <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-[#0A0F1C] to-transparent z-10" />
            <div className="absolute right-0 w-32 h-full bg-gradient-to-l from-[#0A0F1C] to-transparent z-10" />
            
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="flex whitespace-nowrap gap-8 items-center"
            >
              <div className="flex gap-16 items-center px-8">
                {[...content.skills[0].items, ...content.skills[1].items, ...content.skills[2].items, ...content.skills[0].items, ...content.skills[1].items].map((skill, i) => (
                  <span key={i} className="text-2xl md:text-3xl font-heading font-bold text-transparent text-outline hover:text-white transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </BentoCard>
          
        </div>
      </div>
    </section>
  );
};
