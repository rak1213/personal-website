import type { EducationData } from '@/types/data';

export const educationData: EducationData = {
  entries: [
    {
      id: 'smu',
      institution: 'Saint Mary\'s University',
      degree: 'Master of Science',
      field: 'Computing & Data Analytics',
      period: '2022 – 2024',
      location: 'Halifax, NS, Canada',
      gpa: '4.26 / 4.30',
      gpaValue: 4.26,
      distinction: 'Distinction',
      courses: ['Deep Learning', 'NLP', 'Big Data Analytics', 'Statistical Learning', 'Cloud Computing', 'Data Mining'],
    },
    {
      id: 'btech',
      institution: 'Shri Mata Vaishno Devi University',
      degree: 'Bachelor of Technology',
      field: 'Computer Science',
      period: '2018 – 2022',
      location: 'J&K, India',
      distinction: 'Overall Top 3',
      courses: ['Data Structures', 'Algorithms', 'Machine Learning', 'Database Systems', 'Operating Systems', 'Computer Networks'],
    },
  ],
};
