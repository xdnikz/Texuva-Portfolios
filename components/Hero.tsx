
import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface HeroProps {
  onWorkClick: () => void;
  onContactClick: () => void;
}

const fabricBg = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230f766e' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

export const Hero: React.FC<HeroProps> = ({ onWorkClick, onContactClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white to-teal-50/50" style={{ backgroundImage: fabricBg }}>
       <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white/50"></div>
      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-4xl md:text-6xl font-bold text-slate-800 leading-tight mb-4"
            >
              Hi, I’m Nikhil Kumar— <br/>
              <span className="text-teal-700">Fashion Designer</span> & Founder of Texuva.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-lg md:text-xl text-slate-600 mb-8"
            >
              I create modern clothing rooted in Indian craft.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: '0 10px 15px -3px rgba(15, 118, 110, 0.2), 0 4px 6px -2px rgba(15, 118, 110, 0.1)' }} 
                whileTap={{ scale: 0.95 }}
                onClick={onWorkClick}
                className="bg-teal-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all"
              >
                View Work
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                onClick={onContactClick}
                className="bg-transparent text-teal-700 font-semibold py-3 px-8 rounded-full border-2 border-teal-700 transition-all hover:bg-teal-700/10"
              >
                Contact Me
              </motion.button>
            </motion.div>
          </div>
          <motion.div 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="hidden md:flex justify-center items-center" 
            style={{ perspective: 1000 }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img src="https://picsum.photos/seed/fashionmodel/500/650" alt="Fashion Model" className="rounded-lg shadow-2xl w-full max-w-md object-cover" />
              <div className="absolute -inset-4 border-4 border-amber-400/50 rounded-lg -z-10 transform rotate-3"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
