import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiSearch, FiUser, FiCalendar, FiBell } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 shadow-md backdrop-blur-md' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className="container mx-auto flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="text-2xl font-bold text-[#40E0D0]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            RéservFacile
          </motion.div>
        </motion.div>

        {/* Navigation pour desktop */}
        <motion.nav 
          className="hidden md:flex space-x-6 items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.1 }}
        >
          <NavLink href="#" text="Accueil" />
          <NavLink href="#" text="Services" />
          <NavLink href="#" text="Prestataires" />
          <NavLink href="#" text="À propos" />
          
          <motion.div 
            className="ml-4 p-2 rounded-full bg-[#40E0D0] text-white cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiSearch size={20} />
          </motion.div>
        </motion.nav>

        {/* Boutons d'action pour desktop */}
        <motion.div 
          className="hidden md:flex items-center space-x-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button 
            className="px-4 py-2 rounded-full bg-[#DEB887] text-white font-medium shadow-md"
            whileHover={{ scale: 1.05, backgroundColor: '#00BFFF' }}
            whileTap={{ scale: 0.95 }}
          >
            Connexion
          </motion.button>
          <motion.button 
            className="px-4 py-2 rounded-full bg-[#40E0D0] text-white font-medium shadow-md"
            whileHover={{ scale: 1.05, backgroundColor: '#FFA500' }}
            whileTap={{ scale: 0.95 }}
          >
            Réserver
          </motion.button>
        </motion.div>

        {/* Bouton menu mobile */}
        <motion.button 
          className="md:hidden text-[#40E0D0]"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </motion.button>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <motion.div 
          className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden px-4 py-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="flex flex-col space-y-4">
            <a href="#" className="py-2 text-gray-800 hover:text-[#40E0D0] transition-colors">Accueil</a>
            <a href="#" className="py-2 text-gray-800 hover:text-[#40E0D0] transition-colors">Services</a>
            <a href="#" className="py-2 text-gray-800 hover:text-[#40E0D0] transition-colors">Prestataires</a>
            <a href="#" className="py-2 text-gray-800 hover:text-[#40E0D0] transition-colors">À propos</a>
            
            <div className="flex space-x-2 pt-4">
              <button className="flex-1 px-4 py-2 rounded-full bg-[#DEB887] text-white font-medium shadow-md">
                Connexion
              </button>
              <button className="flex-1 px-4 py-2 rounded-full bg-[#40E0D0] text-white font-medium shadow-md">
                Réserver
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Bottom navigation bar pour mobile */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] md:hidden flex justify-around py-2 px-4"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <BottomNavItem icon={<FiCalendar size={22} />} text="Réserver" active />
        <BottomNavItem icon={<FiSearch size={22} />} text="Rechercher" />
        <BottomNavItem icon={<FiBell size={22} />} text="Alertes" />
        <BottomNavItem icon={<FiUser size={22} />} text="Profil" />
      </motion.div>
    </motion.header>
  );
};

const NavLink: React.FC<{ href: string; text: string }> = ({ href, text }) => (
  <motion.a 
    href={href}
    className="text-gray-800 hover:text-[#40E0D0] font-medium transition-colors"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {text}
  </motion.a>
);

const BottomNavItem: React.FC<{ icon: React.ReactNode; text: string; active?: boolean }> = ({ 
  icon, 
  text,
  active = false
}) => (
  <motion.div 
    className={`flex flex-col items-center ${active ? 'text-[#40E0D0]' : 'text-gray-500'}`}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    <div>{icon}</div>
    <div className="text-xs mt-1">{text}</div>
  </motion.div>
);

export default Header;
