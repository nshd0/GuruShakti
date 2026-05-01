import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Search, 
  Filter, 
  Plus, 
  AlertCircle, 
  CheckCircle2, 
  Star,
  Languages,
  Copy,
  Share2
} from 'lucide-react';
import { mockStudents } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Department } from '../types';

interface ParentCommViewProps {
  department: Department;
}

export const ParentCommView: React.FC<ParentCommViewProps> = ({ department }) => {
  const [selectedStudent, setSelectedStudent] = useState(mockStudents[0]);
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const notes = {
    progress: {
      en: `Dear Parent, your child ${selectedStudent.name} has been showing consistent progress in ${department}. They have mastered several key concepts this week. We recommend encouraging them to continue this momentum at home.`,
      hi: `प्रिय अभिभावक, आपका बच्चा ${selectedStudent.name} ${
        department === 'Science' ? 'विज्ञान' : 
        department === 'Math' ? 'गणित' : 
        department === 'English' ? 'अंग्रेजी' :
        department === 'Hindi' ? 'हिंदी' :
        department === 'Computer & AI' ? 'कंप्यूटर और एआई' :
        department === 'Art & Craft' ? 'कला और शिल्प' :
        department === 'Physical Education' ? 'शारीरिक शिक्षा' : department
      } में निरंतर प्रगति कर रहा है। उन्होंने इस सप्ताह कई महत्वपूर्ण अवधारणाओं में महारत हासिल की है।`
    },
    alert: {
      en: `Important Notice: ${selectedStudent.name}'s attendance has dropped to ${selectedStudent.attendance}%. Regular attendance is crucial for conceptual continuity in ${department}. Please discuss this with your child.`,
      hi: `महत्वपूर्ण सूचना: ${selectedStudent.name} की उपस्थिति गिरकर ${selectedStudent.attendance}% हो गई है। ${
        department === 'Science' ? 'विज्ञान' : 
        department === 'Math' ? 'गणित' : 
        department === 'English' ? 'अंग्रेजी' :
        department === 'Hindi' ? 'हिंदी' :
        department === 'Computer & AI' ? 'कंप्यूटर और एआई' :
        department === 'Art & Craft' ? 'कला और शिल्प' :
        department === 'Physical Education' ? 'शारीरिक शिक्षा' : department
      } में वैचारिक निरंतरता के लिए नियमित उपस्थिति महत्वपूर्ण है।`
    },
    strength: {
      en: `${selectedStudent.name} displayed exceptional creativity during today's ${department} project. Their ability to connect theory with practical application is commendable. Keep up the great work!`,
      hi: `${selectedStudent.name} ने आज के ${
        department === 'Science' ? 'विज्ञान' : 
        department === 'Math' ? 'गणित' : 
        department === 'English' ? 'अंग्रेजी' :
        department === 'Hindi' ? 'हिंदी' :
        department === 'Computer & AI' ? 'कंप्यूटर और एआई' :
        department === 'Art & Craft' ? 'कला और शिल्प' :
        department === 'Physical Education' ? 'शारीरिक शिक्षा' : department
      } प्रोजेक्ट के दौरान असाधारण रचनात्मकता प्रदर्शित की।`
    }
  };

  return (
    <div className="flex gap-8 h-full animate-in slide-in-from-bottom-4 duration-500">
      {/* Student Selector Sidebar */}
      <div className="w-80 bg-white rounded-2xl border border-[#D9D1C7] flex flex-col h-[calc(100vh-10rem)] shadow-sm">
        <div className="p-5 border-b border-[#D9D1C7]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8A817C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search students..." 
              className="w-full pl-10 pr-4 py-2 bg-[#F7F3EE] border border-[#D9D1C7] rounded-xl text-sm focus:ring-1 focus:ring-[#5A5A40]"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {mockStudents.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedStudent(s)}
              className={cn(
                "w-full text-left px-4 py-4 rounded-xl transition-all flex items-center gap-4",
                selectedStudent.id === s.id ? "bg-[#5A5A40] text-white shadow-md shadow-black/10" : "hover:bg-[#F7F3EE] bg-transparent"
              )}
            >
              <div className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center font-serif italic text-sm",
                selectedStudent.id === s.id ? "bg-white/20" : "bg-[#E8E1D9] text-[#5A5A40]"
              )}>
                {s.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold truncate">{s.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={cn(
                    "text-[8px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-widest",
                    selectedStudent.id === s.id ? "bg-white/20" : "bg-[#F7F3EE] text-[#8A817C]"
                  )}>
                    CL-{s.class}
                  </span>
                  <span className={cn(
                    "text-[8px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-widest",
                    s.attendance < 80 ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-600"
                  )}>
                    {s.attendance}% ATN
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Communication Composer */}
      <div className="flex-1 space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-[#D9D1C7] shadow-sm">
          <div className="flex justify-between items-center mb-10 border-b border-[#F7F3EE] pb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[3px] font-bold text-[#8A817C] mb-1">Parent Connect</p>
              <h3 className="text-2xl font-serif italic text-[#2D2D2A]">
                Update for {selectedStudent.name}
              </h3>
            </div>
            <div className="flex bg-[#E8E1D9] p-1 rounded-full border border-[#D9D1C7]">
              <button 
                onClick={() => setLang('en')}
                className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${lang === 'en' ? 'bg-white shadow-sm text-[#5A5A40]' : 'text-[#8A817C]'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('hi')}
                className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${lang === 'hi' ? 'bg-white shadow-sm text-[#5A5A40]' : 'text-[#8A817C]'}`}
              >
                HI
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Note Templates */}
            {[
              { id: 'progress', title: 'Progress Update', icon: CheckCircle2, color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-100' },
              { id: 'alert', title: 'Attendance Alert', icon: AlertCircle, color: 'text-rose-700', bg: 'bg-rose-50', border: 'border-rose-100' },
              { id: 'strength', title: 'Strength Note', icon: Star, color: 'text-[#8B5E3C]', bg: 'bg-[#FDFBF7]', border: 'border-[#F1EDE9]' }
            ].map((type) => (
              <div key={type.id} className="p-6 rounded-2xl border border-[#D9D1C7] bg-[#FDFBF7] relative group hover:border-[#5A5A40] transition-all flex flex-col">
                <div className={cn("w-12 h-12 rounded-xl mb-6 flex items-center justify-center border shadow-sm", type.bg, type.color, type.border)}>
                  <type.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm text-[#2D2D2A] mb-3">{type.title}</h4>
                <p className="text-xs text-[#4A4A4A] leading-relaxed font-serif italic mb-8 flex-1">
                  "{notes[type.id as keyof typeof notes][lang].substring(0, 100)}..."
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 bg-white border border-[#D9D1C7] rounded-full text-[9px] font-bold uppercase tracking-widest text-[#5A5A40] hover:bg-[#F7F3EE] flex items-center justify-center gap-2">
                    <Copy className="w-3.5 h-3.5" /> COPY
                  </button>
                  <button className="flex-1 py-2.5 bg-[#5A5A40] text-white rounded-full text-[9px] font-bold uppercase tracking-widest hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-black/10">
                    <Share2 className="w-3.5 h-3.5" /> SEND
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assisted Generator */}
        <div className="bg-[#E8E1D9]/40 p-10 rounded-3xl border border-[#D9D1C7] flex items-start gap-8 border-dashed relative overflow-hidden">
          <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-[#5A5A40] border border-[#D9D1C7] shrink-0">
            <Languages className="w-7 h-7" />
          </div>
          <div className="flex-1 relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#5A5A40] rounded-full animate-pulse"></span>
              <h4 className="font-bold text-[#5A5A40] text-sm uppercase tracking-widest">GuruShakti Smart Insight</h4>
            </div>
            <p className="text-sm text-[#3D3D3D] leading-relaxed mb-6 font-serif italic">
              Our AI analysis suggests addressing <strong>{selectedStudent.name}'s</strong> high engagement in hands-on Science activities. 
              While their score is {selectedStudent.mastery['Science']}%, their practical curiosity indicates a strong intuitive grasp.
            </p>
            <div className="flex gap-6">
              <button className="text-[10px] font-bold text-[#5A5A40] border-b border-[#5A5A40] uppercase tracking-widest pb-0.5 hover:opacity-70 transition-opacity">Draft Full Update</button>
              <button className="text-[10px] font-bold text-[#5A5A40] border-b border-[#5A5A40] uppercase tracking-widest pb-0.5 hover:opacity-70 transition-opacity">Get Home Activity Link</button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-3xl -mr-12 -mt-12"></div>
        </div>
      </div>
    </div>
  );
};
