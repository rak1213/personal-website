import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export default function SectionWrapper({ id, children, className }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn('py-20 md:py-28 px-4 md:px-8 max-w-6xl mx-auto', className)}
    >
      {children}
    </section>
  );
}
