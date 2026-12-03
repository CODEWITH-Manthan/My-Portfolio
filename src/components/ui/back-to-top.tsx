'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import MagneticButton from './magnetic-button';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: prefersReduced ? 0 : 0.2 }}
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40"
        >
          <MagneticButton>
            <button
              type="button"
              onClick={scrollToTop}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full',
                'bg-[#0E0E10]/90 text-white/85 hover:text-white backdrop-blur-md',
                'border border-white/15 hover:border-electric/50 transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric'
              )}
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </MagneticButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
