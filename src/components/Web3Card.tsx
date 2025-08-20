import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface Web3CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  delay?: number;
}

const Web3Card: React.FC<Web3CardProps> = ({ 
  icon, 
  title, 
  description, 
  gradient, 
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ 
        y: -10,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      className="group relative"
    >
      <div className="glass rounded-2xl p-8 h-full relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
        
        {/* Content */}
        <div className="relative z-10">
          <motion.div
            className="w-16 h-16 bg-gradient-to-r from-web3-blue to-web3-purple rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
          >
            {icon}
          </motion.div>
          
          <h3 className="text-2xl font-bold mb-4 group-hover:text-web3-blue transition-colors duration-300">
            {title}
          </h3>
          
          <p className="text-gray-300 leading-relaxed">
            {description}
          </p>
        </div>
        
        {/* Hover Border Effect */}
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-web3-blue/30 transition-all duration-300" />
      </div>
    </motion.div>
  );
};

export default Web3Card; 