import React from 'react';
import { 
  BarChart3, 
  Target, 
  BookOpenCheck, 
  Users, 
  AlertCircle,
  TrendingUp,
  FileText,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Department } from '../types';
import { K12_CURRICULUM } from '../data/curriculum';

interface HODDashboardViewProps {
  department: Department;
}

export const HODDashboardView: React.FC<HODDashboardViewProps> = ({ department }) => {
  // Mock metrics for the HOD
  const metrics = [
    { label: 'Syllabus Coverage', value: '64%', trend: '+8%', icon: BookOpenCheck, color: 'text-emerald-600' },
    { label: 'Lesson Plan Quality', value: '4.8/5', trend: '+0.2', icon: Target, color: 'text-amber-600' },
    { label: 'Teacher Engagement', value: '92%', trend: '+5%', icon: Users, color: 'text-blue-600' },
    { label: 'Avg Student Discovery', value: '78%', trend: '+12%', icon: TrendingUp, color: 'text-indigo-600' },
  ];

  const curriculumData = K12_CURRICULUM[department] || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif italic text-[#2D2D2A]">HOD Strategic Console</h2>
          <p className="text-[#8A817C] text-[10px] uppercase tracking-[3px] font-bold">Department of {department} • Institutional Oversight</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-[#D9D1C7] text-[#5A5A40] px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-[#F7F3EE] transition-all">
            Download Audit Report
          </button>
          <button className="bg-[#5A5A40] text-white px-6 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-[#4A4A35] transition-all shadow-lg shadow-[#5A5A40]/20">
            Internal Meeting
          </button>
        </div>
      </div>

      {/* Strategic Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <motion.div 
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[32px] border border-[#D9D1C7] shadow-sm group hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F3EE] flex items-center justify-center group-hover:bg-[#5A5A40] transition-colors">
                <metric.icon className="w-5 h-5 text-[#5A5A40] group-hover:text-white transition-colors" />
              </div>
              <span className={cn("text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 flex items-center gap-1")}>
                <TrendingUp className="w-3 h-3" />
                {metric.trend}
              </span>
            </div>
            <h3 className="text-2xl font-serif italic text-[#2D2D2A] mb-1">{metric.value}</h3>
            <p className="text-[10px] uppercase tracking-[2px] font-bold text-[#8A817C]">{metric.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Syllabus Completion Tracker */}
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-[#D9D1C7] overflow-hidden">
          <div className="p-8 border-b border-[#D9D1C7] bg-[#FDFBF7] flex justify-between items-center">
            <div>
              <h3 className="text-xl font-serif italic text-[#2D2D2A]">Curriculum Velocity</h3>
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#8A817C] mt-1">Class-wise Syllabus completion status</p>
            </div>
            <BarChart3 className="w-5 h-5 text-[#D9D1C7]" />
          </div>
          <div className="p-8 space-y-6">
            {curriculumData.map((cls) => (
              <div key={cls.class} className="space-y-3">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-[#8B5E3C] bg-[#F7F3EE] px-2 py-1 rounded">CLASS {cls.class}</span>
                    <span className="text-xs font-bold text-[#2D2D2A]">Syllabus Progress</span>
                  </div>
                  <span className="text-xs font-serif italic text-[#5A5A40]">75% Covered</span>
                </div>
                <div className="h-2 w-full bg-[#F7F3EE] rounded-full overflow-hidden">
                  <div className="h-full bg-[#5A5A40] rounded-full w-3/4 shadow-sm" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                  {cls.chapters.slice(0, 3).map(ch => (
                    <div key={ch.id} className="flex items-center gap-2 text-[9px] text-[#8A817C] bg-[#FDFBF7] border border-[#D9D1C7] px-3 py-1.5 rounded-lg whitespace-nowrap">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      {ch.id}: {ch.name.substring(0, 15)}...
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {curriculumData.length === 0 && (
              <div className="py-12 text-center text-[#8A817C] italic">
                Scanning departmental archives for curriculum mapping...
              </div>
            )}
          </div>
        </div>

        {/* Notifications & Audits */}
        <div className="space-y-6">
          <div className="bg-[#5A5A40] p-8 rounded-[40px] text-white overflow-hidden relative group">
            <div className="relative z-10">
              <AlertCircle className="w-8 h-8 text-[#D9D1C7] mb-4" />
              <h3 className="text-lg font-serif italic mb-2">Audit Required</h3>
              <p className="text-xs text-white/70 leading-relaxed mb-6">3 Lesson plans from the Junior Wing require your pedagogical validation before Monday.</p>
              <button className="w-full bg-[#8B5E3C] text-white py-3 rounded-2xl text-[10px] uppercase tracking-widest font-bold hover:bg-[#a67248] transition-all">
                Review Now
              </button>
            </div>
            <div className="absolute top-0 right-0 p-8 transform translate-x-12 -translate-y-12 rotate-12 opacity-10 group-hover:opacity-20 transition-opacity">
              <FileText className="w-32 h-32" />
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-[#D9D1C7] shadow-sm">
            <h3 className="text-[10px] uppercase tracking-[2px] font-bold text-[#8A817C] mb-6">Upcoming Milestones</h3>
            <div className="space-y-5">
              {[
                { label: 'Term End Review', date: 'May 12', time: '14:00' },
                { label: 'CBSE Moderation', date: 'May 15', time: '11:30' },
                { label: 'Dept Workshop', date: 'May 20', time: '09:00' }
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F3EE] flex flex-col items-center justify-center">
                    <span className="text-[8px] uppercase font-bold text-[#8A817C] leading-none">May</span>
                    <span className="text-sm font-serif italic leading-none">{event.date.split(' ')[1]}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-[#2D2D2A]">{event.label}</h4>
                    <p className="text-[10px] text-[#8A817C]">{event.time} • Board Room</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#D9D1C7]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);
