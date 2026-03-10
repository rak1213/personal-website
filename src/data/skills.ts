import type { SkillsData } from '@/types/data';

export const skillsData: SkillsData = {
  categories: [
    {
      id: 'llm',
      name: 'LLM Observability & Lifecycle',
      skills: ['LangSmith', 'Grafana', 'Prometheus', 'Structured Logging', 'Production Monitoring', 'Latency/Token/Cost Tracking', 'Closed-Loop Evaluation', 'User Feedback Integration'],
    },
    {
      id: 'ai-ml',
      name: 'AI/ML Frameworks',
      skills: ['LangChain', 'LangGraph', 'OpenAI API', 'Anthropic SDK', 'Google Vertex AI', 'Hugging Face Transformers', 'CrewAI', 'MCP', 'RAG Pipelines', 'Prompt Engineering', 'Fine-Tuning (QLoRA/LoRA)', 'Guardrails'],
    },
    {
      id: 'backend',
      name: 'Backend & Infrastructure',
      skills: ['Python', 'TypeScript', 'Java', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Qdrant', 'FastAPI', 'REST APIs', 'Node.js', 'Spring Boot', 'Docker', 'Celery', 'CI/CD'],
    },
    {
      id: 'cloud',
      name: 'Cloud & DevOps',
      skills: ['AWS (EC2, ECR, ECS, SQS, S3, Lambda)', 'GCP (Vertex AI, Cloud Functions, BigQuery)', 'Azure (Functions, SQL Data Warehouse)', 'Docker', 'Kubernetes'],
    },
    {
      id: 'data',
      name: 'ML & Data',
      skills: ['PyTorch', 'Scikit-learn', 'NLP', 'Jina AI Embeddings', 'Cross-Encoder Reranking', 'CLIP', 'Multimodal AI', 'OCR', 'Time-Series Forecasting', 'H2O AutoML'],
    },
  ],
};
