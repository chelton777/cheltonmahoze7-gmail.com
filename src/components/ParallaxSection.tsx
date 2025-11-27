import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type ParallaxSectionProps = {
  children: React.ReactNode;
  speed?: number;
  direction?: 'up' | 'down';
  className?: string;
};

export const ParallaxSection = ({
  children,
  speed = 0.5,
  direction = 'up',
  className,
}: ParallaxSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Detect mobile devices and adjust parallax intensity
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Track scroll progress of this specific section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Disable parallax if user prefers reduced motion, otherwise adjust for mobile
  const adjustedSpeed = prefersReducedMotion ? 0 : (isMobile ? speed * 0.5 : speed);

  // Calculate transform range based on speed and direction
  const multiplier = direction === 'up' ? -1 : 1;
  const startValue = `${multiplier * adjustedSpeed * -50}%`;
  const endValue = `${multiplier * adjustedSpeed * 50}%`;

  // Create y position motion value
  const y = useTransform(scrollYProgress, [0, 1], [startValue, endValue]);

  return (
    <motion.div
      ref={ref}
      style={{ y, transform: 'translate3d(0, 0, 0)' }}
      className={cn('parallax-element', className)}
    >
      {children}
    </motion.div>
  );
};
