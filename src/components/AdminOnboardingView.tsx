import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  MoreVertical,
  Mail,
  Calendar,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { mockTeachers } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Teacher, OnboardingStatus } from '../types';

export const AdminOnboardingView: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: OnboardingStatus) => {
    switch (status) {
      case 'Registered': return 'bg-blue-100 text-blue-600';
      case 'Training': return 'bg-amber-100 text-amber-600';
      case 'Verified': return 'bg-indigo-100 text-indigo-600';
      case 'Fully Onboarded': return 'bg-emerald-100 text-emerald-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIcon = (status: OnboardingStatus) => {
    switch (status) {
      case 'Registered': return <Clock className="w-3 h-3" />;
      case 'Training': return <TrendingUp className="w-3 h-3" />;
      case 'Verified': return <ShieldCheck className="w-3 h-3" />;
      case 'Fully Onboarded': return <CheckCircle2 className="w-3 h-3" />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif italic text-[#2D2D2A]">Admin Console</h2>
          <p className="text-[#8A817C] text-[10px] uppercase tracking-[3px] font-bold">Teacher Onboarding & Lifecycle Management</p>
        </div>
        <button className="bg-[#5A5A40] text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-[#4A4A35] transition-all shadow-lg shadow-[#5A5A40]/20 font-bold text-xs uppercase tracking-widest leading-none">
          <UserPlus className="w-4 h-4" />
          Onboard New Teacher
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Teachers', count: teachers.length, icon: Users, color: 'bg-white' },
          { label: 'Fully Onboarded', count: teachers.filter(t => t.status === 'Fully Onboarded').length, icon: CheckCircle2, color: 'bg-white' },
          { label: 'In Training', count: teachers.filter(t => t.status === 'Training').length, icon: TrendingUp, color: 'bg-white' },
          { label: 'Pending Verification', count: teachers.filter(t => t.status === 'Verified').length, icon: ShieldCheck, color: 'bg-white' },
        ].map((stat, i) => (
          <div key={i} className={cn("p-6 rounded-[32px] border border-[#D9D1C7] shadow-sm", stat.color)}>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#F7F3EE] flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-[#5A5A40]" />
              </div>
              <span className="text-2xl font-serif italic text-[#2D2D2A]">{stat.count}</span>
            </div>
            <p className="text-[10px] uppercase tracking-[2px] font-bold text-[#8A817C]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Main List Container */}
      <div className="bg-white rounded-[40px] border border-[#D9D1C7] overflow-hidden shadow-xl shadow-[#5A5A40]/5">
        <div className="p-8 border-b border-[#D9D1C7] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A817C]" />
            <input 
              type="text"
              placeholder="Search by name, email or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#F7F3EE] border-none rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-[#5A5A40]/20 placeholder:text-[#8A817C]/50"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <select className="bg-white border border-[#D9D1C7] rounded-xl px-4 py-2 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40]">
              <option>All Departments</option>
              <option>Science</option>
              <option>Math</option>
              <option>English</option>
            </select>
            <select className="bg-white border border-[#D9D1C7] rounded-xl px-4 py-2 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40]">
              <option>All Status</option>
              <option>Training</option>
              <option>Verified</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#FDFBF7] text-[10px] uppercase tracking-widest font-bold text-[#8A817C]">
                <th className="px-8 py-4">Teacher Profile</th>
                <th className="px-8 py-4">Onboarding Progress</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Joining Date</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F3EE]">
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-[#FDFBF7]/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#5A5A40] flex items-center justify-center text-white font-serif italic text-xl">
                        {teacher.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#2D2D2A] text-sm">{teacher.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] text-[#8B5E3C] bg-[#F7F3EE] px-1.5 py-0.5 rounded font-bold uppercase">{teacher.department}</span>
                          <span className="text-[10px] text-[#8A817C] flex items-center gap-1"><Mail className="w-3 h-3" /> {teacher.email}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="w-48">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[9px] font-bold text-[#8A817C] uppercase tracking-tighter">Completion</span>
                        <span className="text-[10px] font-bold text-[#2D2D2A]">{teacher.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#F7F3EE] rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${teacher.progress}%` }}
                          className="h-full bg-[#5A5A40] rounded-full"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest",
                      getStatusColor(teacher.status)
                    )}>
                      {getStatusIcon(teacher.status)}
                      {teacher.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm text-[#5A5A40] font-medium">
                    <div className="flex items-center gap-2 opacity-70">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(teacher.joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-[#8A817C] hover:text-[#2D2D2A] p-2 hover:bg-[#F7F3EE] rounded-xl transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredTeachers.length === 0 && (
          <div className="py-24 text-center">
            <Users className="w-12 h-12 text-[#D9D1C7] mx-auto mb-4" />
            <h3 className="text-xl font-serif italic text-[#8A817C]">No teachers found matching your search.</h3>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#D9D1C7] mt-2">Try adjusting your filters or search terms</p>
          </div>
        )}

        <div className="p-8 bg-[#FDFBF7] border-t border-[#D9D1C7] flex justify-between items-center">
          <p className="text-[10px] font-bold text-[#8A817C] uppercase tracking-widest">Showing {filteredTeachers.length} of {teachers.length} Professionals</p>
          <div className="flex gap-2">
            {[1, 2, 3].map(p => (
              <button key={p} className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all",
                p === 1 ? "bg-[#5A5A40] text-white" : "border border-[#D9D1C7] text-[#8A817C] hover:bg-white"
              )}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
