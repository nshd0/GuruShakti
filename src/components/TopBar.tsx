import React from 'react';
import { Bell, Search, User, Languages, BookMarked } from 'lucide-react';
import { Department } from '../types';

interface TopBarProps {
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  department: Department;
  setDepartment: (dept: Department) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ 
  language, 
  setLanguage, 
  department, 
  setDepartment 
}) => {
  const departments: { value: Department; label: string }[] = [
    { value: 'English', label: 'English' },
    { value: 'Hindi', label: 'Hindi' },
    { value: 'Math', label: 'Math' },
    { value: 'Science', label: 'Science' },
    { value: 'Computer & AI', label: 'Comp & AI' },
    { value: 'Art & Craft', label: 'Art' },
    { value: 'Physical Education', label: 'PE' }
  ];

  return (
    <header className="h-20 bg-white/40 backdrop-blur-sm border-b border-[#D9D1C7] flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
        <div className="flex flex-col shrink-0">
          <h2 className="text-xl font-serif italic text-[#2D2D2A]">Academic Console</h2>
          <p className="text-[10px] uppercase tracking-widest text-[#8A817C] font-bold">CBSE/NCF Aligned Support</p>
        </div>

        <div className="h-8 w-px bg-[#D9D1C7] hidden lg:block mx-2"></div>

        <div className="hidden lg:flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
          <span className="text-[9px] font-bold uppercase tracking-widest text-[#8A817C] shrink-0">Dept:</span>
          <div className="flex bg-[#E8E1D9]/50 p-0.5 rounded-lg border border-[#D9D1C7] whitespace-nowrap">
            {departments.map((dept) => (
              <button
                key={dept.value}
                onClick={() => setDepartment(dept.value)}
                className={`px-3 py-1.5 text-[9px] uppercase tracking-widest font-bold rounded-md transition-all ${
                  department === dept.value 
                    ? 'bg-[#5A5A40] text-white shadow-sm' 
                    : 'text-[#5A5A40] hover:bg-white/40'
                }`}
              >
                {dept.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 px-4 py-2 bg-white border border-[#D9D1C7] rounded-full text-xs font-medium">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Circular Acad-12/2026 Sync Active
        </div>
        
        <div className="flex items-center gap-2 bg-[#E8E1D9] p-1 rounded-lg border border-[#D9D1C7]">
          <button 
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded-md transition-all ${language === 'en' ? 'bg-white shadow-sm text-[#5A5A40]' : 'text-[#8A817C]'}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLanguage('hi')}
            className={`px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded-md transition-all ${language === 'hi' ? 'bg-white shadow-sm text-[#5A5A40]' : 'text-[#8A817C]'}`}
          >
            HI
          </button>
        </div>
        
        <div className="flex items-center gap-3 pl-6 border-l border-[#D9D1C7]">
          <div className="text-right">
            <p className="text-sm font-serif italic font-semibold text-[#2D2D2A]">Mrs. Sharma</p>
            <p className="text-[10px] text-[#8A817C] font-bold uppercase tracking-tighter">8-A Teacher</p>
          </div>
          <div className="w-10 h-10 bg-[#8B5E3C] rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
             <User className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};
