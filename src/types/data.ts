export interface HeroData {
  name: string;
  titles: string[];
  subtitle: string;
  cta: {
    linkedin: string;
    github: string;
    resumePath: string;
  };
}

export interface AboutData {
  summary: string[];
  terminalProfile: {
    name: string;
    role: string;
    location: string;
    experience: string;
    focus: string[];
    languages: string[];
    currentlyBuilding: string;
  };
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  technologies: string[];
}

export interface ExperienceData {
  entries: ExperienceEntry[];
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
}

export interface ProjectsData {
  entries: ProjectEntry[];
}

export interface PublicationEntry {
  id: string;
  title: string;
  venue: string;
  year: number;
  authors: string;
  doi?: string;
  link?: string;
  type: 'paper' | 'award';
  description?: string;
}

export interface PublicationsData {
  entries: PublicationEntry[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  gpa?: string;
  gpaValue?: number;
  distinction?: string;
  courses: string[];
}

export interface EducationData {
  entries: EducationEntry[];
}

export type SectionName = 'hero' | 'about' | 'experience' | 'skills' | 'projects' | 'publications' | 'education';

export type SectionDataMap = {
  hero: HeroData;
  about: AboutData;
  experience: ExperienceData;
  skills: SkillsData;
  projects: ProjectsData;
  publications: PublicationsData;
  education: EducationData;
};
