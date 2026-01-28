
import React from 'react';
import { SKILLS_DATA, PERSONAL_INFO } from '../constants';

const Skills: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
          </div>
          Technical Skills
        </h2>
        
        <div className="space-y-10">
          {SKILLS_DATA.map((skillGroup, idx) => (
            <div key={idx}>
              <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-5">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-4">
                {skillGroup.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="group relative">
                    <div className="absolute inset-0 bg-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                    <span className="relative px-5 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-all flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-blue-600 transition-colors"></div>
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          </div>
          Beyond Code
        </h2>
        
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700/50 shadow-sm">
            <h3 className="text-lg font-bold mb-5 flex items-center gap-3">
              🎯 Focus Areas
            </h3>
            <div className="flex flex-wrap gap-3">
              {PERSONAL_INFO.interests.map((interest, i) => (
                <span key={i} className="px-4 py-2 bg-blue-600/10 text-blue-600 dark:text-blue-400 rounded-xl text-sm font-bold border border-blue-500/10">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700/50 shadow-sm">
            <h3 className="text-lg font-bold mb-5 flex items-center gap-3">
              🎨 Personal Hobbies
            </h3>
            <div className="flex flex-wrap gap-3">
              {PERSONAL_INFO.hobbies.map((hobby, i) => (
                <span key={i} className="px-4 py-2 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-xl text-sm font-bold border border-indigo-500/10">
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
