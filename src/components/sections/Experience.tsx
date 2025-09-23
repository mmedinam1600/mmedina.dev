'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

export default function Experience() {
  const t = useTranslations('Experience');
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const experiences = [
    {
      key: 'nexu',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
    },
    {
      key: 'fairplay',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
    },
    {
      key: 'indava',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <section id="experience" className="py-24 bg-gray-900 px-4">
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

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 to-blue-500"></div>

            <div className="space-y-16">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.key}
                  variants={itemVariants}
                  className="relative flex items-start"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-6 w-4 h-4 bg-gradient-to-r ${exp.color} rounded-full shadow-lg z-10`}>
                    <div className="absolute inset-0 bg-white rounded-full scale-50"></div>
                  </div>

                  {/* Content card */}
                  <div className="ml-20 bg-gray-800 rounded-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-green-500/50 hover:shadow-green-500/10 w-[800px] min-h-[220px] flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-2 bg-gradient-to-r ${exp.color} rounded-lg text-white`}>
                        {exp.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {t(`${exp.key}.company`)}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {t(`${exp.key}.period`)}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-green-400 mb-3">
                      {t(`${exp.key}.position`)}
                    </h4>
                    
                    <div className="text-gray-300 leading-relaxed flex-grow">
                      {t(`${exp.key}.description`).split('\n').map((line, lineIndex) => (
                        <p key={lineIndex} className="mb-2 last:mb-0">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
