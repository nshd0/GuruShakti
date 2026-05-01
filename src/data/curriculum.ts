export interface Chapter {
  id: string;
  name: string;
  topics: string[];
  learningOutcomes: string[];
}

export interface ClassCurriculum {
  class: string;
  chapters: Chapter[];
}

export const K12_CURRICULUM: Record<string, ClassCurriculum[]> = {
  "Science": [
    {
      class: "8",
      chapters: [
        {
          id: "CH1",
          name: "Crop Production and Management",
          topics: ["Agricultural Practices", "Sowing", "Irrigation", "Protection from Weeds"],
          learningOutcomes: ["Understand crop cycles", "Identify modern irrigation methods"]
        },
        {
          id: "CH2",
          name: "Microorganisms: Friend and Foe",
          topics: ["Classification", "Commercial use", "Food Preservation", "Nitrogen Cycle"],
          learningOutcomes: ["Differentiate between beneficial and harmful microbes"]
        },
        {
          id: "CH4",
          name: "Materials: Metals and Non-Metals",
          topics: ["Physical Properties", "Chemical Properties", "Uses"],
          learningOutcomes: ["Understand reactivity series", "Explain corrosion"]
        }
      ]
    },
    {
      class: "10",
      chapters: [
        {
          id: "CH1",
          name: "Chemical Reactions and Equations",
          topics: ["Types of Reactions", "Balancing", "Redox"],
          learningOutcomes: ["Predict reaction products", "Balance complex equations"]
        }
      ]
    }
  ],
  "Math": [
    {
      class: "8",
      chapters: [
        {
          id: "CH1",
          name: "Rational Numbers",
          topics: ["Properties", "Number Line", "Inter-rational finding"],
          learningOutcomes: ["Apply distributive property"]
        },
        {
          id: "CH2",
          name: "Linear Equations in One Variable",
          topics: ["Solving Equations", "Real-world Appplications"],
          learningOutcomes: ["Model word problems into equations"]
        },
        {
          id: "CH12",
          name: "Exponents and Powers",
          topics: ["Laws of Exponents", "Standard Form"],
          learningOutcomes: ["Simplify exponential expressions"]
        }
      ]
    }
  ],
  "English": [
    {
      class: "8",
      chapters: [
        {
          id: "H1",
          name: "The Best Christmas Present in the World",
          topics: ["Text Analysis", "Contextual Vocabulary"],
          learningOutcomes: ["Empathize with war-time emotions"]
        },
        {
          id: "H2",
          name: "The Tsunami",
          topics: ["Narrative Structure", "Natural Disasters"],
          learningOutcomes: ["Identify narrative perspectives"]
        }
      ]
    }
  ],
  "Hindi": [
    {
      class: "8",
      chapters: [
        {
          id: "HN1",
          name: "ध्वनि (Dhwani)",
          topics: ["Poetry Analysis", "Metaphor"],
          learningOutcomes: ["Understand the optimism of the poet"]
        },
        {
          id: "HN2",
          name: "लाख की चूड़ियाँ (Lakh ki Chudiyan)",
          topics: ["Social Change", "Rural Economy"],
          learningOutcomes: ["Critical analysis of industrialization effects"]
        }
      ]
    }
  ],
  "Computer & AI": [
    {
      class: "8",
      chapters: [
        {
          id: "AI1",
          name: "Introduction to Artificial Intelligence",
          topics: ["AI Domains (CV, NLP, Data)", "Ethics"],
          learningOutcomes: ["Recognize AI in daily life"]
        },
        {
          id: "AI2",
          name: "AI Project Cycle",
          topics: ["Problem Scoping", "Data Acquisition", "Modelling"],
          learningOutcomes: ["Understand the stages of AI development"]
        }
      ]
    }
  ],
  "Art & Craft": [
    {
      class: "8",
      chapters: [
        {
          id: "ART1",
          name: "Indian Folk Art Traditions",
          topics: ["Madhubani", "Warli", "Pattachitra"],
          learningOutcomes: ["Create compositions using folk motifs"]
        }
      ]
    }
  ],
  "Physical Education": [
    {
      class: "8",
      chapters: [
        {
          id: "PE1",
          name: "Health and Physical Fitness",
          topics: ["Body Composition", "Endurance", "Flexibility"],
          learningOutcomes: ["Perform standardized fitness tests"]
        }
      ]
    }
  ]
};
