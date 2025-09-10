import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCalendar, FiMapPin, FiClock } from 'react-icons/fi';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] md:min-h-[80vh] flex items-center overflow-hidden pt-16 pb-10">
      {/* Background image avec effet de parallaxe */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ 
            scale: 1, 
            y: [0, -5, 0],
          }}
          transition={{ 
            scale: { duration: 0.8 },
            y: { repeat: Infinity, duration: 6, ease: "easeInOut" } 
          }}
          className="w-full h-full"
        >
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: "url('https://images.pexels.com/photos/4558720/pexels-photo-4558720.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
              filter: "brightness(0.5)"
            }}
          />
        </motion.div>
      </div>
      
      {/* Contenu principal */}
      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Réservez vos soins beauté et bien-être en quelques clics
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-white/90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Trouvez les meilleurs prestataires près de chez vous et prenez rendez-vous instantanément, 24h/24 et 7j/7.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#00BFFF" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-[#40E0D0] text-white font-medium text-lg shadow-lg flex items-center justify-center"
            >
              Réserver maintenant <FiArrowRight className="ml-2" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#DEB887" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-md text-white font-medium text-lg border border-white/30 shadow-lg"
            >
              Explorer les services
            </motion.button>
          </motion.div>

          {/* Statistics */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white mt-6 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <StatCard 
              icon={<FiMapPin />}
              number="500+"
              text="Prestataires"
            />
            <StatCard 
              icon={<FiCalendar />}
              number="10 000+"
              text="Rendez-vous par mois"
            />
            <StatCard 
              icon={<FiClock />}
              number="24/7"
              text="Réservation disponible"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Vague décorative au bas */}
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden z-10">
        <svg
          viewBox="0 0 1440 120"
          className="absolute bottom-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <motion.path
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            d="M0,64L48,69.3C96,75,192,85,288,90.7C384,96,480,96,576,80C672,64,768,32,864,32C960,32,1056,64,1152,69.3C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="#ffffff"
          ></motion.path>
        </svg>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, number: string, text: string }> = ({ icon, number, text }) => (
  <motion.div 
    className="flex flex-col items-center p-4 rounded-xl backdrop-blur-sm bg-white/10"
    whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
  >
    <div className="text-[#40E0D0] text-2xl mb-2">{icon}</div>
    <div className="text-2xl font-bold mb-1">{number}</div>
    <div className="text-sm text-white/80">{text}</div>
  </motion.div>
);

export default Hero;
