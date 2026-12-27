import { type BezierDefinition } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1] as BezierDefinition;

/** Shared viewport options so sections begin revealing smoothly as they enter view. */
export const scrollViewport = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px 80px 0px',
};

/** Standard fade-up animation for sections. */
export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease,
    },
  },
};

/** Staggered fade-up for children of a section. */
export const fadeChild = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};
