'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import konectus from '@/assets/konectus_landing.png';
import yardsale from '@/assets/yardsaletresurehunter_landing.png';

export default function Projects() {
  const t = useTranslations('Projects');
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

  const cardVariants = {
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
      },
    },
  };

  const projects = [
    {
      key: 'konectus',
      url: 'https://konectus.io',
      github: null, // Repo privado
      image: konectus,
      gradient: '',
    },
    {
      key: 'yardsale',
      url: 'https://yardsaletreasurehunter.com',
      github: null, // Repo privado
      image: yardsale,
      gradient: '',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gray-800 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white text-center mb-20"
          >
            {t('title')}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project) => (
              <motion.div
                key={project.key}
                variants={itemVariants}
                whileHover="hover"
                className="group"
              >
                <motion.div
                  variants={cardVariants}
                  className="bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-green-500/50 hover:shadow-green-500/10"
                >
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <Image
                      src={project.image}
                      alt={`${t(`${project.key}.name`)} - Screenshot del proyecto`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={false}
                    />
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`}></div>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors duration-300 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t(`${project.key}.visit`)}
                      </a>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {t(`${project.key}.name`)}
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-4">
                      {t(`${project.key}.description`)}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-300 font-semibold flex items-center gap-2 transition-colors duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t(`${project.key}.visit`)}
                      </a>
                      
                      <div className="flex gap-2">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-lg transition-colors duration-300"
                          aria-label={`Visitar ${t(`${project.key}.name`)}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-lg transition-colors duration-300"
                            aria-label={`Ver código de ${t(`${project.key}.name`)} en GitHub`}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        ) : (
                          <span 
                            className="p-2 bg-gray-600 text-gray-500 rounded-lg cursor-not-allowed"
                            title="Repositorio privado"
                            aria-label="Repositorio privado"
                          >
                            <Github className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
