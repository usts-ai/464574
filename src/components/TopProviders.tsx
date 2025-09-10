import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiMapPin, FiClock, FiHeart } from 'react-icons/fi';

const TopProviders: React.FC = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(item => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const providers = [
    {
      id: 1,
      name: 'Élégance Beauty Salon',
      image: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Coiffure & Beauté',
      rating: 4.9,
      reviewCount: 124,
      address: '15 rue des Fleurs, Paris',
      openTime: '9:00 - 20:00'
    },
    {
      id: 2,
      name: 'Zen & Spa',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Massage & Bien-être',
      rating: 4.8,
      reviewCount: 98,
      address: '8 avenue Relaxante, Lyon',
      openTime: '10:00 - 21:00'
    },
    {
      id: 3,
      name: 'Studio Manucure',
      image: 'https://images.pexels.com/photos/939836/pexels-photo-939836.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Manucure & Pédicure',
      rating: 4.7,
      reviewCount: 86,
      address: '23 rue des Arts, Bordeaux',
      openTime: '9:30 - 19:00'
    },
    {
      id: 4,
      name: 'Clinic Beauté',
      image: 'https://images.pexels.com/photos/6069551/pexels-photo-6069551.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Soins esthétiques',
      rating: 4.9,
      reviewCount: 152,
      address: '42 boulevard Haussmann, Paris',
      openTime: '9:00 - 18:00'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-10"
        >
          <div>
            <h2 className="text-3xl font-bold mb-2">Top Prestataires</h2>
            <p className="text-gray-600">Les prestataires les mieux notés près de chez vous</p>
          </div>
          <motion.button 
            className="mt-4 md:mt-0 px-6 py-2 rounded-full border border-[#40E0D0] text-[#40E0D0] font-medium hover:bg-[#40E0D0] hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous
          </motion.button>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {providers.map((provider) => (
            <motion.div
              key={provider.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-md transition-shadow hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={provider.image} 
                  alt={provider.name} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <button 
                  onClick={() => toggleFavorite(provider.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/70 backdrop-blur-sm hover:bg-white"
                >
                  <FiHeart 
                    size={18} 
                    className={favorites.includes(provider.id) ? "fill-red-500 text-red-500" : "text-gray-700"} 
                  />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs">
                      {provider.category}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{provider.name}</h3>
                  <div className="flex items-center">
                    <FiStar className="text-yellow-400 mr-1" size={16} />
                    <span className="text-sm font-medium">{provider.rating}</span>
                    <span className="text-xs text-gray-500 ml-1">({provider.reviewCount})</span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FiMapPin className="mr-2 text-gray-400" size={14} />
                    <span>{provider.address}</span>
                  </div>
                  <div className="flex items-center">
                    <FiClock className="mr-2 text-gray-400" size={14} />
                    <span>{provider.openTime}</span>
                  </div>
                </div>
                
                <motion.button 
                  className="w-full mt-4 py-2.5 rounded-lg bg-[#40E0D0] text-white font-medium hover:bg-[#00BFFF] transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Prendre rendez-vous
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TopProviders;
