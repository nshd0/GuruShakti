import React from 'react';
import { 
  ClipboardCheck, 
  Search, 
  Filter, 
  ArrowRight,
  TrendingUp,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { mockStudents } from '../data/mockData';
import { ASSESSMENT_GUIDELINES } from '../data/assessmentGuidelines';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Department } from '../types';

interface AssessmentViewProps {
  department: Department;
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({ department }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-serif italic text-[#2D2D2A]">{department} Hub</h2>
          <p className="text-[#8A817C] text-[10px] uppercase tracking-[3px] font-bold">Competency-Based Evaluation • CBSE/NEP</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-[#D9D1C7] text-[#5A5A40] px-6 py-2.5 rounded-full font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-[#F7F3EE] transition-all">
            <FileSpreadsheet className="w-4 h-4" />
            EXPORT ERP
          </button>
          <button className="bg-[#5A5A40] text-white px-6 py-2.5 rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-black/10 flex items-center gap-2 hover:bg-opacity-90 transition-all">
            <TrendingUp className="w-4 h-4" />
            GENERATE REPORT
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-[#D9D1C7] shadow-sm">
            <h3 className="font-bold text-[10px] mb-6 uppercase tracking-[2px] text-[#8A817C]">Pedagogy Stages</h3>
            <div className="space-y-3">
              {ASSESSMENT_GUIDELINES.map(stage => (
                <div key={stage.name} className="p-4 rounded-2xl bg-[#F7F3EE] border border-transparent hover:border-[#D9D1C7] transition-all cursor-help group">
                  <p className="text-[9px] font-bold text-[#8B5E3C] uppercase tracking-widest mb-1">{stage.classes}</p>
                  <h4 className="text-xs font-bold text-[#2D2D2A] mb-2">{stage.name}</h4>
                  <div className="hidden group-hover:block animate-in fade-in slide-in-from-top-1">
                    <p className="text-[10px] text-[#8A817C] leading-relaxed italic mb-2">{stage.focus}</p>
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-[#5A5A40] uppercase">Goals:</p>
                      <ul className="text-[9px] text-[#5A5A40] list-disc pl-3">
                        {stage.learningGoals.slice(0, 2).map((g, i) => <li key={i}>{g}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-[#D9D1C7] shadow-sm">
            <h3 className="font-bold text-[10px] mb-6 uppercase tracking-[2px] text-[#8A817C]">Evaluation Flow</h3>
            <div className="space-y-1">
              {['Weekly Quiz', 'Chapter Test', 'Practical Skills', 'Project Work', 'Peer Review'].map(type => (
                <button key={type} className="w-full text-left px-5 py-4 rounded-xl text-sm font-bold text-[#5A5A40] hover:bg-[#F7F3EE] transition-all flex items-center justify-between group">
                  {type}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-[#5A5A40] rounded-[32px] p-8 text-white overflow-hidden relative shadow-lg shadow-black/5">
            <h4 className="font-serif italic text-lg mb-2">Department Index</h4>
            <p className="text-[#E8E1D9] text-[10px] uppercase tracking-widest mb-10 font-bold">FOCUS: {department}</p>
            <div className="text-5xl font-serif italic mb-4">82.4<span className="text-xl font-sans font-bold opacity-50 ml-1">%</span></div>
            <p className="text-[10px] uppercase font-bold text-[#E8E1D9] tracking-widest flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              +5.1% PROGRESS
            </p>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-[32px] border border-[#D9D1C7] shadow-sm overflow-hidden">
             <div className="p-6 border-b border-[#D9D1C7] flex justify-between items-center bg-[#FDFBF7]">
               <div className="relative w-72">
                 <Search className="w-4 h-4 text-[#8A817C] absolute left-3 top-1/2 -translate-y-1/2" />
                 <input type="text" placeholder="Search competency records..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D9D1C7] rounded-full text-xs focus:ring-1 focus:ring-[#5A5A40] placeholder-[#8A817C]" />
               </div>
               <div className="flex gap-3">
                 <button className="p-2.5 border border-[#D9D1C7] rounded-full hover:bg-[#F7F3EE] transition-all text-[#8A817C]">
                    <Filter className="w-4 h-4" />
                 </button>
                 <button className="px-6 py-2.5 border border-[#D9D1C7] rounded-full hover:bg-white transition-all text-[10px] font-bold text-[#5A5A40] uppercase tracking-widest bg-white">
                    Multi-Class View
                 </button>
               </div>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full">
                 <thead>
                   <tr className="bg-[#F7F3EE] text-left text-[10px] text-[#8A817C] font-bold uppercase tracking-[2px]">
                     <th className="px-8 py-5">Full Name</th>
                     <th className="px-8 py-5">Class</th>
                     <th className="px-8 py-5">Syllabus %</th>
                     <th className="px-8 py-5">Proficiency</th>
                     <th className="px-8 py-5 text-right">Data</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-[#E8E1D9]">
                   {mockStudents.map(s => (
                     <tr key={s.id} className="hover:bg-[#FDFBF7] transition-colors group">
                       <td className="px-8 py-5">
                         <div className="flex items-center gap-4">
                           <div className="text-[10px] font-bold w-8 h-8 bg-[#E8E1D9] rounded-xl flex items-center justify-center text-[#5A5A40] font-serif italic">{s.rollNo}</div>
                           <div>
                             <p className="text-sm font-bold text-[#2D2D2A]">{s.name}</p>
                             <p className="text-[9px] text-[#8A817C] font-bold uppercase">{s.house} House</p>
                           </div>
                         </div>
                       </td>
                       <td className="px-8 py-5 text-xs font-bold text-[#4A4A4A]">{s.class}-{s.section}</td>
                       <td className="px-8 py-5 text-xs font-bold text-[#4A4A4A]">{s.mastery[department] || 75}%</td>
                       <td className="px-8 py-5">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border",
                            (s.mastery[department] || 75) > 90 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
                            (s.mastery[department] || 75) > 80 ? "bg-amber-50 text-amber-700 border-amber-100" :
                            "bg-slate-50 text-slate-500 border-slate-100"
                          )}>
                            {(s.mastery[department] || 75) > 90 ? 'Mastery' : (s.mastery[department] || 75) > 80 ? 'Proficient' : 'Developing'}
                          </span>
                       </td>
                       <td className="px-8 py-5 text-right">
                         <button className="p-2.5 rounded-full hover:bg-[#5A5A40] hover:text-white text-[#8A817C] transition-all">
                            <Download className="w-4 h-4" />
                         </button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
