export type Tag =
  | 'ai'
  | 'devops'
  | 'backend'
  | 'frontend'
  | 'cybersecurity'
  | 'blockchain';

export interface Profile {
  name: string;
  title: string;
  summary: string;
  email: string;
  location: string;
  websiteUrl?: string;
  linkedInUrl?: string;
  githubUrl?: string;
  avatarUrl?: string;
}

export interface Experience {
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface Skill {
  name: string;
  category?: string;
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  thumbnailUrl?: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  tags: Tag[];
  date: string;
  readingTime: number;
}

export interface Cv {
  profile: Profile;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
}
