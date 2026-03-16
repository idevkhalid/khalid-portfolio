import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

interface ProjectCardProps {
  project: {
    title: string;
    platform: string;
    description: string;
    features: string[];
    link: string;
    github: string;
    tags: string[];
  };
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-dark-card rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full"
    >
      {/* Soft gradient header */}
      <div className="h-2 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-80 group-hover:opacity-100 transition-opacity" />
      
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-brand-primary mb-2 block">
              {project.platform}
            </span>
            <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-gray-100 truncate group-hover:text-brand-primary transition-colors">
              {project.title}
            </h3>
          </div>
          <div className="flex space-x-3 text-gray-500 dark:text-gray-400">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors" aria-label="GitHub Repository">
                <FiGithub size={20} />
              </a>
            )}
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors" aria-label="Live Demo">
                <FiExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Feature List */}
        <div className="mb-6 space-y-2">
          {project.features.slice(0, 3).map((feature, i) => (
            <div key={i} className="flex items-start text-xs text-gray-500 dark:text-gray-500">
              <span className="mr-2 text-brand-primary opacity-60 mt-0.5">▪</span>
              <span>{feature}</span>
            </div>
          ))}
          {project.features.length > 3 && (
            <div className="text-xs text-gray-400 dark:text-gray-600 italic">
              And more...
            </div>
          )}
        </div>

        {/* Tags footer */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium bg-gray-50 dark:bg-dark-bg text-gray-600 dark:text-gray-400 rounded-md whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
