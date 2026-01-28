
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-24 pb-16 flex flex-col md:flex-row items-center justify-between gap-16">
      <div className="flex-1 text-center md:text-left z-10">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-full border border-blue-100 dark:border-blue-800">
          Available for Opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Crafting Digital <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500">Experiences.</span>
        </h1>
        <h2 className="text-2xl font-medium text-slate-700 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
          I'm {PERSONAL_INFO.name}, an {PERSONAL_INFO.title} turning complex problems into elegant web solutions.
        </h2>
        
        <div className="flex flex-wrap gap-5 justify-center md:justify-start">
          <a href="#contact" className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-95">
            Let's Talk
          </a>
          <a href="#projects" className="px-10 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all active:scale-95 flex items-center gap-2">
            View Work
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
      
      <div className="flex-1 flex justify-center items-center relative">
        <div className="absolute w-[120%] h-[120%] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="relative w-72 h-72 md:w-96 md:h-96 animate-float">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[3rem] rotate-6 opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-bl from-indigo-600 to-violet-600 rounded-[3rem] -rotate-3 opacity-15"></div>
          <img 
            src="https://picsum.photos/seed/sohel/600" 
            alt="Profile" 
            className="absolute inset-0 w-full h-full object-cover rounded-[3rem] shadow-2xl border-2 border-white/50 dark:border-slate-800/50"
          />
          
          {/* Floating badges */}
          <div className="absolute -bottom-4 -left-4 glass p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce [animation-duration:3s]">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Status</p>
              <p className="text-sm font-bold">Open to Work</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
