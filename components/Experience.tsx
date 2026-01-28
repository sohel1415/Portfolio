
import React from 'react';
import { EXPERIENCE_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4 text-center md:text-left justify-center md:justify-start">
        <span className="h-10 w-1 bg-blue-600 rounded-full"></span>
        Professional Experience
      </h2>
      
      <div className="space-y-8">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <div key={idx} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
            <div className="absolute left-0 top-0 w-2 h-2 -translate-x-1/2 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold">{exp.role}</h3>
                <p className="text-blue-600 font-medium">{exp.company}</p>
              </div>
              <span className="text-sm font-semibold text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full self-start">
                {exp.period}
              </span>
            </div>
            
            <ul className="space-y-3">
              {exp.details.map((detail, dIdx) => (
                <li key={dIdx} className="text-slate-600 dark:text-slate-400 flex gap-3">
                  <span className="text-blue-500 mt-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                  </span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
