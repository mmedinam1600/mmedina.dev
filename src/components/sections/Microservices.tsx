'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Server, 
  Cloud, 
  Database, 
  Zap, 
  Layers,
  Globe,
  Shield,
  ArrowRight
} from 'lucide-react';
import { Icon } from '@iconify/react';

export default function Microservices() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

      const microservicesFeatures = [
        {
          icon: <Icon icon="simple-icons:fastapi" className="w-8 h-8" />,
          title: "FastAPI & Ruby on Rails",
          description: "Diseño e implementación de microservicios con FastAPI y Ruby on Rails, optimizando performance y escalabilidad.",
          color: "from-green-500 to-green-600"
        },
        {
          icon: <Icon icon="simple-icons:amazonaws" className="w-8 h-8" />,
          title: "Amazon SQS FIFO",
          description: "Implementación de colas FIFO para comunicación asíncrona entre microservicios, asegurando procesamiento ordenado.",
          color: "from-blue-500 to-blue-600"
        },
        {
          icon: <Icon icon="simple-icons:mongodb" className="w-8 h-8" />,
          title: "MongoDB & PostgreSQL",
          description: "Arquitectura de datos híbrida con MongoDB para flexibilidad y PostgreSQL para consistencia transaccional.",
          color: "from-purple-500 to-purple-600"
        },
        {
          icon: <Icon icon="simple-icons:celery" className="w-8 h-8" />,
          title: "Celery & Async Processing",
          description: "Procesamiento asíncrono con Celery para tareas pesadas y mejora de la tolerancia a cargas altas.",
          color: "from-yellow-500 to-yellow-600"
        },
        {
          icon: <Icon icon="simple-icons:rabbitmq" className="w-8 h-8" />,
          title: "Event-Driven Architecture",
          description: "Arquitectura basada en eventos para desacoplamiento total entre servicios y escalabilidad horizontal.",
          color: "from-indigo-500 to-indigo-600"
        },
        {
          icon: <Icon icon="simple-icons:amazoncloudwatch" className="w-8 h-8" />,
          title: "Resilience & Monitoring",
          description: "Implementación de patrones de resiliencia y monitoreo con AWS CloudWatch para observabilidad completa.",
          color: "from-red-500 to-red-600"
        }
      ];

  return (
    <section id="microservices" className="py-24 bg-gray-800 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Especialización en Microservicios
            </h2>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Experto en diseño e implementación de ecosistemas de microservicios resilientes y escalables. 
              He liderado la arquitectura de sistemas que procesan millones de transacciones con alta disponibilidad.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {microservicesFeatures.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900 rounded-xl p-8 border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl p-8 border border-green-500/20">
              <h3 className="text-2xl font-bold text-white mb-4">
                Arquitectura de Microservicios en Producción
              </h3>
              <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
                He diseñado e implementado ecosistemas completos de microservicios que procesan millones de transacciones, 
                con arquitecturas desacopladas, resilientes y altamente escalables.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg font-semibold">
                  +1000x Performance
                </span>
                <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg font-semibold">
                  Event-Driven
                </span>
                <span className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-lg font-semibold">
                  Cloud Native
                </span>
                <span className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-lg font-semibold">
                  Auto-scaling
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
