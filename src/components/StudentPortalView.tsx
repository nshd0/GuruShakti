import React, { useState } from 'react';
import { 
  Rocket, 
  Target, 
  MessageCircle, 
  BookOpen, 
  Star, 
  Trophy,
  Zap,
  Layout,
  ArrowRight,
  Flame,
  CheckCircle2,
  ChevronLeft,
  GraduationCap,
  PlayCircle,
  FileQuestion,
  Lightbulb
} from 'lucide-react';
import { mockStudents } from '../data/mockData';
import { K12_CURRICULUM } from '../data/curriculum';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types';

export const StudentPortalView: React.FC = () => {
  // Simulating logged-in student (Maanvi from mock data)
  const student = mockStudents[0]; 
  const subjects = Object.entries(student.mastery);
  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  const getSubjectModules = (subject: string) => {
    const curricula = K12_CURRICULUM[subject] || [];
    return curricula.find(c => c.class === student.class)?.chapters || [];
  };

  if (activeSubject) {
    const modules = getSubjectModules(activeSubject);
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-8 pb-12"
      >
        <button 
          onClick={() => setActiveSubject(null)}
          className="flex items-center gap-2 text-[#8A817C] hover:text-[#5A5A40] font-bold text-[10px] uppercase tracking-widest transition-colors mb-4 group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-serif italic text-[#2D2D2A]">{activeSubject} Learning Track</h2>
            <p className="text-[#8A817C] text-[10px] uppercase tracking-[3px] font-bold">Class {student.class} • Personalised Roadmap</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 px-6 py-2 rounded-2xl">
            <span className="text-emerald-600 text-xs font-bold">{student.mastery[activeSubject] || 0}% Total Mastery</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {modules.map((mod, idx) => (
              <motion.div 
                key={mod.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[32px] border border-[#D9D1C7] overflow-hidden group hover:shadow-lg transition-all"
              >
                <div className="p-8 flex flex-col md:flex-row gap-6">
                  <div className="w-16 h-16 rounded-[24px] bg-[#F7F3EE] flex items-center justify-center shrink-0 group-hover:bg-[#5A5A40] transition-colors">
                    <span className="font-serif italic text-2xl text-[#5A5A40] group-hover:text-white">{idx + 1}</span>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start text-balance">
                      <h4 className="text-xl font-serif text-[#2D2D2A] leading-tight">{mod.name}</h4>
                      {idx === 0 ? (
                        <span className="px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-[8px] font-bold uppercase tracking-widest">Recommended Next</span>
                      ) : idx < 1 ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : null}
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {mod.topics.map(t => (
                        <span key={t} className="px-3 py-1 bg-[#FDFBF7] border border-[#D9D1C7] rounded-lg text-[9px] text-[#8A817C] font-semibold">{t}</span>
                      ))}
                    </div>

                    <div className="pt-4 flex gap-3">
                      <button className="bg-[#5A5A40] text-white px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#4A4A35] transition-all">
                        <PlayCircle className="w-3 h-3" /> Start Lesson
                      </button>
                      <button className="bg-white border border-[#D9D1C7] text-[#5A5A40] px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#F7F3EE] transition-all">
                        Practice Quiz
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {modules.length === 0 && (
              <div className="text-center py-20 bg-[#FDFBF7] rounded-[40px] border border-dashed border-[#D9D1C7]">
                <GraduationCap className="w-12 h-12 text-[#D9D1C7] mx-auto mb-4" />
                <p className="text-[#8A817C] font-serif italic text-sm">Synchronizing your grade {student.class} specific curriculum with live board guidelines...</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-[#5A5A40] rounded-[40px] p-8 text-white">
              <Lightbulb className="w-8 h-8 text-amber-400 mb-4" />
              <h4 className="text-lg font-serif italic mb-2">GuruShakti Insight</h4>
              <p className="text-xs text-white/70 leading-relaxed mb-6">
                Based on your last assessment, focusing on **{modules[0]?.topics[0] || 'Fundamentals'}** will give you the biggest boost to your {activeSubject} score.
              </p>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-amber-400" />
              </div>
              <p className="mt-2 text-[9px] font-bold uppercase tracking-widest text-white/50">Target: Critical Thinking</p>
            </div>

            <div className="bg-white rounded-[32px] border border-[#D9D1C7] p-8">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#8A817C] mb-6">Learning Assets</h5>
              <div className="space-y-4">
                {[
                  { label: 'Board Visual Guide', type: 'PDF' },
                  { label: 'Concept Mindmap', type: 'Image' },
                  { label: ' GuruShakti Audio Brief', type: 'Audio' }
                ].map(asset => (
                  <div key={asset.label} className="flex items-center justify-between p-4 bg-[#FDFBF7] rounded-2xl border border-[#D9D1C7] hover:border-[#5A5A40] transition-all cursor-pointer group">
                    <span className="text-xs font-bold text-[#2D2D2A]">{asset.label}</span>
                    <span className="text-[8px] bg-white px-2 py-1 rounded border border-[#D9D1C7] text-[#8A817C] font-bold uppercase">{asset.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Hero Welcome */}
      <div className="bg-gradient-to-br from-[#5A5A40] to-[#8B5E3C] rounded-[48px] p-10 text-white relative overflow-hidden shadow-2xl shadow-[#5A5A40]/30">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border border-white/10">
              <Flame className="w-3 h-3 text-orange-400 fill-orange-400" />
              5 Day Streak
            </span>
          </div>
          <h2 className="text-4xl font-serif italic mb-2">Hello, {student.name.split(' ')[0]}!</h2>
          <p className="text-white/70 text-sm max-w-md leading-relaxed">Your journey to mastery is 64% complete for this term. Ready to unlock the next chapter in your Class {student.class} voyage?</p>
          
          <div className="mt-8 flex gap-4">
            <button className="bg-white text-[#5A5A40] px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2 shadow-xl shadow-black/10">
              <Rocket className="w-4 h-4" />
              Continue Learning
            </button>
            <button className="bg-[#F7F3EE]/20 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
              View Stats
            </button>
          </div>
        </div>
        
        {/* Abstract Background Design */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        <Target className="absolute top-1/2 right-12 -translate-y-1/2 w-48 h-48 opacity-10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mastery Tracks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h3 className="text-xl font-serif italic text-[#2D2D2A]">Subject Mastery</h3>
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#8A817C]">Progress towards Class {student.class} goals</p>
            </div>
            <Layout className="w-5 h-5 text-[#D9D1C7]" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjects.map(([subject, score], i) => (
              <motion.div 
                key={subject}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveSubject(subject)}
                className="bg-white p-6 rounded-[32px] border border-[#D9D1C7] hover:border-[#5A5A40] transition-all group cursor-pointer hover:shadow-lg shadow-sm"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#F7F3EE] flex items-center justify-center group-hover:bg-[#5A5A40] transition-colors">
                    <BookOpen className="w-6 h-6 text-[#5A5A40] group-hover:text-white" />
                  </div>
                  <div className="text-right">
                    <span className="block text-2xl font-serif italic text-[#2D2D2A] leading-none">{score}%</span>
                    <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">Mastery</span>
                  </div>
                </div>
                <h4 className="font-bold text-[#2D2D2A] text-sm mb-3 underline decoration-[#D9D1C7] underline-offset-4 group-hover:decoration-[#5A5A40] transition-all">{subject}</h4>
                <div className="h-2 w-full bg-[#F7F3EE] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    className="h-full bg-[#5A5A40] rounded-full shadow-sm"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Guru Companion Module */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[40px] border-2 border-[#D9D1C7] relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white shadow-md">
                  <Star className="w-6 h-6 text-indigo-600 fill-indigo-600" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D2D2A] text-sm">Ask GuruShakti</h4>
                  <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-tighter">Your 24/7 Personal Tutor</p>
                </div>
              </div>
              
              <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#D9D1C7] mb-6 shadow-inner italic text-xs text-[#5A5A40] leading-relaxed">
                "You struggled with **Fractions** last week. Want me to help you solve a quick visual puzzle to master it?"
              </div>

              <div className="space-y-3">
                <button className="w-full bg-[#5A5A40] text-white py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#4A4A35] transition-all flex items-center justify-center gap-2">
                   Yes, start puzzle
                   <Zap className="w-3 h-3 fill-current text-amber-400" />
                </button>
                <button className="w-full bg-white border border-[#D9D1C7] text-[#8A817C] py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#F7F3EE] transition-all">
                  Show me theory first
                </button>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-8 rounded-[40px] border border-[#D9D1C7]">
            <h3 className="text-[10px] uppercase font-bold text-[#8A817C] tracking-[2px] mb-6">Recent Badges</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex flex-col items-center gap-2 grayscale transition-all hover:grayscale-0 cursor-default">
                  <div className="w-14 h-14 rounded-full bg-[#F7F3EE] flex items-center justify-center border border-[#D9D1C7] relative">
                    <Trophy className="w-6 h-6 text-[#8B5E3C]" />
                    <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1 border-2 border-white shadow-sm">
                      <CheckCircle2 className="w-2 h-2 text-white" />
                    </div>
                  </div>
                  <span className="text-[8px] font-bold text-[#8A817C] uppercase">Level {i}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 text-[#5A5A40] text-[9px] font-bold uppercase flex items-center justify-center gap-2 group">
              View Achievement Hall
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

