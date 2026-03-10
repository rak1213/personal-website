'use client';

import { ExternalLink, Award } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import GlowCard from '@/components/ui/GlowCard';
import FadeInWhenVisible from '@/components/motion/FadeInWhenVisible';
import { publicationsData } from '@/data/publications';

export default function PublicationsSection() {
  return (
    <SectionWrapper id="publications">
      <SectionHeading title="Publications & Awards" subtitle="Research contributions and recognitions" />

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {publicationsData.entries.map((entry, index) => (
          <FadeInWhenVisible key={entry.id} delay={index * 0.15}>
            <GlowCard className="h-full">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  {entry.type === 'paper' ? (
                    <div className="p-2 rounded-lg bg-accent-cyan/10">
                      <ExternalLink size={18} className="text-accent-cyan" />
                    </div>
                  ) : (
                    <div className="p-2 rounded-lg bg-accent-gold/10">
                      <Award size={18} className="text-accent-gold" />
                    </div>
                  )}
                  <span className="text-xs font-mono text-text-muted uppercase">
                    {entry.type === 'paper' ? 'Published Paper' : 'Award'}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-2">{entry.title}</h3>
                <p className="text-sm text-accent-cyan mb-1">{entry.venue}</p>
                <p className="text-xs text-text-muted mb-3">{entry.authors} &middot; {entry.year}</p>

                {entry.description && (
                  <p className="text-sm text-text-secondary mb-4 flex-1">{entry.description}</p>
                )}

                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-accent-cyan hover:underline mt-auto"
                  >
                    View Publication <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </GlowCard>
          </FadeInWhenVisible>
        ))}
      </div>
    </SectionWrapper>
  );
}
