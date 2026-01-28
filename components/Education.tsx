
import React from 'react';
import { EDUCATION_DATA } from '../constants';

const Education: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
        <span className="h-10 w-1 bg-blue-600 rounded-full"></span>
        Educational Background
      </h2>
      
      <div className="overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Examination</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">University</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Institute</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Year</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">CPI/%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {EDUCATION_DATA.map((edu, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{edu.examination}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{edu.university}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{edu.institute}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{edu.year}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-md text-xs font-bold">
                      {edu.cpi}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Education;
