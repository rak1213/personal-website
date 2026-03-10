'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Download, ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';
import Button from '@/components/ui/Button';
import TypewriterEffect from '@/components/motion/TypewriterEffect';
import { heroData } from '@/data/hero';
import { letterReveal } from '@/lib/animations';

const ParticleBackground = dynamic(
  () => import('@/components/motion/ParticleBackground'),
  { ssr: false }
);

export default function HeroSection() {
  const { name, titles, subtitle, cta } = heroData;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-[1]" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Name with letter reveal */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-text-primary mb-6"
          initial="hidden"
          animate="visible"
          aria-label={name}
        >
          {name.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterReveal}
              className={char === ' ' ? 'inline-block w-4' : 'inline-block'}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mb-4 h-8"
        >
          <TypewriterEffect
            texts={titles}
            className="text-lg md:text-xl font-mono text-accent-cyan"
          />
        </motion.div>

        {/* Subtitle text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="text-text-secondary text-base md:text-lg mb-10 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button href={cta.linkedin} variant="outline" size="lg">
            <Linkedin size={18} /> LinkedIn
          </Button>
          <Button href={cta.github} variant="outline" size="lg">
            <Github size={18} /> GitHub
          </Button>
          <Button href="/api/resume/download" variant="primary" size="lg">
            <Download size={18} /> Resume
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a href="#about" aria-label="Scroll to about section">
          <ChevronDown size={28} className="text-text-muted animate-bounce-slow" />
        </a>
      </motion.div>
    </section>
  );
}
