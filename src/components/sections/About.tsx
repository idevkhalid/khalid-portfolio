import React from 'react';
import { Section } from '../layout/Section';
import { content } from '../../data/content';
import { FiCode, FiSmartphone, FiDatabase } from 'react-icons/fi';
import { motion } from 'framer-motion';

export const About = () => {
  const cards = [
    {
      title: "Android Native",
      icon: <FiSmartphone className="text-brand-primary w-6 h-6" />,
      description: "Building robust native applications using Kotlin and modern Android architecture components."
    },
    {
      title: "Cross-Platform",
      icon: <FiCode className="text-brand-primary w-6 h-6" />,
      description: "Creating seamless experiences across Web, iOS, and Android using Flutter & Dart."
    },
    {
      title: "Backend Integration",
      icon: <FiDatabase className="text-brand-primary w-6 h-6" />,
      description: "Connecting apps to powerful backends like Firebase, Node.js, and SQL databases."
    }
  ];

  return (
    <Section id="about" className="bg-white dark:bg-dark-bg">
      <div className="flex flex-col items-center mb-12">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 dark:text-dark-text mb-4">
          About Me
        </h2>
        <div className="w-20 h-1 bg-brand-primary rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6 text-lg text-gray-600 dark:text-gray-400"
        >
          <p className="leading-relaxed">
            {content.about.description}
          </p>
          
          <div className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <h3 className="font-heading font-semibold text-xl text-gray-900 dark:text-gray-100 mb-2">Education</h3>
            <p className="text-brand-primary font-medium">{content.about.education.degree}</p>
            <p className="text-gray-500 dark:text-gray-400">{content.about.education.university}</p>
            <p className="text-sm text-gray-400 mt-1">Graduated: {content.about.education.graduation}</p>
          </div>
        </motion.div>

        <div className="grid gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white dark:bg-dark-card p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all flex items-start space-x-4"
            >
              <div className="p-3 rounded-lg bg-brand-primary/10 group-hover:bg-brand-primary/20 transition-colors">
                {card.icon}
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
