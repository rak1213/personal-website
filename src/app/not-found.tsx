'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-8xl font-bold text-accent-cyan font-mono mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-8">
          Page not found. Looks like this route doesn&apos;t exist.
        </p>
        <Button href="/" variant="primary" size="lg">
          <Home size={18} />
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
}
