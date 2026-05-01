import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardView } from './components/DashboardView';
import { GuruChatView } from './components/GuruChatView';
import { LessonPlansView } from './components/LessonPlansView';
import { ParentCommView } from './components/ParentCommView';
import { AssessmentView } from './components/AssessmentView';
import { AdminOnboardingView } from './components/AdminOnboardingView';
import { HODDashboardView } from './components/HODDashboardView';
import { TimeTableView } from './components/TimeTableView';
import { StudentPortalView } from './components/StudentPortalView';
import { AnimatePresence, motion } from 'motion/react';
import { Department } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [department, setDepartment] = useState<Department>('Science');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardView department={department} />;
      case 'guruchat': return <GuruChatView department={department} />;
      case 'lessons': return <LessonPlansView department={department} />;
      case 'assessment': return <AssessmentView department={department} />;
      case 'timetable': return <TimeTableView />;
      case 'student': return <StudentPortalView />;
      case 'hod': return <HODDashboardView department={department} />;
      case 'parents': return <ParentCommView department={department} />;
      case 'admin': return <AdminOnboardingView />;
      default: return <DashboardView department={department} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EE] flex text-[#3D3D3D]">
      {/* Sidebar - Fixed */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopBar 
          language={language} 
          setLanguage={setLanguage} 
          department={department}
          setDepartment={setDepartment}
        />
        
        <main className="p-8 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

