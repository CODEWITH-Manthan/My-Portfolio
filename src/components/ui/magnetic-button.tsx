'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useSpring, useReducedMotion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  strength?: number;
}

export default function MagneticButton({
  children,
  className,
  strength = 0.28,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isCoarse, setIsCoarse] = useState(false);

  useEffect(() => {
    setIsCoarse(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const x = useSpring(0, { stiffness: 180, damping: 18, mass: 0.15 });
  const y = useSpring(0, { stiffness: 180, damping: 18, mass: 0.15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (prefersReduced || isCoarse || !ref.current) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (left + width / 2);
    const offsetY = e.clientY - (top + height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    x.set(0);
    y.set(0);
  };

  if (prefersReduced) {
    return (
      <div ref={ref} className={cn('inline-block', className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('inline-block', className)}
      whileHover={isCoarse ? undefined : { scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
