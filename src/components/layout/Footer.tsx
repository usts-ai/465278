import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaShieldAlt, 
  FaLinkedin, 
  FaTwitter, 
  FaGithub, 
  FaEnvelope, 
  FaLock, 
  FaFileAlt, 
  FaUserShield 
} from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <motion.footer
      className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <FaUserShield className="text-white text-xl" />
              </div>
              <span className="text-white font-bold text-xl">CyberGuard</span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Solution SaaS innovante dédiée à la protection des données sensibles en temps réel. 
              Détection et prévention avancées pour sécuriser votre environnement numérique.
            </p>
            <div className="flex space-x-4 mt-4">
              <motion.a 
                href="#" 
                className="text-blue-400 hover:text-blue-300"
                whileHover={{ scale: 1.2 }}
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-blue-400 hover:text-blue-300"
                whileHover={{ scale: 1.2 }}
              >
                <FaLinkedin size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-blue-400 hover:text-blue-300"
                whileHover={{ scale: 1.2 }}
              >
                <FaGithub size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Column 2 - Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              {[
                { name: 'Dashboard', icon: <FaShieldAlt /> },
                { name: 'Documentation', icon: <FaFileAlt /> },
                { name: 'Centre de sécurité', icon: <FaLock /> },
                { name: 'Contactez-nous', icon: <FaEnvelope /> }
              ].map((item, i) => (
                <motion.li 
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2">
              {[
                'Protection DLP',
                'Gestion IRM',
                'Détection UEBA',
                'Classification automatisée',
                'Conformité réglementaire'
              ].map((item, i) => (
                <motion.li 
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Restez informé</h3>
            <p className="text-gray-300 text-sm mb-4">
              Inscrivez-vous à notre newsletter pour recevoir les dernières actualités en cybersécurité.
            </p>
            <div className="flex mt-2">
              <input
                type="email"
                placeholder="Votre email"
                className="bg-navy-700 text-gray-300 px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
              <motion.button
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-r-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                OK
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} CyberGuard SaaS. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            {['Politique de confidentialité', 'Conditions d\'utilisation', 'Mentions légales'].map((item) => (
              <a key={item} href="#" className="text-gray-400 hover:text-white text-sm">
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
