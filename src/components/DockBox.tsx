import React from 'react';
import { motion } from 'motion/react';

interface DockBoxProps {
  children: React.ReactNode;
  className?: string;
  hoverScale?: number;
  delay?: number;
}

const DockBox: React.FC<DockBoxProps> = ({ 
  children, 
  className = '', 
  hoverScale = 1.05,
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: hoverScale, y: -2 }}
      className={`
        relative bg-white/80 backdrop-blur-sm border border-white/20 
        rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300
        before:absolute before:inset-0 before:bg-gradient-to-br 
        before:from-white/40 before:via-white/20 before:to-transparent 
        before:rounded-3xl before:pointer-events-none
        ${className}
      `}
    >
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Floating shadow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-3xl blur-xl scale-105 opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10" />
    </motion.div>
  );
};

export default DockBox;