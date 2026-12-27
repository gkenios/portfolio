import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

type TerminalWindowProps = {
  codeSnippet: string;
  accentColor: string;
  isActive?: boolean;
};

export function TerminalWindow({
  codeSnippet,
  accentColor,
  isActive = true,
}: TerminalWindowProps) {
  const codeRef = useRef<HTMLSpanElement>(null);

  // Mutate text directly via ref so the typing effect causes zero React re-renders.
  useEffect(() => {
    const node = codeRef.current;
    if (!node) return;

    if (!isActive) {
      node.textContent = codeSnippet;
      return;
    }

    let charIndex = 0;
    let timerId = 0;
    node.textContent = '';

    const tick = () => {
      charIndex = charIndex >= codeSnippet.length ? 0 : charIndex + 1;
      node.textContent = codeSnippet.slice(0, charIndex);
      const delay = charIndex < codeSnippet.length ? 45 : 2000;
      timerId = window.setTimeout(tick, delay);
    };

    timerId = window.setTimeout(tick, 45);
    return () => window.clearTimeout(timerId);
  }, [codeSnippet, isActive]);

  return (
    <div
      className="w-full h-full p-3 flex flex-col rounded-xl overflow-hidden [contain:strict]"
      style={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.1)' }}
    >
      <div className="flex gap-1.5 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
      </div>
      <pre
        translate="no"
        className="notranslate text-[9px] leading-snug font-mono text-left flex-1 whitespace-pre-wrap"
        style={{ color: accentColor }}
      >
        <span ref={codeRef}>{codeSnippet}</span>
        <motion.span
          className="inline-block w-px h-3 align-text-bottom"
          style={{ background: accentColor }}
          animate={isActive ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
          transition={
            isActive ? { duration: 1.06, repeat: Infinity, times: [0, 0.49, 0.5, 1] } : undefined
          }
        />
      </pre>
    </div>
  );
}
