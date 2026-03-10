import type { ProjectsData } from '@/types/data';

export const projectsData: ProjectsData = {
  entries: [
    {
      id: 'ns-rentals',
      title: 'NS-Rentals — Rent Prediction & Market Intelligence',
      description: 'Built a dynamic web scraper powered by GPT-3.5 Turbo. Trained ensemble model for rent prediction. Published in Springer LNCS (IJCRS 2024).',
      technologies: ['Python', 'GPT-3.5', 'Scikit-learn', 'Web Scraping', 'NLP' ,'Data Analysis','ML','Data mining','Ensemble ML','Catboost','XGboost','Random Forest'],
      githubUrl: 'https://github.com/Blackholes-X/nsrentals',
      paperUrl: 'https://doi.org/10.1007/978-3-031-65668-2_17',
    }, 
    {
      id: 'secure-rag',
      title: 'Secure RAG System',
      description: 'Production-ready RAG system with guardrails, prompt injection defense, and evaluation metrics.',
      technologies: ['Python', 'RAG', 'LangChain', 'Guardrails', 'Vector DB','Jina AI','Gemini','Cross-Encoder','Reranking', 'OpenAI','Anthropic','Google Vertex AI','Arize'],
      githubUrl: 'https://github.com/rak1213/secure-rag-system',
    },
    {
      id: 'transformer-interpretability',
      title: 'Transformer Interpretability',
      description: 'Transformer interpretability using TransformerLens. Visualizes attention heads across layers and ablates individual heads to measure their impact on model output.',
      technologies: ['Python', 'TransformerLens', 'PyTorch', 'Interpretability'],
      githubUrl: 'https://github.com/rak1213/Transformer-Interpretability',
    },
    {
      id: 'market-research',
      title: 'Multi-Agent Market Research Crew',
      description: 'Multi-agent market research system built with CrewAI that generates strategic reports with SWOT analysis.',
      technologies: ['Python', 'CrewAI', 'Multi-Agent', 'LLM', 'SWOT Analysis'],
      githubUrl: 'https://github.com/rak1213/market_research_crew',
    },
  ],
};
