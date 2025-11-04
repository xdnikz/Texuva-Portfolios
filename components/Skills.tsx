import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../constants';
import type { Skill } from '../types';

// FIX: Explicitly type CircularProgressBar as a React.FC to allow the 'key' prop.
// When a component is used in a map, it needs a 'key', and React.FC adds the necessary
// typings for special React props like 'key'.
const CircularProgressBar: React.FC<{ level: number; name: string; example: string }> = ({ level, name, example }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className="relative group flex flex-col items-center">
      <svg width="150" height="150" viewBox="0 0 150 150" className="transform -rotate-90">
        <circle
          cx="75"
          cy="75"
          r={radius}
          strokeWidth="10"
          className="stroke-slate-200"
          fill="transparent"
        />
        <motion.circle
          cx="75"
          cy="75"
          r={radius}
          strokeWidth="10"
          className="stroke-teal-600"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.5, ease: "circOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-slate-800">{level}%</span>
      </div>
      <p className="mt-2 text-center font-medium text-slate-700">{name}</p>
      <div className="absolute bottom-full mb-2 w-max max-w-xs p-2 text-sm text-white bg-slate-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
        {example}
        <svg className="absolute text-slate-800 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
      </div>
    </div>
  );
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Design' | 'Technical' | 'Soft'>('Design');

  const filteredSkills = skillsData.filter(skill => skill.category === activeTab);
  const tabs: ('Design' | 'Technical' | 'Soft')[] = ['Design', 'Technical', 'Soft'];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-4xl font-bold text-center mb-12 text-slate-800"
        >
          My Expertise
        </motion.h2>
        <div className="flex justify-center mb-12">
          <div className="flex space-x-2 bg-slate-100 p-1 rounded-full">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors relative ${
                  activeTab === tab ? 'text-white' : 'text-slate-600 hover:bg-white/60'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="active-skill-tab"
                    className="absolute inset-0 bg-teal-700 rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-12 justify-items-center"
            >
              {filteredSkills.map((skill: Skill) => (
                <CircularProgressBar key={skill.name} level={skill.level} name={skill.name} example={skill.example} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
