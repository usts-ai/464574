import React from 'react';
import { motion } from 'framer-motion';
import { FiScissors, FiHeart, FiSmile, FiActivity, FiSun, FiStar } from 'react-icons/fi';

const ServiceCategories: React.FC = () => {
  const categories = [
    { 
      id: 1, 
      name: 'Coiffure', 
      icon: <FiScissors size={24} />,
      color: '#FF8EB4',
      count: 86
    },
    { 
      id: 2, 
      name: 'Massage', 
      icon: <FiHeart size={24} />,
      color: '#76C7C0',
      count: 64 
    },
    { 
      id: 3, 
      name: 'Manucure', 
      icon: <FiStar size={24} />,
      color: '#F9A17B',
      count: 42
    },
    { 
      id: 4, 
      name: 'Soins visage', 
      icon: <FiSmile size={24} />,
      color: '#9B8BF4',
      count: 53
    },
    { 
      id: 5, 
      name: 'Fitness', 
      icon: <FiActivity size={24} />,
      color: '#7ED7A9',
      count: 29
    },
    { 
      id: 6, 
      name: 'Spa', 
      icon: <FiSun size={24} />,
      color: '#FFD166',
      count: 37
    },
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
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Catégories de services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explorez notre large gamme de services dans les domaines de la beauté, du bien-être et de la santé.
            Trouvez le service parfait pour vous et réservez en quelques clics.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                boxShadow: "0 10px 20px rgba(0,0,0,0.1)" 
              }}
              className="flex flex-col items-center p-5 rounded-xl bg-white border border-gray-100 shadow-sm cursor-pointer"
            >
              <motion.div 
                className="w-14 h-14 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <div className="text-2xl" style={{ color: category.color }}>
                  {category.icon}
                </div>
              </motion.div>
              <h3 className="font-medium text-gray-800">{category.name}</h3>
              <span className="text-sm text-gray-500 mt-1">{category.count} services</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCategories;
