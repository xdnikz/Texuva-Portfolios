
import React, { useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const AnimatedCounter = ({ to }: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  React.useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, to, {
        duration: 2,
        onUpdate(value) {
          if(ref.current) {
            ref.current.textContent = Math.round(value).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, to]);

  return <span ref={ref}>0</span>;
};

export const Highlights: React.FC = () => {
  const skills = ['Womenswear', 'Menswear', 'Craftsmanship', 'Sustainability', 'Couture'];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h3 className="text-5xl font-bold text-teal-700 mb-2">
              <AnimatedCounter to={42} />+
            </h3>
            <p className="text-slate-500">Projects Completed</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <h3 className="text-5xl font-bold text-teal-700 mb-2">
              <AnimatedCounter to={35} />+
            </h3>
            <p className="text-slate-500">Happy Clients</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <h3 className="text-5xl font-bold text-teal-700 mb-2">
              <AnimatedCounter to={8} />+
            </h3>
            <p className="text-slate-500">Years of Experience</p>
          </motion.div>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              whileHover={{ y: -5, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}
              className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
