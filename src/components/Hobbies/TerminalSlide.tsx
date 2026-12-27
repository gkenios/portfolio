import { TerminalWindow } from './TerminalWindow';
import type { SlideProps } from './types';

export function TerminalSlide({ hobby, isCenter, isActive = true }: SlideProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-7">
      <div className="w-full h-full">
        <TerminalWindow
          codeSnippet={hobby.source}
          accentColor={hobby.accentColor}
          isActive={isActive && isCenter}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-500"
        style={{ opacity: isCenter ? 0 : 0.55 }}
      />
    </div>
  );
}
