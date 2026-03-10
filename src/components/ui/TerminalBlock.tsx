'use client';

import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface TerminalBlockProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export default function TerminalBlock({ children, title = 'profile.ts', className }: TerminalBlockProps) {
  return (
    <div className={cn('rounded-xl overflow-hidden border border-white/[0.08] bg-[#0d1117]', className)}>
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-white/[0.08]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-xs font-mono text-text-muted ml-2">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm leading-relaxed overflow-x-auto">
        {children}
      </div>
    </div>
  );
}
