
import React from 'react';
import { PROJECTS_DATA } from '../constants';

const Projects: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Selected Work</h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {PROJECTS_DATA.map((project, idx) => (
          <div key={idx} className="group relative bg-white dark:bg-slate-900/50 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all duration-500 glow-blue">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <span className="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full border border-slate-200 dark:border-slate-700">
                {project.period}
              </span>
            </div>
            
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-base leading-relaxed">
              {project.description}
            </p>
            
            <div className="space-y-4 mb-10">
              {project.highlights.map((highlight, hIdx) => (
                <div key={hIdx} className="flex gap-4">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 ring-4 ring-blue-500/10 shrink-0"></div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{highlight}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
              <button className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                Code
              </button>
              <button className="px-5 py-2.5 rounded-xl bg-blue-600/10 text-blue-600 text-sm font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                Demo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
