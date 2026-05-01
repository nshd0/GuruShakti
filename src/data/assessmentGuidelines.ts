export interface PedagogyStage {
  name: string;
  ageRange: string;
  classes: string;
  focus: string;
  assessmentMethods: string[];
  learningGoals: string[];
}

export const ASSESSMENT_GUIDELINES: PedagogyStage[] = [
  {
    name: "Foundational Stage",
    ageRange: "3-8 years",
    classes: "Preschool to Class 2",
    focus: "Play-based, discovery-based, and activity-based learning.",
    assessmentMethods: [
      "Observation of child's play and interactions",
      "Analysis of child's work/artifacts (drawings, clay models)",
      "Conversational assessment",
      "Teacher's observations in Holistic Progress Card (HPC)"
    ],
    learningGoals: [
      "Physical Development (Health and Wellness)",
      "Socio-Emotional-Ethical Development",
      "Cognitive Development",
      "Language and Literacy Development",
      "Aesthetic and Cultural Development"
    ]
  },
  {
    name: "Preparatory Stage",
    ageRange: "8-11 years",
    classes: "Class 3 to 5",
    focus: "Introduction to specialized subjects and formal classroom learning.",
    assessmentMethods: [
      "Short written tests and assignments",
      "Portfolios documenting progress",
      "Peer and Self-assessment",
      "Performance tasks (demonstrations)"
    ],
    learningGoals: [
      "Developing basic math and literacy skills",
      "Understanding nature and environment",
      "Developing ethical and social values",
      "Promoting physical health and arts"
    ]
  },
  {
    name: "Middle Stage",
    ageRange: "11-14 years",
    classes: "Class 6 to 8",
    focus: "Subject-centered and competency-based pedagogy.",
    assessmentMethods: [
      "Project-based assessments",
      "Case studies and problem-solving tasks",
      "Regular class tests and quizzes",
      "Yearly/Term-end school exams"
    ],
    learningGoals: [
      "Subject-specific competencies",
      "Critical thinking and evidence-based reasoning",
      "Vocational exposure",
      "Constitutional values and citizenship"
    ]
  },
  {
    name: "Secondary Stage",
    ageRange: "14-18 years",
    classes: "Class 9 to 12",
    focus: "Choice-based subject selection and deeper conceptual mastery.",
    assessmentMethods: [
      "External Board Examinations (with reduced stress)",
      "Choice-based assessments",
      "Research projects and presentations",
      "Competency-integrated testing"
    ],
    learningGoals: [
      "In-depth subject knowledge",
      "Self-directed learning and autonomy",
      "Preparedness for higher education or careers",
      "Advanced analytical and creative skills"
    ]
  }
];
