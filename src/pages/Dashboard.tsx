import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StatCard from '../components/dashboard/StatCard';
import AlertList from '../components/dashboard/AlertList';
import LineChart from '../components/dashboard/LineChart';
import BarChart from '../components/dashboard/BarChart';
import PieChart from '../components/dashboard/PieChart';
import ComplianceScores from '../components/dashboard/ComplianceScores';
import { 
  securityAlerts,
  securityStats, 
  dataExfiltrationsOverTime, 
  dataProtectionStats, 
  userRiskDistribution, 
  incidentsByDepartment,
  securityCompliance
} from '../data/securityData';

const Dashboard: React.FC = () => {
  useEffect(() => {
    // Définit la couleur de fond pour toute la page
    document.body.style.backgroundColor = '#0f172a'; // Couleur navy-900 de Tailwind
    document.body.style.color = '#f8fafc'; // Texte clair
    
    return () => {
      // Nettoie les styles au démontage
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-navy-900 text-white">
      <Header />
      
      <main className="flex-grow pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-navy-900"></div>
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")', 
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.3
              }}
            ></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Plateforme de Protection des Données
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Surveillance et protection en temps réel pour vos données sensibles
              </p>
            </motion.div>
            
            <motion.div
              className="inline-flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-full px-1 py-1 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-200 pr-2">Systèmes opérationnels</span>
            </motion.div>
          </div>
          
          <div className="absolute bottom-0 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="fill-navy-900">
              <path fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>
        </section>
        
        {/* Stats Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityStats.map((stat, index) => (
              <StatCard
                key={stat.name}
                title={stat.name}
                value={stat.value}
                change={stat.change}
                icon={stat.icon}
                delay={0.1 + index * 0.1}
              />
            ))}
          </div>
        </section>
        
        {/* Charts Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <LineChart 
              title="Tentatives d'exfiltration de données" 
              subtitle="30 derniers jours"
              data={dataExfiltrationsOverTime} 
              delay={0.2}
            />
            <BarChart
              title="Statistiques de protection des données"
              subtitle="Évolution mensuelle"
              data={dataProtectionStats}
              delay={0.3}
            />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AlertList alerts={securityAlerts} />
            </div>
            <div className="flex flex-col gap-6">
              <PieChart 
                title="Distribution des risques utilisateurs"
                data={userRiskDistribution}
                colors={['#ef4444', '#f59e0b', '#3b82f6']}
                delay={0.4}
              />
              <ComplianceScores 
                scores={securityCompliance} 
                delay={0.5}
              />
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <motion.h2 
              className="text-3xl font-bold mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Fonctionnalités principales
            </motion.h2>
            <motion.p
              className="text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              Notre solution combine détection et prévention pour une protection complète
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Détection et suivi des données",
                description: "Système avancé de découverte et classification des données avec traçabilité complète des mouvements",
                icon: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                delay: 0.1
              },
              {
                title: "Politiques de sécurité dynamiques",
                description: "Mécanismes intelligents d'alerte et de blocage adaptés au contexte d'utilisation des données",
                icon: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                delay: 0.2
              },
              {
                title: "Gestion des risques internes (UEBA)",
                description: "Profilage comportemental des utilisateurs et détection d'anomalies en temps réel",
                icon: "https://images.unsplash.com/photo-1541728472741-03e45a58cf88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                delay: 0.3
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="bg-navy-800 rounded-xl overflow-hidden border border-navy-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-500/30 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: feature.delay, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent z-10"></div>
                  <img 
                    src={feature.icon} 
                    alt={feature.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Prêt à sécuriser vos données sensibles?
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
                Déployez notre solution DLP et IRM en quelques minutes et protégez vos actifs les plus précieux
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.button 
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Demander une démonstration
                </motion.button>
                <motion.button 
                  className="px-6 py-3 bg-navy-800 text-white font-medium rounded-lg hover:bg-navy-700 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Découvrir notre documentation
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
