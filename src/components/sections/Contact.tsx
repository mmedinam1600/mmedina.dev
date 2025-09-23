'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { Mail, Linkedin, Github } from 'lucide-react';

export default function Contact() {
  const t = useTranslations('Contact');
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'mmedinam1600@gmail.com',
      href: 'mailto:mmedinam1600@gmail.com',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/mmedinam1600',
      href: 'https://www.linkedin.com/in/mmedinam1600/',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: 'GitHub',
      value: 'github.com/mmedinam1600',
      href: 'https://github.com/mmedinam1600',
      color: 'from-gray-500 to-gray-600',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gray-800 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-12"
          >
            {t('title')}
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 mb-16 max-w-4xl mx-auto leading-relaxed"
          >
            {t('description')}
          </motion.p>

          {/* Contact Methods */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.label}
                href={method.href}
                target={method.label !== 'Email' ? '_blank' : undefined}
                rel={method.label !== 'Email' ? 'noopener noreferrer' : undefined}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="bg-gray-900 hover:bg-gray-700 rounded-xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-300 group text-center hover:shadow-lg hover:shadow-green-500/10"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-lg flex items-center justify-center text-white mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  {method.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {method.label}
                </h3>
                <p className="text-gray-400 text-sm">
                  {method.value}
                </p>
              </motion.a>
            ))}
          </motion.div>


        </motion.div>
      </div>
    </section>
  );
}
