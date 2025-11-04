
import React from 'react';
import { motion } from 'framer-motion';
import { timelineData } from '../constants';
import type { TimelineEvent } from '../types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } },
};

export const About: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-4xl font-bold text-center mb-4 text-slate-800"
        >
          My Journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 text-center max-w-3xl mx-auto mb-16"
        >
          From a childhood passion for textiles to founding my own label, my path has been woven with creativity, dedication, and a love for timeless craftsmanship.
        </motion.p>

        <div className="grid md:grid-cols-5 gap-16 items-center">
          <div className="md:col-span-3">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative border-l-2 border-teal-200 pl-8 space-y-12"
            >
              {timelineData.map((event: TimelineEvent, index: number) => (
                <motion.div key={index} variants={itemVariants} className="relative">
                  <div className="absolute -left-[38px] top-1 w-4 h-4 bg-teal-700 rounded-full border-4 border-slate-50"></div>
                  <p className="text-amber-600 font-semibold mb-1">{event.year}</p>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{event.title}</h3>
                  <p className="text-slate-600">{event.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="md:col-span-2 flex flex-col items-center"
          >
            <div className="relative w-full max-w-sm">
              <img 
                src="https://picsum.photos/seed/designer/400/500" 
                alt="Nikhil Kumar" 
                className="rounded-lg shadow-xl w-full h-auto object-cover z-10 relative"
              />
              <div className="absolute -inset-3 border-2 border-teal-200 rounded-lg transform -rotate-3"></div>
            </div>
             <motion.a 
              href="#"
              download
              whileHover={{ scale: 1.05, boxShadow: '0 10px 15px -3px rgba(15, 118, 110, 0.2)' }} 
              whileTap={{ scale: 0.95 }}
              className="group mt-8 bg-white text-teal-700 font-semibold py-3 px-6 rounded-full border-2 border-teal-700 transition-all hover:bg-teal-700 hover:text-white flex items-center space-x-2 shadow-md"
            >
              <span>Download CV</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-y-0.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
