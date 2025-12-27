export interface Subject {
  id: string;
  name: string;
  topics: string[];
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: "cse" | "ece" | "aids";
  subjects: Subject[];
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "notes" | "pdf" | "video" | "tutorial";
  departmentId: string;
  subjectId: string;
  topic: string;
  uploadedBy: string;
  uploadedAt: string;
  downloads: number;
  rating: number;
  videoUrl?: string;
  tags: string[];
}

export interface QuestionPaper {
  id: string;
  title: string;
  departmentId: string;
  subjectId: string;
  year: number;
  examType: "mid-semester" | "end-semester" | "placement";
  importantTopics: string[];
  repeatedQuestions: string[];
  downloadUrl: string;
}

export interface Experience {
  id: string;
  title: string;
  author: string;
  departmentId: string;
  type: "placement" | "internship" | "academic" | "career";
  content: string;
  date: string;
  likes: number;
  tips: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: "hackathon" | "workshop" | "exhibition" | "volunteering" | "seminar";
  date: string;
  location: string;
  departments: string[];
  registrationLink: string;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  departmentId: string;
  duration: string;
  stipend: string;
  requiredSkills: string[];
  applicationDeadline: string;
  description: string;
  preparationTips: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
