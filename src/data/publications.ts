import type { PublicationsData } from '@/types/data';

export const publicationsData: PublicationsData = {
  entries: [
    {
      id: 'springer-paper',
      title: 'A Novel Approach to Rental Market Analysis Using Large Language Models and Machine Learning',
      venue: 'Springer Lecture Notes in Computer Science (LNCS), IJCRS 2024',
      year: 2024,
      authors: 'Rakshit Gupta et al.',
      doi: 'https://doi.org/10.1007/978-3-031-65668-2_17',
      link: 'https://doi.org/10.1007/978-3-031-65668-2_17',
      type: 'paper',
      description: 'Published research on rental market analysis combining LLM-powered web scraping with ensemble ML models for rent prediction.',
    },
    {
      id: 'competition-win',
      title: 'Winner — IJCRS 2024 Data Mining Competition',
      venue: 'IJCRS 2024 (in collaboration with Southwest Properties, Halifax)',
      year: 2024,
      authors: 'Rakshit Gupta',
      type: 'award',
      link: 'https://drive.google.com/file/d/1inHQErq0YWCbwc2XP_-7gMKu9VNQ-MEk/view?usp=sharing',
      description: 'Won the IJCRS 2024 Data Mining Competition in collaboration with Southwest Properties, Halifax.',
    },
  ],
};
