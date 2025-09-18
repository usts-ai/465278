import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';

interface ComplianceScore {
  name: string;
  score: number;
}

interface ComplianceScoresProps {
  scores: ComplianceScore[];
  delay?: number;
}

const ComplianceScores: React.FC<ComplianceScoresProps> = ({ scores, delay = 0 }) => {
  return (
    <Card delay={delay}>
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-6">Scores de conformité</h3>
        
        <div className="space-y-5">
          {scores.map((item, index) => (
            <div key={item.name} className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-300">{item.name}</span>
                <span className="text-white font-medium">{item.score}%</span>
              </div>
              <div className="w-full h-2 bg-navy-600 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full"
                  style={{ 
                    background: `linear-gradient(90deg, 
                      ${item.score > 90 ? '#10b981' : item.score > 80 ? '#3b82f6' : '#f59e0b'} 0%, 
                      ${item.score > 90 ? '#059669' : item.score > 80 ? '#2563eb' : '#d97706'} 100%
                    )` 
                  }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.score}%` }}
                  transition={{ 
                    delay: delay + 0.2 + index * 0.1, 
                    duration: 1,
                    ease: "easeOut" 
                  }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
          ))}
        </div>
        
        <motion.div
          className="mt-6 pt-4 border-t border-navy-700 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: delay + 0.5 }}
          viewport={{ once: true }}
        >
          <span className="text-sm text-gray-400">Dernière mise à jour: 18 Sept. 2025</span>
        </motion.div>
      </div>
    </Card>
  );
};

export default ComplianceScores;
