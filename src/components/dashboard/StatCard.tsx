import React from 'react';
import { motion } from 'framer-motion';
import { FaShield, FaFileAlt, FaCheckCircle, FaChartLine } from 'react-icons/fa';
import CountUp from 'react-countup';
import Card from '../ui/Card';

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  icon: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, delay = 0 }) => {
  const getIcon = () => {
    switch (icon) {
      case 'shield':
        return <FaShield className="text-red-500" />;
      case 'document':
        return <FaFileAlt className="text-blue-400" />;
      case 'check':
        return <FaCheckCircle className="text-green-500" />;
      case 'chart':
      default:
        return <FaChartLine className="text-purple-500" />;
    }
  };
  
  return (
    <Card delay={delay}>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
            <div className="flex items-end gap-1">
              <motion.h3 
                className="text-2xl font-bold text-white"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <CountUp end={value} duration={2} separator=" " />
              </motion.h3>
              <motion.span 
                className={`text-sm font-medium mb-0.5 ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: delay + 0.4 }}
                viewport={{ once: true }}
              >
                {change >= 0 ? '+' : ''}{change}%
              </motion.span>
            </div>
          </div>
          <motion.div 
            className="w-10 h-10 rounded-lg bg-navy-700 flex items-center justify-center"
            initial={{ rotate: -30, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            transition={{ delay: delay + 0.2, type: 'spring' }}
            viewport={{ once: true }}
            whileHover={{ rotate: 15, scale: 1.1 }}
          >
            {getIcon()}
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-4 w-full bg-navy-700 h-1 rounded-full overflow-hidden"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ delay: delay + 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600" 
            style={{ width: `${Math.min(Math.abs(change) + 50, 100)}%` }} 
          />
        </motion.div>
      </div>
    </Card>
  );
};

export default StatCard;
