import type { ExperienceData } from '@/types/data';

export const experienceData: ExperienceData = {
  entries: [
    {
      id: 'getgia',
      company: 'GetGia.ai',
      companyUrl: 'https://getgia.ai',
      role: 'Founding Engineer (ML/AI Infrastructure)',
      period: 'Jul 2024 – Present',
      location: 'Canada',
      bullets: [
        'Owned full LLM lifecycle management: prompt development, versioned testing, deployment, and production monitoring via LangSmith Hub',
        'Built closed-loop evaluation pipelines using LangGraph with dedicated nodes for retrieval, answer generation, and faithfulness evaluation',
        'Designed user feedback-to-prompt improvement system with thumbs-up/thumbs-down feedback tied to specific prompts and LLM calls',
        'Built observability infrastructure with LangSmith tracing and Grafana/Prometheus dashboards',
        'Architected production AI infrastructure from scratch: Celery/Redis queue-based async workflows, AWS (EC2, S3), caching layers',
        'Built multi-agent orchestration graph using LangGraph with multi-provider LLM support (OpenAI, Anthropic, Google Vertex). Designed MCP server for Qdrant vector database',
        'Developed production Agentic RAG pipelines with Jina AI, gemini-embedding-001, cross-encoder reranking. Retrieval precision above 92%',
        'Wired production workflows through Composio for email drafting, invoicing, calendar management',
      ],
      technologies: ['Python', 'LangGraph', 'LangSmith', 'LangChain', 'AWS', 'Celery', 'Redis', 'Qdrant', 'FastAPI', 'Docker', 'Grafana', 'Prometheus'],
    },
    {
      id: 'artinus',
      company: 'Artinus Consulting',
      role: 'Data Scientist',
      period: 'Jan 2024 – Dec 2024',
      location: 'Canada',
      bullets: [
        'Migrated enterprise SKU metadata from Cassandra to PostgreSQL (50K+ records)',
        'Built synthetic data generators for time-series model training, improving demand forecasting accuracy by ~15%',
        'Dockerized ML models for Azure deployment, reducing cloud compute costs by ~33%',
      ],
      technologies: ['Python', 'PostgreSQL', 'Cassandra', 'Docker', 'Azure', 'Time-Series', 'H2O AutoML'],
    },
    {
      id: 'pinnaxis',
      company: 'Pinnaxis Consulting',
      role: 'Associate Consultant',
      period: 'Jan 2022 – Jul 2023',
      location: 'India',
      bullets: [
        'Architected enterprise data-migration pipelines for pharma clients (500K+ records, zero data loss)',
        'Built full-stack web application automating enterprise data migration (reduced turnaround from ~2 weeks to 3 days)',
        'Developed enterprise Power Apps solution for a tier-1 healthcare client (10+ screens, 200+ users)',
      ],
      technologies: ['Python', 'SQL', 'Power Apps', 'Data Migration', 'Full-Stack'],
    },
  ],
};
