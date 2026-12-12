import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface RevealAnimationProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function RevealAnimation({
  children,
  delay = 0,
  y = 18,
  className,
}: RevealAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
