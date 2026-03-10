'use client';

import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/ui/TimelineItem';
import { experienceData } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading title="Experience" subtitle="Where I've worked and what I've built" />

      <div className="relative">
        {/* Desktop center line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-accent-cyan/20 -translate-x-1/2" />

        {experienceData.entries.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
