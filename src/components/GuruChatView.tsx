import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Languages, ChevronRight, FileText, Users, Calendar } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getGuruShaktiResponse } from '../lib/gemini';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Department, Student } from '../types';
import { mockStudents } from '../data/mockData';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  type?: 'lesson' | 'worksheet' | 'parent' | 'pd';
}

interface GuruChatViewProps {
  department: Department;
}

export const GuruChatView: React.FC<GuruChatViewProps> = ({ department }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: `Namaste! I am GuruShakti, your AI Teacher Co-pilot for ${department}. I am fully aligned with the K12 CBSE/NCERT 2026-27 curriculum framework. How can I assist you today?\n\nI can help you with:\n- ${department} Lesson Planning\n- Creating ${department} Worksheets\n- Student-customized support\n- Personalized Parent Communications`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string | 'none'>('none');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const selectedStudent = mockStudents.find(s => s.id === selectedStudentId);
    
    let studentCtx = "";
    if (selectedStudent) {
      studentCtx = `
        CURRENT STUDENT CONTEXT:
        Name: ${selectedStudent.name}
        Roll No: ${selectedStudent.rollNo}
        Class: ${selectedStudent.class}-${selectedStudent.section}
        House: ${selectedStudent.house}
        Blood Group: ${selectedStudent.bloodGroup}
        Parent Info: Mother (${selectedStudent.motherName}), Father (${selectedStudent.fatherName})
        Attendance: ${selectedStudent.attendance}%
        Current Mastery in ${department}: ${selectedStudent.mastery[department] || 'N/A'}%
        Recent Marks: ${selectedStudent.recentMarks.join(', ')}
        Strengths: ${selectedStudent.strengths.join(', ')}
        Weaknesses: ${selectedStudent.weaknesses.join(', ')}
        Task: Tailor your response specifically for this student if relevant to the request.
      `;
    }

    const systemInstruction = `
      You are GuruShakti, an AI teacher agent exclusively for CBSE schools in India.
      Current Department Focus: ${department}.
      Align with NEP 2020 and NCF 2023. 
      You have deep, direct access to the entire NCERT K12 digital repository (Classes 1-12) for all subjects.
      Use detailed NCERT syllabi, chapter-wise learning outcomes, and CBSE guidelines fresh up to May 2026.

      PEDAGOGY STAGES & ASSESSMENT GUIDELINES (NCF 2023):
      - Foundational (Preschool-Class 2): Play-based, observation, no written exams. Focus on Physical, Socio-Emotional, Cognitive, Language.
      - Preparatory (Classes 3-5): Formal subjects, conceptual understanding, short written tests, portfolios, peer assessment.
      - Middle (Classes 6-8): Competency-based, project work, critical thinking, regular quizzes.
      - Secondary (Classes 9-12): Subject mastery, board alignment, modular exams, research projects.

      When assessing, follow "Learning Goals" and "Learning Outcomes" mapped to these stages. 
      
      Output in Markdown format. Use tables for lesson plans.
      If asked for parent notes, provide both English and Hindi versions.
      Tone: Professional, supportive, and concise.
      ${studentCtx}
    `;

    const response = await getGuruShaktiResponse(userMessage, systemInstruction);
    setMessages(prev => [...prev, { role: 'assistant', content: response || "I'm sorry, I couldn't process that." }]);
    setIsLoading(false);
  };

  const quickPrompts = [
    { label: 'Lesson Plan for Class 8 Science', icon: Calendar, prompt: 'Create a 3-day lesson plan for Class 8 Science Chapter 4: Materials – Metals and Non-Metals' },
    { label: 'Parent Update for Mastery', icon: Users, prompt: 'Generate a parent update for a student who mastered Class 8 Geometry' },
    { label: 'Remedial Worksheet', icon: FileText, prompt: 'Create a remedial worksheet for Class 7 Fraction addition' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar" ref={scrollRef}>
        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i}
              className={cn(
                "flex gap-4",
                m.role === 'user' ? "flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                m.role === 'user' ? "bg-[#8B5E3C] text-white" : "bg-white text-[#5A5A40] border border-[#D9D1C7]"
              )}>
                {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-6 h-6" />}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-2xl p-5 shadow-sm",
                m.role === 'user' ? "bg-[#8B5E3C] text-white" : "bg-white border border-[#D9D1C7]"
              )}>
                <div className={cn(
                  "prose prose-sm max-w-none",
                  m.role === 'user' ? "prose-invert" : "prose-slate"
                )}>
                  <ReactMarkdown 
                    components={{
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-4 rounded-xl border border-[#D9D1C7] bg-[#FDFBF7]">
                          <table className="min-w-full divide-y divide-[#D9D1C7]">{children}</table>
                        </div>
                      ),
                      th: ({ children }) => <th className="px-4 py-3 bg-[#F7F3EE] text-left text-[10px] font-bold uppercase tracking-wider text-[#8A817C] whitespace-nowrap">{children}</th>,
                      td: ({ children }) => <td className="px-4 py-3 text-sm text-[#4A4A4A] border-t border-[#E8E1D9] font-serif italic italic">{children}</td>,
                    }}
                  >
                    {m.content}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white text-brand-primary border border-slate-100 flex items-center justify-center animate-pulse">
              <Bot className="w-6 h-6" />
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl px-6 py-4 flex gap-2 items-center">
              <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-200"></div>
              <span className="text-xs text-slate-400 font-medium ml-2">GuruShakti is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {messages.length < 3 && (
        <div className="px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          {quickPrompts.map((q) => (
            <button
              key={q.label}
              onClick={() => { setInput(q.prompt); }}
              className="p-4 bg-white border border-[#D9D1C7] rounded-xl text-left hover:border-[#5A5A40] hover:shadow-md transition-all group"
            >
              <q.icon className="w-5 h-5 text-[#5A5A40] mb-2" />
              <p className="text-sm font-bold leading-tight group-hover:text-[#5A5A40] transition-colors">{q.label}</p>
              <p className="text-[10px] text-[#8A817C] mt-1 line-clamp-1 italic">{q.prompt}</p>
            </button>
          ))}
        </div>
      )}

      <div className="p-4 bg-white border border-[#D9D1C7] rounded-2xl shadow-lg mt-2 mx-4 mb-6">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#F7F3EE]">
          <div className="flex items-center gap-2 group relative">
            <Users className="w-4 h-4 text-[#8A817C]" />
            <select 
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="text-[10px] uppercase tracking-widest font-bold bg-[#F7F3EE] border-none rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-[#5A5A40] text-[#5A5A40] cursor-pointer"
            >
              <option value="none">General Class View</option>
              {mockStudents.map(student => (
                <option key={student.id} value={student.id}>Context: {student.name}</option>
              ))}
            </select>
            {selectedStudentId !== 'none' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-2 h-2 bg-[#8B5E3C] rounded-full absolute -top-1 -right-1"
              />
            )}
          </div>
          <div className="h-4 w-px bg-[#D9D1C7]"></div>
          <span className="text-[10px] text-[#8A817C] font-serif italic truncate">
            {selectedStudentId === 'none' 
              ? "Asking about general planning or multiple students..." 
              : `GuruShakti will tailor responses for ${mockStudents.find(s => s.id === selectedStudentId)?.name}`
            }
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask GuruShakti to plan a lesson, create a quiz, or write a parent note..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-[#8A817C]"
            disabled={isLoading}
            id="ai-input"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={cn(
              "p-3 rounded-xl transition-all flex items-center gap-2",
              input.trim() ? "bg-[#5A5A40] text-white shadow-lg shadow-black/10" : "bg-[#F7F3EE] text-[#8A817C]"
            )}
          >
            {isLoading ? <div className="w-5 h-5 border-2 border-[#8A817C] border-t-white rounded-full animate-spin"></div> : <Send className="w-5 h-5" />}
          </button>
        </form>
        <div className="flex items-center gap-4 mt-3 px-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8A817C] uppercase tracking-[2px]">
            <Sparkles className="w-3 h-3 text-[#8B5E3C]" />
            COMPLIANCE V2026
          </div>
          <div className="h-4 w-px bg-[#D9D1C7]"></div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8A817C] uppercase tracking-[2px]">
            <Languages className="w-3 h-3" />
            Multilingual Support
          </div>
        </div>
      </div>
    </div>
  );
};
