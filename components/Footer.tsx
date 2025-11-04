
import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-teal-700">
              <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 22V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-xl font-bold text-teal-800" style={{fontFamily: "'Playfair Display', serif"}}>Texuva</span>
          </div>
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Nikhil Kumar. All Rights Reserved.
          </p>
          <div className="flex justify-center space-x-4">
              <a href="#" className="text-slate-500 hover:text-teal-700 transition-colors">Instagram</a>
              <a href="#" className="text-slate-500 hover:text-teal-700 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
