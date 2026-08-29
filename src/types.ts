export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface Profile {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  skills: string[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
}

export type TemplateId = 'classic' | 'sharp' | 'compact';

export interface ResumeVersion {
  id: string;
  name: string;
  createdAt: number;
  jobTitle: string;
  company: string;
  jobDescription: string;
  templateId: TemplateId;
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  profile: Profile;
  summary: string;
}

export const emptyProfile: Profile = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  summary: '',
  skills: [],
  experience: [],
  education: [],
};
