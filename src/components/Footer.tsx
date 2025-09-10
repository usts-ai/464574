import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-[#40E0D0]/90 to-[#00BFFF]/90 text-white pt-12 pb-6 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section 1: Logo et Description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <motion.h2 
              className="text-2xl font-bold mb-4"
              whileHover={{ scale: 1.05 }}
            >
              RéservFacile
            </motion.h2>
            <p className="mb-6 text-white/90">
              Simplifiez vos réservations de services beauté, bien-être et santé. Une application moderne pour des rendez-vous sans stress.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<FiFacebook />} />
              <SocialIcon icon={<FiTwitter />} />
              <SocialIcon icon={<FiInstagram />} />
            </div>
          </motion.div>

          {/* Section 2: Liens rapides */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <FooterLink text="Accueil" />
              <FooterLink text="Services" />
              <FooterLink text="Prestataires" />
              <FooterLink text="À propos" />
              <FooterLink text="Comment ça marche" />
              <FooterLink text="Blog" />
            </ul>
          </motion.div>

          {/* Section 3: Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <FiPhone className="mr-3" />
                <span>01 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3" />
                <span>contact@reservfacile.fr</span>
              </li>
              <li className="flex items-start">
                <FiMapPin className="mr-3 mt-1" />
                <span>123 Avenue des Applications<br />75000 Paris, France</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright et mentions légales */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-white/20 mt-8 pt-6 text-sm text-center md:text-left md:flex md:justify-between"
        >
          <p>© 2025 RéservFacile. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:underline">Politique de confidentialité</a>
            <a href="#" className="hover:underline">Conditions d'utilisation</a>
            <a href="#" className="hover:underline">Mentions légales</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

const SocialIcon: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <motion.a 
    href="#" 
    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
    whileTap={{ scale: 0.9 }}
  >
    {icon}
  </motion.a>
);

const FooterLink: React.FC<{ text: string }> = ({ text }) => (
  <li>
    <motion.a 
      href="#" 
      className="hover:text-white/70"
      whileHover={{ x: 5 }}
      transition={{ type: 'tween' }}
    >
      {text}
    </motion.a>
  </li>
);

export default Footer;
