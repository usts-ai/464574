import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiBell, FiMapPin, FiClock, FiStar, FiSmartphone } from 'react-icons/fi';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: <FiCalendar size={24} />,
      title: 'Réservation instantanée',
      description: 'Réservez en quelques clics et recevez une confirmation immédiate. Plus d\'appels téléphoniques ou d\'attente.',
      color: '#40E0D0',
      delay: 0.1
    },
    {
      id: 2,
      icon: <FiBell size={24} />,
      title: 'Rappels intelligents',
      description: 'Recevez des notifications personnalisées avant vos rendez-vous pour ne jamais les manquer.',
      color: '#DEB887',
      delay: 0.2
    },
    {
      id: 3,
      icon: <FiMapPin size={24} />,
      title: 'Géolocalisation',
      description: 'Trouvez les meilleurs prestataires près de chez vous grâce à notre système de géolocalisation avancé.',
      color: '#00BFFF',
      delay: 0.3
    },
    {
      id: 4,
      icon: <FiClock size={24} />,
      title: 'Disponibilité en temps réel',
      description: 'Consultez les créneaux disponibles en temps réel et choisissez celui qui vous convient le mieux.',
      color: '#FFA500',
      delay: 0.4
    },
    {
      id: 5,
      icon: <FiStar size={24} />,
      title: 'Évaluations vérifiées',
      description: 'Consultez les avis authentiques d\'autres utilisateurs pour faire le meilleur choix.',
      color: '#9370DB',
      delay: 0.5
    },
    {
      id: 6,
      icon: <FiSmartphone size={24} />,
      title: 'Application mobile intuitive',
      description: 'Une interface utilisateur simple et élégante pour une expérience de réservation fluide et agréable.',
      color: '#20B2AA',
      delay: 0.6
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Des fonctionnalités qui simplifient votre vie</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Notre application de réservation est conçue pour rendre votre expérience aussi fluide et intuitive que possible,
            avec des outils puissants qui vous font gagner du temps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: feature.delay }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-transparent transition-all"
            >
              <div 
                className="w-14 h-14 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: `${feature.color}15` }}
              >
                <div className="text-2xl" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#00BFFF" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full bg-[#40E0D0] text-white font-medium text-lg shadow-lg"
          >
            Découvrir toutes nos fonctionnalités
          </motion.button>
        </motion.div>

        {/* Mobile App Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 relative max-w-md mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#40E0D0]/20 to-[#00BFFF]/20 rounded-full blur-3xl transform -translate-y-1/4 scale-150 z-0"></div>
          
          <motion.div 
            className="relative z-10 bg-gradient-to-br from-black to-gray-800 rounded-[3rem] p-3 shadow-2xl overflow-hidden"
            animate={{ 
              y: [0, -8, 0],
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 6,
              ease: "easeInOut"
            }}
          >
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-2xl"></div>
            <div className="bg-white rounded-[2.5rem] overflow-hidden aspect-[9/19]">
              <img 
                src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="App mobile preview" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
