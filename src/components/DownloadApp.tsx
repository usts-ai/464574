import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const DownloadApp: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] text-white overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Texte et boutons */}
          <motion.div 
            className="lg:w-1/2 mb-10 lg:mb-0 relative z-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Téléchargez notre application pour réserver en toute simplicité
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-lg">
              Accédez à tous nos services, suivez vos rendez-vous et recevez des notifications personnalisées directement sur votre smartphone.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center bg-black text-white px-6 py-3 rounded-xl"
              >
                <div className="mr-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.707,9.293l-5-5C12.52,4.105,12.266,4,12,4s-0.52,0.105-0.707,0.293l-5,5C5.898,9.684,5.894,10.317,6.293,10.707 C6.683,11.098,7.317,11.094,7.707,10.707L11,7.414V19c0,0.552,0.447,1,1,1s1-0.448,1-1V7.414l3.293,3.293 C16.48,10.895,16.734,11,17,11c0.266,0,0.52-0.105,0.707-0.293C18.098,10.317,18.095,9.684,17.707,9.293z"></path>
                  </svg>
                </div>
                <div>
                  <div className="text-xs">Télécharger sur</div>
                  <div className="text-base font-semibold">App Store</div>
                </div>
              </motion.a>
              
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center bg-black text-white px-6 py-3 rounded-xl"
              >
                <div className="mr-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.191,12l7.396,7.428L8.001,22l-7-7c-0.586-0.585-0.586-1.535-0.001-2.121l7-7 l2.584,2.584L3.191,12z M21.001,11c0.552,0,1,0.448,1,1s-0.448,1-1,1h-9.001v-2H21.001z"></path>
                  </svg>
                </div>
                <div>
                  <div className="text-xs">Disponible sur</div>
                  <div className="text-base font-semibold">Google Play</div>
                </div>
              </motion.a>
            </div>
            
            <motion.a
              href="#"
              className="inline-flex items-center text-sm font-medium"
              whileHover={{ x: 5 }}
            >
              Comment ça marche <FiArrowRight className="ml-2" />
            </motion.a>
          </motion.div>
          
          {/* Images des téléphones */}
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[500px]">
              {/* Phone 1 */}
              <motion.div
                className="absolute left-0 top-0 z-10"
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [-2, -2, -2]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 5,
                  ease: "easeInOut"
                }}
              >
                <div className="bg-black rounded-[2rem] p-2 shadow-xl">
                  <div className="bg-white rounded-[1.8rem] overflow-hidden w-[200px] aspect-[9/19.5]">
                    <img 
                      src="https://images.pexels.com/photos/6068985/pexels-photo-6068985.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                      alt="Mobile app screen" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
              
              {/* Phone 2 */}
              <motion.div
                className="absolute left-[120px] top-[60px] z-20"
                animate={{ 
                  y: [0, 15, 0],
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 6,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <div className="bg-black rounded-[2rem] p-2 shadow-xl">
                  <div className="bg-white rounded-[1.8rem] overflow-hidden w-[220px] aspect-[9/19.5]">
                    <img 
                      src="https://images.pexels.com/photos/7709242/pexels-photo-7709242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                      alt="Mobile app screen" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
              
              {/* Phone 3 */}
              <motion.div
                className="absolute left-[40px] top-[250px] z-30"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [2, 2, 2]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="bg-black rounded-[2rem] p-2 shadow-xl">
                  <div className="bg-white rounded-[1.8rem] overflow-hidden w-[180px] aspect-[9/19.5]">
                    <img 
                      src="https://images.pexels.com/photos/5409364/pexels-photo-5409364.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                      alt="Mobile app screen" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Cercles décoratifs */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
