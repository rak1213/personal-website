'use client';

import SectionWrapper from '@/components/layout/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import TerminalBlock from '@/components/ui/TerminalBlock';
import FadeInWhenVisible from '@/components/motion/FadeInWhenVisible';
import { aboutData } from '@/data/about';

export default function AboutSection() {
  const { summary, terminalProfile } = aboutData;

  return (
    <SectionWrapper id="about">
      <SectionHeading title="About Me" subtitle="A snapshot of who I am and what I do" />

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: Summary */}
        <FadeInWhenVisible>
          <div className="space-y-4">
            {summary.map((paragraph, i) => (
              <p key={i} className="text-text-secondary leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </FadeInWhenVisible>

        {/* Right: Terminal */}
        <FadeInWhenVisible delay={0.2}>
          <TerminalBlock title="profile.ts">
            <code>
              <span className="text-accent-purple">const</span>{' '}
              <span className="text-accent-cyan">developer</span>{' '}
              <span className="text-text-muted">=</span>{' '}
              <span className="text-accent-purple">{'{'}</span>
              <br />
              {'  '}<span className="text-accent-green">name</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-accent-gold">&quot;{terminalProfile.name}&quot;</span>,
              <br />
              {'  '}<span className="text-accent-green">role</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-accent-gold">&quot;{terminalProfile.role}&quot;</span>,
              <br />
              {'  '}<span className="text-accent-green">location</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-accent-gold">&quot;{terminalProfile.location}&quot;</span>,
              <br />
              {'  '}<span className="text-accent-green">experience</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-accent-gold">&quot;{terminalProfile.experience}&quot;</span>,
              <br />
              {'  '}<span className="text-accent-green">focus</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-text-primary">[</span>
              <br />
              {terminalProfile.focus.map((f, i) => (
                <span key={i}>
                  {'    '}<span className="text-accent-gold">&quot;{f}&quot;</span>
                  {i < terminalProfile.focus.length - 1 ? ',' : ''}
                  <br />
                </span>
              ))}
              {'  '}<span className="text-text-primary">]</span>,
              <br />
              {'  '}<span className="text-accent-green">languages</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-text-primary">[</span>
              {terminalProfile.languages.map((l, i) => (
                <span key={i}>
                  <span className="text-accent-gold">&quot;{l}&quot;</span>
                  {i < terminalProfile.languages.length - 1 ? ', ' : ''}
                </span>
              ))}
              <span className="text-text-primary">]</span>,
              <br />
              {'  '}<span className="text-accent-green">currentlyBuilding</span>
              <span className="text-text-muted">:</span>{' '}
              <span className="text-accent-gold">&quot;{terminalProfile.currentlyBuilding}&quot;</span>
              <br />
              <span className="text-accent-purple">{'}'}</span>
              <span className="text-text-muted">;</span>
            </code>
          </TerminalBlock>
        </FadeInWhenVisible>
      </div>
    </SectionWrapper>
  );
}
