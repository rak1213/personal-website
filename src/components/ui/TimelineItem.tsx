'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import GlowCard from './GlowCard';
import type { ExperienceEntry } from '@/types/data';

interface TimelineItemProps {
  entry: ExperienceEntry;
  index: number;
}

export default function TimelineItem({ entry, index }: TimelineItemProps) {
  const isLeft = index % 2 === 0;

  return (
    <div className={cn('relative flex items-start gap-8 mb-12', 'md:gap-0')}>
      {/* Desktop: alternating layout */}
      <div className={cn(
        'hidden md:flex w-full items-start',
        isLeft ? 'flex-row' : 'flex-row-reverse'
      )}>
        <div className="w-[calc(50%-2rem)]">
          <motion.div
            initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlowCard>
              <CardContent entry={entry} />
            </GlowCard>
          </motion.div>
        </div>

        <div className="w-16 flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-accent-cyan shadow-glow border-2 border-background z-10" />
        </div>

        <div className="w-[calc(50%-2rem)]" />
      </div>

      {/* Mobile: left-aligned */}
      <div className="flex md:hidden items-start gap-4 w-full">
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-accent-cyan shadow-glow flex-shrink-0 mt-2" />
          <div className="w-px h-full bg-accent-cyan/20" />
        </div>
        <div className="flex-1 pb-8">
          <GlowCard>
            <CardContent entry={entry} />
          </GlowCard>
        </div>
      </div>
    </div>
  );
}

function CardContent({ entry }: { entry: ExperienceEntry }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs font-mono px-2 py-1 bg-accent-cyan/10 text-accent-cyan rounded">
          {entry.period}
        </span>
        <span className="text-xs text-text-muted">{entry.location}</span>
      </div>
      <h3 className="text-lg font-bold text-text-primary mb-1">{entry.role}</h3>
      {entry.companyUrl ? (
        <a
          href={entry.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-cyan hover:underline text-sm font-medium"
        >
          {entry.company} ↗
        </a>
      ) : (
        <p className="text-accent-cyan text-sm font-medium">{entry.company}</p>
      )}
      <ul className="mt-3 space-y-2">
        {entry.bullets.map((bullet, i) => (
          <li key={i} className="text-sm text-text-secondary flex gap-2">
            <span className="text-accent-cyan mt-1.5 flex-shrink-0">▹</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 mt-4">
        {entry.technologies.map((tech) => (
          <span
            key={tech}
            className="text-xs font-mono px-2 py-0.5 bg-accent-purple/10 text-accent-purple rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  );
}
