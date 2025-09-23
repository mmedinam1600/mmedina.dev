'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import miguelMedina from '@/assets/MiguelMedina.jpeg';

export default function About() {
  const t = useTranslations('About');
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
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

  return (
    <section id="about" className="py-24 bg-gray-800 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="space-y-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t('title')}
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              {t('description')}
            </p>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/25 transition-shadow duration-300 p-1">
                <div className="w-72 h-72 bg-gray-700 rounded-full flex items-center justify-center p-1">
                  <div className="w-64 h-64 bg-gray-600 rounded-full overflow-hidden">
                    <Image
                      src={miguelMedina}
                      alt="Miguel Medina - Microservices Architect"
                      width={256}
                      height={256}
                      className="w-full h-full object-cover rounded-full"
                      style={{ objectPosition: 'center 35%' }}
                      priority
                    />
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-500 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-400 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 -left-8 w-4 h-4 bg-green-300 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
