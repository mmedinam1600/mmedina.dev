'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';
import { 
  Code, 
  Database, 
  Cloud, 
  GitBranch, 
  Server, 
  Layers,
  Globe,
  Zap
} from 'lucide-react';
import { Icon } from '@iconify/react';

export default function Skills() {
  const t = useTranslations('Skills');
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const skillVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
  };

  const skillCategories = [
    {
      title: 'languages',
      icon: <Code className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
      skills: ['Python', 'TypeScript', 'Ruby', 'Go', 'PL/pgSQL']
    },
    {
      title: 'backend',
      icon: <Server className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      skills: ['FastAPI', 'Ruby on Rails', 'Celery', 'SQS', 'PostgreSQL', 'MongoDB']
    },
    {
      title: 'devops',
      icon: <Layers className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      skills: ['Docker', 'AWS', 'S3', 'CloudWatch', 'EC2', 'Microservices']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-900 px-4">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 bg-gradient-to-r ${category.color} rounded-lg text-white`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {t(category.title)}
                  </h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      variants={skillVariants}
                      whileHover="hover"
                      className="bg-gray-700 hover:bg-gray-600 rounded-lg px-4 py-3 transition-colors duration-300 cursor-default"
                    >
                      <span className="text-gray-300 hover:text-white font-medium">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Icons */}
          <motion.div 
            variants={itemVariants}
            className="mt-20 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-12">Herramientas y Tecnologías</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6 max-w-7xl mx-auto">
              {[
                { name: 'React', icon: <Icon icon="simple-icons:react" className="w-7 h-7" />, color: 'text-blue-400' },
                { name: 'Next.js', icon: <Icon icon="simple-icons:nextdotjs" className="w-7 h-7" />, color: 'text-gray-400' },
                { name: 'FastAPI', icon: <Icon icon="simple-icons:fastapi" className="w-7 h-7" />, color: 'text-green-400' },
                { name: 'Rails', icon: <Icon icon="simple-icons:rubyonrails" className="w-7 h-7" />, color: 'text-red-400' },
                { name: 'PostgreSQL', icon: <Icon icon="simple-icons:postgresql" className="w-7 h-7" />, color: 'text-blue-500' },
                { name: 'MongoDB', icon: <Icon icon="simple-icons:mongodb" className="w-7 h-7" />, color: 'text-green-500' },
                { name: 'AWS', icon: <Icon icon="simple-icons:amazonaws" className="w-7 h-7" />, color: 'text-orange-500' },
                { name: 'TypeScript', icon: <Icon icon="simple-icons:typescript" className="w-7 h-7" />, color: 'text-blue-600' },
              ].map((tool, index) => (
                <motion.div
                  key={tool.name}
                  variants={skillVariants}
                  whileHover="hover"
                  className="flex flex-col items-center gap-3 p-5 bg-gray-800 rounded-xl hover:bg-gray-700 transition-all duration-300 border border-gray-700 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/10 min-h-[120px] justify-center"
                >
                  <div className={`${tool.color} mb-2`}>
                    {tool.icon}
                  </div>
                  <span className="text-sm text-gray-300 font-medium text-center leading-tight">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
