'use client';

import { useTypewriter } from '@/hooks/useTypewriter';

interface TypewriterEffectProps {
  texts: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export default function TypewriterEffect({
  texts,
  className = '',
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2000,
}: TypewriterEffectProps) {
  const { displayText } = useTypewriter({ texts, typingSpeed, deletingSpeed, pauseDuration });

  return (
    <span className={className}>
      {displayText}
      <span className="inline-block w-[3px] h-[1em] bg-accent-cyan ml-1 animate-pulse align-middle" />
    </span>
  );
}
