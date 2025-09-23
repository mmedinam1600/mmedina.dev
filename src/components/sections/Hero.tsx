'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Linkedin, Github, Eye } from 'lucide-react';
import { useTranslations } from 'next-intl';
import CVPreviewModal from '@/components/ui/CVPreviewModal';

export default function Hero() {
  const t = useTranslations('Hero');
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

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
    hidden: { opacity: 0, y: 30 },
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

  const handleCVPreview = () => {
    setIsCVModalOpen(true);
  };

  const handleCVDownload = () => {
    // Crear enlace de descarga
    const link = document.createElement('a');
    link.href = '/CV_Miguel_Medina_ES_21-09-25.pdf';
    link.download = 'CV_Miguel_Medina.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsCVModalOpen(false);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 py-24">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-xl md:text-2xl text-gray-300 font-light">
              {t('greeting')}
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white">
              {t('name')}
            </h1>
          </motion.div>

          {/* Title */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl md:text-3xl lg:text-4xl text-green-400 font-semibold">
              {t('title')}
            </h3>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              {t('description')}
            </p>
            <p className="text-lg md:text-xl text-green-300 font-medium">
              👉 {t('tagline')}
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <motion.button
              onClick={handleCVPreview}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-green-500/25"
            >
              <Eye className="w-5 h-5" />
              {t('preview_cv')}
            </motion.button>
            
            <motion.a
              href="https://www.linkedin.com/in/mmedinam1600/"
              target="_blank"
              rel="noopener noreferrer"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-gray-500/25"
            >
              <Linkedin className="w-5 h-5" />
              {t('linkedin')}
            </motion.a>
            
            <motion.a
              href="https://github.com/mmedinam1600"
              target="_blank"
              rel="noopener noreferrer"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-colors duration-300 shadow-lg hover:shadow-gray-500/25"
            >
              <Github className="w-5 h-5" />
              {t('github')}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* CV Preview Modal */}
      <CVPreviewModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
        onDownload={handleCVDownload}
      />
    </section>
  );
}
