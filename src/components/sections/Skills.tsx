import React from 'react';
import { Section } from '../layout/Section';
import { content } from '../../data/content';
import { motion } from 'framer-motion';

export const Skills = () => {
  return (
    <Section id="skills" className="bg-gray-50 dark:bg-dark-card/50">
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 dark:text-dark-text mb-4">
          Technical Skills
        </h2>
        <div className="w-20 h-1 bg-brand-primary rounded-full mb-6" />
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg">
          A comprehensive overview of my technological toolkit and proficiencies.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {content.skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white dark:bg-dark-card rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            {/* Soft background glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl group-hover:bg-brand-primary/10 transition-colors" />

            <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-gray-100 mb-6 relative z-10 flex items-center">
              <span className="w-2 h-2 rounded-full bg-brand-primary mr-3" />
              {skillGroup.category}
            </h3>
            <ul className="space-y-3 relative z-10">
              {skillGroup.items.map((skill) => (
                <li key={skill} className="flex items-center text-gray-600 dark:text-gray-400 group/item">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600 mr-3 group-hover/item:bg-brand-primary transition-colors" />
                  <span className="group-hover/item:text-brand-primary dark:group-hover/item:text-brand-primary transition-colors cursor-default">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
