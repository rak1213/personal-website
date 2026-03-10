'use client';

import { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import GlowCard from '@/components/ui/GlowCard';
import FadeInWhenVisible from '@/components/motion/FadeInWhenVisible';
import { educationData } from '@/data/education';

function AnimatedGPA({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setValue(current);
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{value.toFixed(2)}</span>;
}

export default function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionHeading title="Education" subtitle="Academic background and qualifications" />

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {educationData.entries.map((entry, index) => (
          <FadeInWhenVisible key={entry.id} delay={index * 0.15}>
            <GlowCard className="h-full">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-lg bg-accent-cyan/10">
                    <GraduationCap size={18} className="text-accent-cyan" />
                  </div>
                  <span className="text-xs font-mono text-text-muted">{entry.period}</span>
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-1">{entry.degree}</h3>
                <p className="text-sm text-accent-cyan mb-1">{entry.field}</p>
                <p className="text-sm text-text-secondary mb-1">{entry.institution}</p>
                <p className="text-xs text-text-muted mb-3">{entry.location}</p>

                {entry.gpaValue && (
                  <div className="mb-3">
                    <span className="text-2xl font-bold text-accent-cyan">
                      <AnimatedGPA target={entry.gpaValue} />
                    </span>
                    <span className="text-sm text-text-muted"> / 4.30 GPA</span>
                  </div>
                )}

                {entry.distinction && (
                  <span className={`inline-block self-start text-xs font-mono px-2 py-1 rounded mb-3 ${
                    entry.distinction === 'Top 3'
                      ? 'bg-accent-gold/10 text-accent-gold'
                      : 'bg-accent-green/10 text-accent-green'
                  }`}>
                    {entry.distinction}
                  </span>
                )}

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {entry.courses.map((course) => (
                    <span
                      key={course}
                      className="text-xs px-2 py-0.5 bg-white/5 text-text-muted rounded"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          </FadeInWhenVisible>
        ))}
      </div>
    </SectionWrapper>
  );
}
