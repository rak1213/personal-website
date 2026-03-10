'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';

interface SkillBadgeProps {
  name: string;
}

export default function SkillBadge({ name }: SkillBadgeProps) {
  return (
    <motion.span
      variants={fadeInUp}
      whileHover={{ scale: 1.05, borderColor: 'rgba(0,212,255,0.5)' }}
      className="inline-block px-3 py-1.5 text-sm font-mono text-accent-cyan bg-accent-cyan/5 border border-accent-cyan/20 rounded-md hover:bg-accent-cyan/10 hover:shadow-glow transition-all duration-300 cursor-default"
    >
      {name}
    </motion.span>
  );
}
