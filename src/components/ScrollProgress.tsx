import { motion, useScroll } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-0.75 origin-left bg-accent will-change-transform"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
