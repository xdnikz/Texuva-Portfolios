
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../constants';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-4xl font-bold text-center mb-12 text-slate-800"
        >
          Words from My Clients
        </motion.h2>
        <div className="relative max-w-3xl mx-auto h-80 md:h-64 flex items-center justify-center">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentIndex}
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              className="absolute w-full"
            >
              <div className="flex flex-col items-center text-center">
                 <svg className="w-12 h-12 text-teal-200 mb-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 10c-1 2.5-2 5-2.5 7.5H2c.5-3.5 1.5-7 3-10.5C6.5 4.5 9 2 12 2c2 0 3.5 1 5 2.5s2 3 2 4.5c0 2-.5 4-1.5 5.5S15 16 13.5 17c-1 .5-2 1-2.5 1.5s-1 1-1.5 1.5c-.5.5-1 1-1.5 1.5V13c1.5-1 2.5-2.5 3-4.5.5-2 1-4 1-6 0-1.5-.5-2.5-1-3.5-.5-1-1.5-1.5-2.5-1.5-2 0-3.5 1-5 2.5S7 6.5 6.5 9.5V10z"/></svg>
                <p className="text-xl italic text-slate-600 mb-6">"{testimonialsData[currentIndex].quote}"</p>
                <div className="flex items-center">
                  <img src={testimonialsData[currentIndex].avatar} alt={testimonialsData[currentIndex].name} className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <p className="font-bold text-slate-800">{testimonialsData[currentIndex].name}</p>
                    <p className="text-sm text-slate-500">{testimonialsData[currentIndex].role}, {testimonialsData[currentIndex].company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center space-x-3 mt-8">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index ? 'bg-teal-700' : 'bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
