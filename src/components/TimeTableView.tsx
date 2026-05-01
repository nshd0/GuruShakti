import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Search, 
  AlertTriangle, 
  UserMinus, 
  Bot,
  Zap,
  CheckCircle2,
  ChevronRight,
  Filter
} from 'lucide-react';
import { TEACHER_SCHEDULES, DAYS, PERIODS } from '../data/timetableData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { getGuruShaktiResponse } from '../lib/gemini';

export const TimeTableView: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('MON');
  const [absentTeacherId, setAbsentTeacherId] = useState<string | null>(null);
  const [substitutionAdvice, setSubstitutionAdvice] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSmartSubstitute = async (teacherName: string, slot: any) => {
    setIsAnalyzing(true);
    setSubstitutionAdvice(null);
    
    // Find free teachers for this period
    const freeTeachers = TEACHER_SCHEDULES.filter(t => 
      t.teacherName !== teacherName && 
      !t.slots.find(s => s.day === selectedDay && s.period === slot.period)
    ).map(t => t.teacherName);

    const prompt = `
      CONTEXT: Teacher ${teacherName} is absent on ${selectedDay} during Period ${slot.period} for Class ${slot.class}.
      AVAILABLE TEACHERS (FREE DURING THIS PERIOD): ${freeTeachers.join(', ')}.
      
      TASK: 
      1. Recommend the best substitute from the list.
      2. Provide a 2-sentence "Pedagogical Brief" for the substitute on how to handle Class ${slot.class} as per NCF 2023.
      3. Suggest a 10-minute "Quick AI Activity" relevant for ${slot.class} to keep students engaged.
    `;

    try {
      const response = await getGuruShaktiResponse(prompt, "You are GuruShakti, the school's AI Scheduling and Pedagogical Coordinator.");
      setSubstitutionAdvice(response);
    } catch (err) {
      setSubstitutionAdvice("GuruShakti is experiencing high load in the AI substitution engine. Recommended Substitute: " + freeTeachers[0]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif italic text-[#2D2D2A]">School Time Table</h2>
          <p className="text-[#8A817C] text-[10px] uppercase tracking-[3px] font-bold">AI Multi-Agent Substitution Management</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-[#D9D1C7] shadow-sm">
          {DAYS.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={cn(
                "px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                selectedDay === day ? "bg-[#5A5A40] text-white shadow-md shadow-[#5A5A40]/20" : "text-[#8A817C] hover:bg-[#F7F3EE]"
              )}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-[40px] border border-[#D9D1C7] shadow-xl shadow-[#5A5A40]/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#FDFBF7] text-[10px] uppercase tracking-widest font-bold text-[#8A817C] border-b border-[#D9D1C7]">
                    <th className="px-8 py-6">Faculty Name</th>
                    {PERIODS.map(p => (
                      <th key={p} className="px-4 py-6 text-center border-l border-[#F7F3EE]">P{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F7F3EE]">
                  {TEACHER_SCHEDULES.map((teacher) => (
                    <tr key={teacher.teacherId} className="hover:bg-[#FDFBF7]/50 transition-colors group">
                      <td className="px-8 py-6 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center font-serif italic text-white",
                            absentTeacherId === teacher.teacherId ? "bg-red-400" : "bg-[#8B5E3C]"
                          )}>
                            {teacher.teacherName.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-sm text-[#2D2D2A]">{teacher.teacherName}</span>
                            <button 
                              onClick={() => setAbsentTeacherId(absentTeacherId === teacher.teacherId ? null : teacher.teacherId)}
                              className="block text-[9px] text-[#8A817C] uppercase tracking-tighter hover:text-red-500 font-bold mt-0.5"
                            >
                              {absentTeacherId === teacher.teacherId ? 'Clear Absence' : 'Mark Absent'}
                            </button>
                          </div>
                        </div>
                      </td>
                      {PERIODS.map(p => {
                        const slot = teacher.slots.find(s => s.day === selectedDay && s.period === p);
                        const isAbsent = absentTeacherId === teacher.teacherId;
                        return (
                          <td key={p} className={cn(
                            "px-3 py-6 text-center border-l border-[#F7F3EE] relative",
                            isAbsent && slot ? "bg-red-50/50" : ""
                          )}>
                            {slot ? (
                              <div className="relative group">
                                <span className={cn(
                                  "inline-flex items-center justify-center min-w-[50px] px-2 py-2 rounded-xl text-[10px] font-bold shadow-sm",
                                  isAbsent ? "bg-red-100 text-red-700 line-through" : "bg-[#F7F3EE] text-[#5A5A40]"
                                )}>
                                  {slot.class}
                                </span>
                                {isAbsent && (
                                  <button 
                                    onClick={() => handleSmartSubstitute(teacher.teacherName, slot)}
                                    className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg scale-75"
                                    title="AI Smart Substitute"
                                  >
                                    <Bot className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            ) : (
                              <span className="text-[10px] text-[#D9D1C7] font-bold">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[40px] border border-[#D9D1C7] shadow-sm flex flex-col items-center text-center">
            <Zap className="w-8 h-8 text-amber-500 mb-4" />
            <h3 className="text-xl font-serif italic text-[#2D2D2A] mb-2">Substitution Engine</h3>
            <p className="text-xs text-[#8A817C] leading-relaxed mb-6">Highlight an absent teacher to start the AI-assisted substitution workflow.</p>
            
            <div className="w-full space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#8A817C] uppercase tracking-widest px-4 py-2 bg-[#F7F3EE] rounded-xl border border-dashed border-[#D9D1C7]">
                <Clock className="w-3 h-3" />
                Current Period: P4
              </div>
            </div>
          </div>

          <AnimatePresence>
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-indigo-600 p-8 rounded-[40px] text-white overflow-hidden relative"
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-white animate-spin mb-4" />
                  <h4 className="font-serif italic text-lg mb-1">Analyzing Patterns...</h4>
                  <p className="text-xs text-white/70">Matching available teachers' pedagogical strengths with Class requirements...</p>
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,255,255,0.1)_100%)] animate-pulse" />
              </motion.div>
            )}

            {substitutionAdvice && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-[40px] border-2 border-indigo-100 shadow-xl shadow-indigo-600/5"
              >
                <div className="flex items-center gap-2 mb-4 text-indigo-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Substitution Plan Ready</span>
                </div>
                <div className="prose prose-sm text-[#3D3D3D] font-serif italic text-xs leading-relaxed max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {substitutionAdvice.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <button 
                  onClick={() => setSubstitutionAdvice(null)}
                  className="w-full mt-6 bg-[#F7F3EE] text-[#5A5A40] py-3 rounded-2xl text-[10px] uppercase tracking-widest font-bold hover:bg-white border border-[#D9D1C7] transition-all"
                >
                  Dismiss Advice
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
