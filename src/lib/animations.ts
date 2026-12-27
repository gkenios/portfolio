import { type BezierDefinition } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1] as BezierDefinition;

/** Pre-trigger well ahead of the viewport so fast scrolling never hits blank voids. */
export const scrollViewport = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px 250px 0px',
};

/** Snappy compositor-only fade-up for below-the-fold sections and cards. */
export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease },
  },
};

/** Staggered fade-up for children of the hero section. */
export const fadeChild = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};
