import React from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  BookOpen, 
  ClipboardCheck, 
  Users, 
  Settings,
  GraduationCap,
  Landmark,
  Calendar as CalendarIcon
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'guruchat', label: 'GuruShakti Chat', icon: MessageSquare },
    { id: 'lessons', label: 'Lesson Plans', icon: BookOpen },
    { id: 'assessment', label: 'Assessments', icon: ClipboardCheck },
    { id: 'timetable', label: 'Time Table', icon: CalendarIcon },
    { id: 'student', label: 'Student Portal', icon: GraduationCap },
    { id: 'hod', label: 'HOD Console', icon: Landmark },
    { id: 'parents', label: 'Parent Connect', icon: Users },
    { id: 'admin', label: 'Onboarding', icon: GraduationCap },
  ];

  return (
    <div className="w-64 h-screen bg-[#E8E1D9] text-[#3D3D3D] flex flex-col fixed left-0 top-0 border-r border-[#D9D1C7] z-20">
      <div className="p-6 flex items-center gap-3 border-b border-[#D9D1C7]">
        <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center text-white font-serif italic text-xl shadow-md">
          G
        </div>
        <div>
          <h1 className="font-serif font-semibold text-lg leading-none tracking-tight text-[#2D2D2A]">GuruShakti</h1>
          <p className="text-[10px] text-[#8A817C] uppercase tracking-widest mt-1 font-bold">AI Teacher Co-pilot</p>
        </div>
      </div>
      
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group relative",
              activeSection === item.id 
                ? "bg-white shadow-sm text-[#2D2D2A]" 
                : "text-[#5A5A40] opacity-70 hover:opacity-100 hover:bg-white/40"
            )}
            id={`nav-${item.id}`}
          >
            {activeSection === item.id && (
              <motion.div 
                layoutId="active-indicator"
                className="absolute left-0 w-1 h-6 bg-[#5A5A40] rounded-r-full"
              />
            )}
            <span className="text-[10px] font-bold tracking-widest opacity-40 group-hover:opacity-100">0{index + 1}</span>
            <item.icon className={cn("w-4 h-4", activeSection === item.id ? "text-[#5A5A40]" : "transition-transform")} />
            {item.label}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-[#D9D1C7] space-y-2">
        <div className="bg-[#D9D1C7]/50 rounded-xl p-4 mt-4 border border-[#D9D1C7]">
          <p className="text-[9px] uppercase tracking-wider font-bold mb-1 opacity-60 text-[#5A5A40]">CBSE COMPLIANCE</p>
          <p className="text-[11px] text-[#2D2D2A] leading-tight font-serif italic">
            "NEP 2020 emphasizes parental involvement as critical for holistic development."
          </p>
        </div>
      </div>
    </div>
  );
};
