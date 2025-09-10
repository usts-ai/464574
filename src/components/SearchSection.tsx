import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiCalendar, FiClock, FiFilter } from 'react-icons/fi';

const SearchSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('services');
  
  const tabVariants = {
    inactive: { color: '#6B7280', backgroundColor: 'transparent' },
    active: { color: '#40E0D0', backgroundColor: 'rgba(64, 224, 208, 0.1)' }
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-lg p-6 -mt-28 relative z-20"
        >
          {/* Tabs */}
          <div className="flex flex-wrap justify-center mb-6">
            <motion.button
              animate={activeTab === 'services' ? 'active' : 'inactive'}
              variants={tabVariants}
              transition={{ type: 'tween' }}
              onClick={() => setActiveTab('services')}
              className="px-5 py-2 mx-1 rounded-full font-medium text-sm sm:text-base"
            >
              Services
            </motion.button>
            <motion.button
              animate={activeTab === 'prestataires' ? 'active' : 'inactive'}
              variants={tabVariants}
              transition={{ type: 'tween' }}
              onClick={() => setActiveTab('prestataires')}
              className="px-5 py-2 mx-1 rounded-full font-medium text-sm sm:text-base"
            >
              Prestataires
            </motion.button>
            <motion.button
              animate={activeTab === 'proches' ? 'active' : 'inactive'}
              variants={tabVariants}
              transition={{ type: 'tween' }}
              onClick={() => setActiveTab('proches')}
              className="px-5 py-2 mx-1 rounded-full font-medium text-sm sm:text-base"
            >
              À proximité
            </motion.button>
          </div>

          {/* Search form */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un service..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#40E0D0] focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="md:col-span-3">
              <div className="relative">
                <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <select className="w-full appearance-none pl-12 pr-10 py-4 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#40E0D0] focus:border-transparent text-gray-700">
                  <option>Paris</option>
                  <option>Lyon</option>
                  <option>Marseille</option>
                  <option>Bordeaux</option>
                  <option>Lille</option>
                </select>
              </div>
            </div>
            
            <div className="md:col-span-4">
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center space-x-2 p-4 rounded-xl border border-gray-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#40E0D0]">
                  <FiCalendar className="text-gray-500" />
                  <span className="text-gray-700">Date</span>
                </button>
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center space-x-2 p-4 rounded-xl bg-[#40E0D0] text-white hover:bg-[#00BFFF]"
                >
                  <FiSearch className="text-white" />
                  <span>Rechercher</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Popular searches */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Populaires:</span>
            {['Massage relaxant', 'Coupe de cheveux', 'Manucure', 'Soins visage'].map((item, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200"
              >
                {item}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Current location and filters on mobile */}
      <motion.div 
        className="flex justify-between items-center max-w-4xl mx-auto mt-6 px-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center text-sm text-gray-600">
          <FiMapPin className="mr-1 text-[#40E0D0]" />
          <span>Paris, France</span>
          <button className="ml-2 text-[#40E0D0] font-medium">Changer</button>
        </div>
        <button className="flex items-center space-x-1 bg-white p-2 rounded-lg shadow-sm">
          <FiFilter size={16} className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filtres</span>
        </button>
      </motion.div>
    </section>
  );
};

export default SearchSection;
