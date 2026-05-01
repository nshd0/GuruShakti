import React from 'react';
import { 
  Plus, 
  FileText, 
  Clock, 
  BookOpen, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Department } from '../types';
import { K12_CURRICULUM } from '../data/curriculum';

interface LessonPlansViewProps {
  department: Department;
}

const mockPlans = [
  { id: 1, chapter: 'Materials: Metals & Non-Metals', class: '8', subject: 'Science', status: 'In Progress', date: 'May 05 - May 08' },
  { id: 2, chapter: 'Algebraic Expressions', class: '8', subject: 'Math', status: 'Completed', date: 'Apr 28 - May 02' },
  { id: 3, chapter: 'Conservation of Plants and Animals', class: '8', subject: 'Science', status: 'Draft', date: 'May 12 - May 15' },
  { id: 4, chapter: 'Linear Equations', class: '8', subject: 'Math', status: 'In Progress', date: 'May 10 - May 14' },
  { id: 5, chapter: 'The Tsunami (Honey Dew)', class: '8', subject: 'English', status: 'In Progress', date: 'May 05 - May 09' },
  { id: 6, chapter: 'Kabir ki Saakhiyaan', class: '8', subject: 'Hindi', status: 'Draft', date: 'May 15 - May 18' },
  { id: 7, chapter: 'Computational Logic & Flowcharts', class: '8', subject: 'Computer & AI', status: 'In Progress', date: 'May 08 - May 12' },
  { id: 8, chapter: 'Folk Art of India', class: '8', subject: 'Art & Craft', status: 'Completed', date: 'May 01 - May 05' },
  { id: 9, chapter: 'Athletic Endurance Training', class: '8', subject: 'Physical Education', status: 'In Progress', date: 'May 10 - May 14' },
];

