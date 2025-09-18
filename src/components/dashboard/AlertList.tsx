import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SecurityAlert } from '../../data/securityData';
import Card from '../ui/Card';
import { FaExclamationTriangle, FaExclamationCircle, FaInfoCircle, FaUser, FaBuilding, FaServer, FaEllipsisH } from 'react-icons/fa';

interface AlertListProps {
  alerts: SecurityAlert[];
}

const AlertList: React.FC<AlertListProps> = ({ alerts }) => {
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);
  
  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'critical':
        return <FaExclamationTriangle className="text-red-500" />;
      case 'high':
        return <FaExclamationCircle className="text-orange-500" />;
      case 'medium':
        return <FaExclamationCircle className="text-yellow-500" />;
      case 'low':
      default:
        return <FaInfoCircle className="text-blue-500" />;
    }
  };
  
  const getStatusBadge = (status: string) => {
    const baseClasses = "text-xs px-2 py-1 rounded-full font-medium";
    
    switch (status) {
      case 'new':
        return <span className={`${baseClasses} bg-red-500/20 text-red-400`}>Nouveau</span>;
      case 'investigating':
        return <span className={`${baseClasses} bg-yellow-500/20 text-yellow-400`}>En cours</span>;
      case 'resolved':
        return <span className={`${baseClasses} bg-green-500/20 text-green-400`}>Résolu</span>;
      case 'dismissed':
        return <span className={`${baseClasses} bg-gray-500/20 text-gray-400`}>Ignoré</span>;
      default:
        return null;
    }
  };
  
  return (
    <Card className="h-full">
      <div className="p-5">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">Alertes de sécurité récentes</h3>
          <motion.button 
            className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toutes
          </motion.button>
        </div>
        
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <motion.div 
              key={alert.id}
              className={`bg-navy-700 rounded-lg overflow-hidden border border-navy-600 ${
                expandedAlert === alert.id ? 'ring-2 ring-blue-500/20' : ''
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -2 }}
            >
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setExpandedAlert(expandedAlert === alert.id ? null : alert.id)}
              >
                <div className="flex justify-between">
                  <div className="flex gap-3">
                    <div className="mt-0.5">
                      {getLevelIcon(alert.level)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white">{alert.type}</h4>
                        {getStatusBadge(alert.status)}
                      </div>
                      <p className="text-gray-400 text-sm mt-1">
                        {alert.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    <FaEllipsisH />
                  </div>
                </div>
                
                {expandedAlert === alert.id && (
                  <motion.div 
                    className="mt-4 pt-4 border-t border-navy-600 grid grid-cols-1 md:grid-cols-3 gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2">
                      <FaUser className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-500">Utilisateur</p>
                        <p className="text-sm text-white">{alert.user || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaBuilding className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-500">Département</p>
                        <p className="text-sm text-white">{alert.department || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaServer className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-500">Source</p>
                        <p className="text-sm text-white">{alert.source || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="md:col-span-3 flex justify-end mt-2">
                      <div className="flex gap-2">
                        <motion.button 
                          className="px-3 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Détails
                        </motion.button>
                        <motion.button 
                          className="px-3 py-1 text-xs bg-green-500/20 text-green-400 rounded-full"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Résoudre
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              <div className="h-1 w-full">
                <div 
                  className={`h-full ${
                    alert.level === 'critical' ? 'bg-red-500' :
                    alert.level === 'high' ? 'bg-orange-500' :
                    alert.level === 'medium' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`} 
                  style={{ width: `${
                    alert.level === 'critical' ? '100%' :
                    alert.level === 'high' ? '75%' :
                    alert.level === 'medium' ? '50%' :
                    '25%'
                  }` }} 
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default AlertList;
