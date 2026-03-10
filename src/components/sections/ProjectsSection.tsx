'use client';

import { Github, ExternalLink, FileText } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import GlowCard from '@/components/ui/GlowCard';
import FadeInWhenVisible from '@/components/motion/FadeInWhenVisible';
import { projectsData } from '@/data/projects';

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading title="Projects" subtitle="Things I've built and contributed to" />

      <div className="grid md:grid-cols-2 gap-6">
        {projectsData.entries.map((project, index) => (
          <FadeInWhenVisible key={project.id} delay={index * 0.1}>
            <GlowCard className="h-full">
              <div className="flex flex-col h-full">
                <h3 className="text-lg font-bold text-text-primary mb-2">{project.title}</h3>
                <p className="text-sm text-text-secondary mb-4 flex-1">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2 py-0.5 bg-accent-purple/10 text-accent-purple rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent-cyan transition-colors"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent-cyan transition-colors"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                  {project.paperUrl && (
                    <a
                      href={project.paperUrl}
                      className="text-text-muted hover:text-accent-cyan transition-colors"
                      aria-label={`${project.title} paper`}
                    >
                      <FileText size={18} />
                    </a>
                  )}
                </div>
              </div>
            </GlowCard>
          </FadeInWhenVisible>
        ))}
      </div>
    </SectionWrapper>
  );
}
