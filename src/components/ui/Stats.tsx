import React from 'react';
import { motion } from 'framer-motion';

interface Stat {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

interface StatsProps {
  stats: Stat[];
  className?: string;
}

export const Stats: React.FC<StatsProps> = ({ stats, className = '' }) => {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 ${className}`}>
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          {stat.icon && (
            <div className="flex justify-center mb-4 text-blue-600 dark:text-blue-400">
              {stat.icon}
            </div>
          )}
          <motion.div
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2"
            whileInView={{ scale: [1, 1.1, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {stat.value}
          </motion.div>
          <p className="text-gray-600 dark:text-gray-300 font-medium">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
};