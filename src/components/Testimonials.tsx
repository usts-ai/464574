import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sophie Dubois',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 5,
      text: 'RéservFacile a complètement transformé ma façon de prendre rendez-vous. L\'application est intuitive et j\'ai pu trouver un salon de coiffure extraordinaire près de chez moi en quelques minutes !',
      service: 'Coiffure'
    },
    {
      id: 2,
      name: 'Thomas Martin',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 5,
      text: 'Je recommande vivement cette application à tous ceux qui cherchent des services de qualité. Le système de notation m\'a permis de trouver un masseur professionnel dont je suis très satisfait.',
      service: 'Massage'
    },
    {
      id: 3,
      name: 'Émilie Leroux',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      rating: 4,
      text: 'Une application qui simplifie vraiment la vie ! Les notifications de rappel sont très utiles et j\'apprécie de pouvoir tout gérer depuis mon téléphone. Plus besoin d\'appeler pour prendre ou modifier un rendez-vous !',
      service: 'Manucure'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-[#40E0D0]/10 to-[#00BFFF]/10">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Ce que nos clients disent</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des milliers d'utilisateurs satisfaits ont trouvé les meilleurs services 
            grâce à notre application. Voici leurs témoignages.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Testimonials */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={testimonial.id} 
                testimonial={testimonial} 
                isActive={index === currentIndex}
              />
            ))}
          </div>
          
          {/* Mobile Testimonial Carousel */}
          <div className="md:hidden">
            <TestimonialCard 
              testimonial={testimonials[currentIndex]} 
              isActive={true}
            />
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    currentIndex === index ? 'bg-[#40E0D0]' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>
          </div>
          
          {/* Navigation buttons */}
          <div className="hidden md:block">
            <button 
              onClick={prevTestimonial}
              className="absolute top-1/2 -left-12 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
            >
              <FiChevronLeft size={24} />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute top-1/2 -right-12 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
            >
              <FiChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface TestimonialProps {
  testimonial: {
    id: number;
    name: string;
    image: string;
    rating: number;
    text: string;
    service: string;
  };
  isActive: boolean;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ testimonial, isActive }) => (
  <motion.div 
    className={`bg-white rounded-xl p-6 shadow-md relative z-10 h-full flex flex-col ${
      isActive ? 'ring-2 ring-[#40E0D0]/50' : ''
    }`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
  >
    <div className="mb-4">
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => (
          <FiStar 
            key={i}
            className={`${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} w-5 h-5`}
          />
        ))}
      </div>
      <p className="text-gray-700 italic mb-6">"{testimonial.text}"</p>
    </div>
    
    <div className="mt-auto flex items-center">
      <img 
        src={testimonial.image} 
        alt={testimonial.name} 
        className="w-12 h-12 rounded-full object-cover mr-4"
      />
      <div>
        <h4 className="font-semibold">{testimonial.name}</h4>
        <p className="text-sm text-gray-500">Pour {testimonial.service}</p>
      </div>
    </div>
    
    <div className="absolute -top-2 -right-2 bg-[#40E0D0] text-white text-xs px-2 py-1 rounded-full">
      Vérifié
    </div>
  </motion.div>
);

export default Testimonials;