export const LessonPlansView: React.FC<LessonPlansViewProps> = ({ department }) => {
  const filteredPlans = mockPlans.filter(plan => plan.subject === department);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-serif italic text-[#2D2D2A]">{department} Planning</h2>
          <p className="text-[#8A817C] text-xs uppercase tracking-widest font-bold">CBSE Syllabus 2025-26 • NCERT Aligned</p>
        </div>
        <button className="bg-[#5A5A40] text-white px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg shadow-black/10 flex items-center gap-2 hover:bg-opacity-90 transition-all active:scale-95">
          <Plus className="w-4 h-4" />
          NEW {department.toUpperCase()} PLAN
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPlans.map((plan, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={plan.id} 
            className="bg-white p-8 rounded-3xl border border-[#D9D1C7] flex flex-col group cursor-pointer hover:border-[#8B5E3C] transition-all relative overflow-hidden shadow-sm hover:shadow-md"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="px-3 py-1 bg-[#F7F3EE] rounded-lg border border-[#D9D1C7]">
                <span className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-widest">{plan.subject}</span>
              </div>
              <span className={cn(
                "text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border",
                plan.status === 'Completed' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
                plan.status === 'In Progress' ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-slate-50 text-slate-500 border-slate-100"
              )}>
                {plan.status}
              </span>
            </div>
            
            <h3 className="text-xl font-serif italic mb-2 text-[#2D2D2A] group-hover:text-[#8B5E3C] transition-colors">{plan.chapter}</h3>
            <p className="text-[10px] text-[#8A817C] font-bold uppercase tracking-widest mb-8 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              {plan.date} • CLASS {plan.class}
            </p>
            
            <div className="mt-auto pt-6 border-t border-[#F7F3EE] flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-[#E8E1D9] flex items-center justify-center text-[10px] font-bold text-[#5A5A40]">
                    {i}
                  </div>
                ))}
              </div>
              <button className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 text-[#8A817C] group-hover:text-[#5A5A40] transition-colors">
                OPEN WORKSPACE <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#5A5A40] rounded-[32px] p-12 text-white relative overflow-hidden shadow-xl shadow-black/10">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-1 bg-[#8B5E3C] rounded-full"></span>
            <span className="text-[10px] uppercase tracking-[3px] font-bold opacity-60">AI Smart Scheduler</span>
          </div>
          <h3 className="text-4xl font-serif italic mb-6 leading-tight">Need a quick NCERT-aligned plan?</h3>
          <p className="text-[#E8E1D9] font-serif italic mb-10 leading-relaxed text-lg opacity-90">
            GuruShakti can generate a comprehensive 5-day lesson plan including period-wise activities, remedial tasks, and exit tickets in seconds. Powered by 2026 Circulars.
          </p>
          <div className="flex gap-6">
            <button className="bg-white text-[#5A5A40] px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#F7F3EE] transition-all shadow-lg shadow-black/10">
              LAUNCH AI PLANNER
            </button>
            <button className="bg-[#5A5A40] text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest border border-white/20 hover:bg-white/10 transition-all">
              EXPLORE CORPUS
            </button>
          </div>
        </div>
        
        {/* Background Graphic */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none -mr-20">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full rotate-45 scale-150">
             <path fill="currentColor" d="M47.7,-64.1C60.1,-54.3,67.1,-37.7,71.2,-20.5C75.2,-3.3,76.3,14.4,69.9,29.9C63.5,45.4,49.6,58.7,33.5,65.8C17.4,72.9,-0.8,73.8,-18.2,69C-35.6,64.2,-52.1,53.8,-63.3,38.8C-74.5,23.8,-80.4,4.2,-77.7,-14.2C-75,-32.7,-63.7,-50.1,-48.1,-58.9C-32.5,-67.7,-12.6,-68,4.1,-73.4C20.8,-78.9,41.6,-89.6,47.7,-64.1Z" transform="translate(100 100)" />
          </svg>
        </div>
      </div>
      
      <div className="bg-white p-10 rounded-3xl border border-[#D9D1C7] shadow-sm">
        <div className="flex items-center gap-3 mb-8">
           <div className="w-10 h-10 bg-[#F7F3EE] border border-[#D9D1C7] rounded-xl flex items-center justify-center text-[#5A5A40]">
              <FileText className="w-6 h-6" />
           </div>
           <h3 className="text-xl font-serif italic text-[#2D2D2A]">Related CBSE Circulars</h3>
        </div>
        <div className="space-y-2">
          {[
            { id: 'Acad-12/2026', title: 'Implementation of AI Ethics in Middle School Science', date: 'April 15, 2026' },
            { id: 'Exam-04/2026', title: 'Modified Practical Assessment Rubric for Class 9', date: 'April 10, 2026' },
            { id: 'Att-03/2026', title: 'Compulsory Parent Workshops on FLN Framework', date: 'March 28, 2026' },
          ].map(c => (
            <div key={c.id} className="flex items-center justify-between p-5 rounded-2xl hover:bg-[#FDFBF7] transition-all border border-transparent hover:border-[#D9D1C7] group">
              <div className="flex items-center gap-6">
                <span className="text-[10px] font-bold text-[#8A817C] uppercase tracking-widest w-24">{c.id}</span>
                <p className="text-sm font-bold text-[#3D3D3D] group-hover:text-[#5A5A40] transition-colors">{c.title}</p>
              </div>
              <div className="flex items-center gap-8">
                <span className="text-[10px] font-bold text-[#8A817C] uppercase tracking-widest hidden lg:block">{c.date}</span>
                <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-transparent group-hover:bg-white border border-transparent group-hover:border-[#D9D1C7] text-[#8A817C] group-hover:text-[#5A5A40]">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Curriculum Knowledge Base */}
      <div className="bg-white rounded-3xl border border-[#D9D1C7] overflow-hidden shadow-sm">
        <div className="p-8 border-b border-[#D9D1C7] bg-[#FDFBF7] flex justify-between items-center">
          <div>
            <h3 className="text-xl font-serif italic text-[#2D2D2A]">K12 Curriculum Knowledge Base</h3>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#8A817C] mt-1">Official NCERT/CBSE Mapping for {department}</p>
          </div>
          <button className="text-xs font-bold text-[#5A5A40] border border-[#D9D1C7] px-4 py-2 rounded-full hover:bg-white uppercase tracking-widest">
            Search Syllabus
          </button>
        </div>
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {K12_CURRICULUM[department]?.map((cls) => (
              cls.chapters.map((ch) => (
                <div key={ch.id} className="p-6 rounded-2xl bg-[#F7F3EE] border border-[#D9D1C7] hover:bg-white transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] font-bold text-[#8B5E3C] bg-white px-2 py-1 rounded shadow-sm">CLASS {cls.class}</span>
                    <span className="text-[9px] font-bold text-[#8A817C]">{ch.id}</span>
                  </div>
                  <h4 className="font-bold text-[#2D2D2A] mb-3 group-hover:text-[#5A5A40] transition-colors">{ch.name}</h4>
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#8A817C]">Learning Outcomes:</p>
                    <ul className="text-xs text-[#3D3D3D] space-y-1 list-disc pl-4 italic font-serif">
                      {ch.learningOutcomes.map((lo, i) => <li key={i}>{lo}</li>)}
                    </ul>
                  </div>
                </div>
              ))
            )) || (
              <div className="col-span-full py-12 text-center text-[#8A817C] italic">
                Syllabus data for {department} is being indexed from high-level CBSE circulars...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
