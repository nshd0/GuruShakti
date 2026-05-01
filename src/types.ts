
export type Department = 'English' | 'Hindi' | 'Math' | 'Science' | 'Computer & AI' | 'Art & Craft' | 'Physical Education';

export interface Student {
  id: string;
  name: string;
  rollNo: number;
  class: string;
  section: string;
  house: string;
  dob: string;
  bloodGroup: string;
  motherName: string;
  fatherName: string;
  address: string;
  contact: string;
  attendance: number; // percentage
  mastery: { [subject: string]: number }; // percentage
  recentMarks: number[];
  strengths: string[];
  weaknesses: string[];
}

export interface LessonPlan {
  id: string;
  class: string;
  subject: string;
  chapter: string;
  duration: string;
  days: {
    day: number;
    period: number;
    topic: string;
    objective: string;
    activity: string;
    differentiation: string;
    assessment: string;
    resources: string[];
  }[];
}

export interface ParentNote {
  studentId: string;
  type: 'progress' | 'alert' | 'strength';
  content: string;
  contentHindi: string;
  suggestedHomeActivity: string;
  importantNote?: string;
  date: string;
}

export type OnboardingStatus = 'Registered' | 'Training' | 'Verified' | 'Fully Onboarded';

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: Department;
  status: OnboardingStatus;
  joiningDate: string;
  progress: number; // 0-100
}

export interface TimeTableSlot {
  period: number;
  class: string;
  day: string;
}

export interface TeacherSchedule {
  teacherId: string;
  teacherName: string;
  slots: TimeTableSlot[];
}

export interface SubstitutionRequest {
  absentTeacherId: string;
  day: string;
  period: number;
  class: string;
  timestamp: string;
}

export interface AttendanceRecord {
  date: string;
  present: string[]; // student ids
  absent: string[];
}
