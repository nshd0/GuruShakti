import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  Award,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area 
} from 'recharts';
import { mockStudents } from '../data/mockData';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Department } from '../types';

const data = [
  { name: 'Mon', attendance: 85, mastery: 65 },
  { name: 'Tue', attendance: 88, mastery: 68 },
  { name: 'Wed', attendance: 82, mastery: 72 },
  { name: 'Thu', attendance: 90, mastery: 75 },
  { name: 'Fri', attendance: 87, mastery: 78 },
];

interface DashboardViewProps {
  department: Department;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ department }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-serif italic text-[#2D2D2A]">Teacher Dashboard</h2>
        <p className="text-[#8A817C] text-sm uppercase tracking-widest font-bold">{department} Dept • Class 8-A Overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Students', value: '32', icon: Users, trend: '+2 this month', trendUp: true, color: '#5A5A40' },
          { label: 'Avg Attendance', value: '87%', icon: Calendar, trend: '-3% from last week', trendUp: false, color: '#8B5E3C' },
          { label: 'Concept Mastery', value: '74%', icon: TrendingUp, trend: '+12% from Term 1', trendUp: true, color: '#5A5A40' },
          { label: 'Top Performers', value: '8', icon: Award, trend: '2 new qualifiers', trendUp: true, color: '#8B5E3C' }
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-6 rounded-2xl border border-[#D9D1C7] hover:shadow-lg transition-all relative overflow-hidden group"
            id={`stat-card-${i}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-[#F7F3EE] rounded-xl text-[#5A5A40] group-hover:bg-[#5A5A40] group-hover:text-white transition-colors">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full",
                stat.trendUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-[#8A817C] text-[10px] font-bold uppercase tracking-[2px]">{stat.label}</p>
            <h3 className="text-3xl font-serif italic mt-1 text-[#2D2D2A]">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Trend Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-[#D9D1C7]">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-serif italic text-[#2D2D2A]">Learning Velocity</h3>
              <p className="text-[10px] text-[#8A817C] font-bold uppercase tracking-widest mt-1">MONTHLY TREND • ATTENDANCE VS MASTERY</p>
            </div>
            <select className="bg-[#F7F3EE] border border-[#D9D1C7] rounded-lg text-xs font-bold px-4 py-2 cursor-pointer focus:ring-1 focus:ring-brand-primary text-[#5A5A40]">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5E3C" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#8B5E3C" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMastery" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5A5A40" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#5A5A40" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8E1D9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#8A817C', fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#8A817C', fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid #D9D1C7', backgroundColor: '#FDFBF7', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="attendance" 
                  stroke="#8B5E3C" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorAttendance)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="mastery" 
                  stroke="#5A5A40" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorMastery)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Alerts */}
        <div className="bg-white p-8 rounded-2xl border border-[#D9D1C7]">
          <h3 className="text-xl font-serif italic text-[#2D2D2A] mb-8">Priority Actions</h3>
          <div className="space-y-8">
            <div className="flex gap-5 group">
              <div className="w-1.5 h-12 bg-amber-200 rounded-full group-hover:bg-amber-400 transition-all"></div>
              <div>
                <p className="text-[10px] text-amber-700 font-bold uppercase tracking-widest mb-1">Parent Connect</p>
                <p className="text-sm font-bold text-[#2D2D2A] mb-1 leading-tight">Low attendance alert: Priya Sharma</p>
                <p className="text-xs text-[#8A817C] leading-relaxed">Dropped to 72% this week. CBSE threshold alert triggered.</p>
              </div>
            </div>
            
            <div className="flex gap-5 group">
              <div className="w-1.5 h-12 bg-[#5A5A40] opacity-30 rounded-full group-hover:opacity-100 transition-all"></div>
              <div>
                <p className="text-[10px] text-[#5A5A40] font-bold uppercase tracking-widest mb-1">Mastery Update</p>
                <p className="text-sm font-bold text-[#2D2D2A] mb-1 leading-tight">Concept Achieved: Arjun Verma</p>
                <p className="text-xs text-[#8A817C] leading-relaxed">Mastered "Analytical Skills" (92%). Enrichment recommended.</p>
              </div>
            </div>

            <div className="flex gap-5 group">
              <div className="w-1.5 h-12 bg-[#8B5E3C] opacity-30 rounded-full group-hover:opacity-100 transition-all"></div>
              <div>
                <p className="text-[10px] text-[#8B5E3C] font-bold uppercase tracking-widest mb-1">Board Compliance</p>
                <p className="text-sm font-bold text-[#2D2D2A] mb-1 leading-tight">New Circular: Acad-12/2026</p>
                <p className="text-xs text-[#8A817C] leading-relaxed">NEP-aligned AI ethics mandatory for Science Chapter 4.</p>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-10 py-3 rounded-full border border-[#D9D1C7] text-xs font-bold text-[#5A5A40] uppercase tracking-widest hover:bg-[#F7F3EE] transition-all">
            Full Task List
          </button>
        </div>
      </div>
      
      {/* Student List */}
      <div className="bg-white rounded-2xl border border-[#D9D1C7] overflow-hidden">
        <div className="p-6 border-b border-[#D9D1C7] flex justify-between items-center bg-[#FDFBF7]">
          <h3 className="font-serif italic text-lg text-[#2D2D2A]">Student Records</h3>
          <button className="text-xs font-bold text-[#5A5A40] border-b border-[#5A5A40] uppercase tracking-widest pb-0.5">Filter Class 8-A</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F7F3EE] text-left text-[10px] text-[#8A817C] font-bold uppercase tracking-[2px]">
                <th className="px-6 py-5">Full Name</th>
                <th className="px-6 py-5">Attendance</th>
                <th className="px-6 py-5">Mastery Index</th>
                <th className="px-6 py-5">Class-Sec</th>
                <th className="px-6 py-5 text-right">Insight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E1D9]">
              {mockStudents.slice(0, 5).map((student) => (
                <tr key={student.id} className="hover:bg-[#FDFBF7] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-xl bg-[#E8E1D9] flex items-center justify-center font-serif italic text-[#5A5A40]">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#2D2D2A]">{student.name}</p>
                        <p className="text-[10px] text-[#8A817C] font-bold">UID: {student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-[#4A4A4A]">{student.attendance}%</td>
                  <td className="px-6 py-4">
                    <div className="w-40 h-2 bg-[#E8E1D9] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#5A5A40] rounded-full transition-all duration-1000" 
                        style={{ width: `${student.attendance}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-[#8A817C]">{student.class}-{student.section}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[10px] font-bold text-[#5A5A40] bg-[#F7F3EE] border border-[#D9D1C7] px-4 py-2 rounded-full hover:bg-[#5A5A40] hover:text-white transition-all uppercase tracking-wider">
                      Open Profile
                    </button>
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
