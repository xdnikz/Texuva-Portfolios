
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const categories = ['All', 'Womenswear', 'Menswear', 'Accessories', 'Conceptual'];

export const Projects: React.FC<ProjectsProps> = ({ projects, onProjectClick }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-4xl font-bold text-center mb-4 text-slate-800"
        >
          Featured Work
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 text-center max-w-2xl mx-auto mb-12"
        >
          A curated selection of projects that showcase my passion for design, craftsmanship, and storytelling.
        </motion.p>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors relative ${
                activeFilter === category ? 'text-white' : 'bg-white text-slate-600 hover:bg-slate-200/60'
              }`}
            >
              {activeFilter === category && (
                <motion.div
                  layoutId="active-project-filter"
                  className="absolute inset-0 bg-teal-700 rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                onClick={() => onProjectClick(project)}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
              >
                <img 
                  src={project.images[0]} 
                  alt={project.title} 
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-500 translate-y-12 group-hover:translate-y-0">
                  <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                  <p className="text-amber-300 text-sm">{project.category}</p>
                  <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.tools.slice(0,2).map(tool => (
                      <span key={tool} className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">{tool}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
