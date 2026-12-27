import type { SlideProps } from './types';

export function ImageSlide({ hobby, isCenter }: SlideProps) {
  return (
    <div className="relative w-full h-full">
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: isCenter ? 1 : 0,
          background: `radial-gradient(circle at 50% 65%, ${hobby.accentColor}33 0%, transparent 65%)`,
        }}
      />
      <img
        src={hobby.source}
        alt={hobby.title}
        loading="lazy"
        decoding="async"
        className="relative w-full h-full object-contain p-6"
        style={{
          transition: 'filter 0.5s ease',
          filter: isCenter ? 'grayscale(0%) brightness(1)' : 'grayscale(90%) brightness(0.6)',
        }}
      />
    </div>
  );
}
