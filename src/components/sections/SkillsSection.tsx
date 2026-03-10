'use client';

import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillBadge from '@/components/ui/SkillBadge';
import StaggerChildren, { StaggerItem } from '@/components/motion/StaggerChildren';
import FadeInWhenVisible from '@/components/motion/FadeInWhenVisible';
import { skillsData } from '@/data/skills';

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading title="Skills" subtitle="Technologies and tools I work with" />

      <div className="space-y-10">
        {skillsData.categories.map((category, catIndex) => (
          <FadeInWhenVisible key={category.id} delay={catIndex * 0.1}>
            <div>
              <h3 className="text-sm font-mono text-accent-cyan uppercase tracking-wider mb-4">
                {category.name}
              </h3>
              <StaggerChildren className="flex flex-wrap gap-3" staggerDelay={0.05}>
                {category.skills.map((skill) => (
                  <StaggerItem key={skill}>
                    <SkillBadge name={skill} />
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </div>
          </FadeInWhenVisible>
        ))}
      </div>
    </SectionWrapper>
  );
}
