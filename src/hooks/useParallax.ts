import { useScroll, useTransform, MotionValue } from 'framer-motion';
import { RefObject, useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

type UseParallaxOptions = {
  speed?: number;
  direction?: 'up' | 'down';
  range?: [number, number];
  target?: RefObject<HTMLElement>;
  offset?: ["start start" | "start end" | "start center" | "end start" | "end end" | "end center" | "center start" | "center end" | "center center", "start start" | "start end" | "start center" | "end start" | "end end" | "end center" | "center start" | "center end" | "center center"];
};

type UseParallaxReturn = {
  y: MotionValue<string>;
  opacity: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
};

export const useParallax = ({
  speed = 0.5,
  direction = 'up',
  range = [0, 1],
  target,
  offset = ['start end', 'end start'],
}: UseParallaxOptions = {}): UseParallaxReturn => {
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

  // Track scroll progress
  const { scrollYProgress } = useScroll({
    target,
    offset,
  });

  // Disable parallax if user prefers reduced motion, otherwise adjust for mobile
  const adjustedSpeed = prefersReducedMotion ? 0 : (isMobile ? speed * 0.5 : speed);

  // Calculate transform range based on speed and direction
  const multiplier = direction === 'up' ? -1 : 1;
  const startValue = `${multiplier * adjustedSpeed * -50}%`;
  const endValue = `${multiplier * adjustedSpeed * 50}%`;

  // Create y position motion value
  const y = useTransform(scrollYProgress, range, [startValue, endValue]);

  // Create opacity motion value (fade effect) - maintain opacity even with reduced motion
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return {
    y,
    opacity,
    scrollYProgress,
  };
};
