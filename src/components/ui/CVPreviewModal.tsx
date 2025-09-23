'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Eye } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CVPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export default function CVPreviewModal({ isOpen, onClose, onDownload }: CVPreviewModalProps) {
  const t = useTranslations('CVPreview');

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2,
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-gray-900 rounded-xl shadow-2xl max-w-6xl w-full mx-4 h-[95vh] sm:h-[90vh] md:h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <div className="flex items-center gap-3">
                <Eye className="w-6 h-6 text-green-400" />
                <h2 className="text-2xl font-bold text-white">
                  {t('title')}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200"
                aria-label="Cerrar previsualización"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* PDF Content */}
            <div className="flex-1 p-6 overflow-hidden">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                <iframe
                  src="/CV_Miguel_Medina_ES_21-09-25.pdf#toolbar=0&navpanes=0&scrollbar=0"
                  className="w-full h-full border-0"
                  title="CV Miguel Medina - Previsualización"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-t border-gray-700 bg-gray-800 gap-4 sm:gap-0">
              <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
                {t('preview_note')}
              </p>
              <div className="flex gap-3 w-full sm:w-auto justify-center sm:justify-end">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors duration-200 rounded-lg hover:bg-gray-700"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={onDownload}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors duration-200"
                >
                  <Download className="w-4 h-4" />
                  {t('download')}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
