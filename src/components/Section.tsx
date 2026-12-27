import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

import { fadeUp, scrollViewport } from '../lib/animations';

type SectionProps = {
  title: string;
  description: string;
  subtle?: boolean;
  intrinsicHeight?: number;
  children: ReactNode;
};

export function Section({
  title,
  description,
  subtle = false,
  intrinsicHeight,
  children,
}: SectionProps) {
  return (
    <section
      id={title}
      className={`[contain:layout_style] scroll-mt-20 py-28 px-6 md:px-12 lg:px-20${subtle ? ' bg-bg-subtle' : ''}${intrinsicHeight ? ' [content-visibility:auto]' : ''}`}
      style={intrinsicHeight ? { containIntrinsicSize: `auto ${intrinsicHeight}px` } : undefined}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className="mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3">{title}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            {description}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
