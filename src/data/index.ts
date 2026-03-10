import { heroData } from './hero';
import { aboutData } from './about';
import { experienceData } from './experience';
import { skillsData } from './skills';
import { projectsData } from './projects';
import { publicationsData } from './publications';
import { educationData } from './education';
import type { SectionName, SectionDataMap } from '@/types/data';

const sectionRegistry: Record<SectionName, unknown> = {
  hero: heroData,
  about: aboutData,
  experience: experienceData,
  skills: skillsData,
  projects: projectsData,
  publications: publicationsData,
  education: educationData,
};

export function getSectionData<T extends SectionName>(section: T): SectionDataMap[T] | null {
  const data = sectionRegistry[section];
  return (data as SectionDataMap[T]) ?? null;
}

export const validSections: SectionName[] = ['hero', 'about', 'experience', 'skills', 'projects', 'publications', 'education'];

export { heroData, aboutData, experienceData, skillsData, projectsData, publicationsData, educationData };
