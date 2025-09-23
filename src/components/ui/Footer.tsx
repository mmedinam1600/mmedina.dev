'use client';

import { motion } from 'framer-motion';
import { Heart, Code, Coffee, Github, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Icon } from '@iconify/react';

export default function Footer() {
  const t = useTranslations('Footer');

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const technologies = [
    { name: 'Next.js', icon: <Icon icon="simple-icons:nextdotjs" className="w-4 h-4" />, color: 'text-gray-300' },
    { name: 'React', icon: <Icon icon="simple-icons:react" className="w-4 h-4" />, color: 'text-blue-400' },
    { name: 'TypeScript', icon: <Icon icon="simple-icons:typescript" className="w-4 h-4" />, color: 'text-blue-500' },
    { name: 'TailwindCSS', icon: <Icon icon="simple-icons:tailwindcss" className="w-4 h-4" />, color: 'text-cyan-400' },
    { name: 'Framer Motion', icon: <Icon icon="simple-icons:framer" className="w-4 h-4" />, color: 'text-pink-400' },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Made with love section */}
          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-gray-300 text-lg">
                {t('made_with')}
              </span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
                className="text-red-500"
              >
                <Heart className="w-6 h-6 fill-current" />
              </motion.div>
              <span className="text-gray-300 text-lg">
                {t('and')}
              </span>
              <motion.div
                animate={{ 
                  rotate: [0, 15, -15, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
                className="text-yellow-500"
              >
                <Coffee className="w-6 h-6" />
              </motion.div>
            </div>
            
            <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
              {t('description')}
            </p>
          </motion.div>

          {/* Technologies section */}
          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Code className="w-5 h-5 text-green-400" />
              <span className="text-gray-300 font-medium">
                {t('built_with')}
              </span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: index * 0.1,
                    duration: 0.5
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.2 }
                  }}
                  className={`px-3 py-1 bg-gray-800 rounded-full text-sm font-medium ${tech.color} border border-gray-700 hover:border-green-500/50 transition-colors duration-300 flex items-center gap-2`}
                >
                  {tech.icon}
                  {tech.name}
                </motion.span>
              ))}
            </div>

            {/* GitHub Repository Link */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center"
            >
              <motion.a
                href="https://github.com/mmedinam1600/mmedina.dev"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg border border-gray-700 hover:border-green-500/50 transition-all duration-300 text-sm font-medium"
              >
                <Github className="w-4 h-4" />
                {t('view_source')}
                <ExternalLink className="w-3 h-3" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Copyright */}
          <motion.div 
            variants={itemVariants}
            className="pt-6 border-t border-gray-800"
          >
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Miguel Medina. {t('rights_reserved')}
            </p>
            <p className="text-gray-600 text-xs mt-2">
              {t('last_updated')} {new Date().toLocaleDateString('es-ES', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </motion.div>

        </motion.div>
      </div>
    </footer>
  );
}
