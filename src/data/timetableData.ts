import { TeacherSchedule } from '../types';

export const TEACHER_SCHEDULES: TeacherSchedule[] = [
  {
    teacherId: "T001", // Mapping Ms. Gayatri
    teacherName: "Ms. Gayatri",
    slots: [
      { day: "MON", period: 2, class: "IB" },
      { day: "MON", period: 3, class: "IIB" },
      { day: "MON", period: 5, class: "IC" },
      { day: "TUE", period: 2, class: "VIIIC" },
      { day: "TUE", period: 3, class: "IID" },
      { day: "TUE", period: 4, class: "IIIB" },
      { day: "TUE", period: 5, class: "VIB" },
      { day: "TUE", period: 6, class: "VIIIB" },
      { day: "TUE", period: 7, class: "VIIA" },
      { day: "TUE", period: 8, class: "IIIA" },
      { day: "WED", period: 2, class: "VC" },
      { day: "WED", period: 3, class: "IIC" },
      { day: "WED", period: 4, class: "IVA" },
      { day: "WED", period: 5, class: "IA" },
      { day: "WED", period: 6, class: "IVC" },
      { day: "WED", period: 7, class: "VB" },
      { day: "WED", period: 8, class: "VID" }
    ]
  },
  {
    teacherId: "T002", // Mapping Mr. Bijoy Das
    teacherName: "Mr. Bijoy Das",
    slots: [
      { day: "MON", period: 3, class: "IVC" },
      { day: "MON", period: 4, class: "IVC" },
      { day: "MON", period: 5, class: "VIIIA+B" },
      { day: "MON", period: 6, class: "VIIIA+B" },
      { day: "MON", period: 7, class: "VA+B" },
      { day: "MON", period: 8, class: "VA+B" },
      { day: "TUE", period: 1, class: "II(A+B)" },
      { day: "TUE", period: 2, class: "II(A+B)" },
      { day: "TUE", period: 3, class: "IA+B" },
      { day: "TUE", period: 4, class: "IA+B" },
      { day: "TUE", period: 7, class: "VC+D" },
      { day: "TUE", period: 8, class: "VC+D" }
    ]
  },
  {
    teacherId: "T003", // Mapping Ms. Priyanka Sharma
    teacherName: "Ms. Priyanka Sharma",
    slots: [
      { day: "MON", period: 1, class: "IT(VIB+D)" },
      { day: "MON", period: 3, class: "COMP(IIIA)" },
      { day: "MON", period: 5, class: "AI IXA" },
      { day: "MON", period: 7, class: "COMP(VD)" },
      { day: "MON", period: 8, class: "COMP(III)" }
    ]
  }
];

export const DAYS = ["MON", "TUE", "WED", "THUR", "FRI", "SAT"];
export const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8];
