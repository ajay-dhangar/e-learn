import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  gradient?: boolean;
  className?: string;
}

export const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  children, 
  gradient = true,
  className = '' 
}) => {
  const gradientClasses = gradient
    ? 'bg-gradient-to-br from-blue-600 via-purple-600 to-emerald-600'
    : 'bg-gray-900 dark:bg-gray-800';

  return (
    <section className={`relative py-20 px-6 text-white overflow-hidden ${gradientClasses} ${className}`}>
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-6xl mx-auto text-center">
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
};