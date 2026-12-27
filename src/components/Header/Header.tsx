import { useCallback, useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';

import { ease } from '../../lib/animations';
import { HamburgerDropdown } from './HamburgerDropdown';

const SCROLL_DELTA_THRESHOLD = 12;

type HeaderProps = {
  sections: string[];
  isDark: boolean;
  onToggleTheme: () => void;
};

export function Header({ sections, isDark, onToggleTheme }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 20
  );
  const [isVisible, setIsVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const rafRef = useRef<number>(0);

  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      setIsScrolled(currentY > 20);

      if (currentY <= 80) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      } else if (Math.abs(delta) >= SCROLL_DELTA_THRESHOLD) {
        setIsVisible(delta < 0);
        lastScrollYRef.current = currentY;
      }
    });
  }, []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: isVisible ? 0 : -80, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.3, ease }}
        aria-hidden={!isVisible}
        className={`fixed top-4 right-4 md:right-auto md:left-1/2 z-50 w-fit md:-translate-x-1/2 rounded-xl px-4 py-2 will-change-transform transition-[background-color,border-color,box-shadow] duration-300 ${
          isVisible ? '' : 'pointer-events-none'
        } ${
          isScrolled
            ? 'bg-bg/70 backdrop-blur-md border border-border-main/40 shadow-lg'
            : 'bg-bg/20 backdrop-blur-sm border border-border-main/10'
        }`}
      >
        <nav className="flex items-center gap-0.5">
          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-0.5 mr-2">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="px-4 py-1.5 text-sm font-medium text-muted rounded-lg hover:bg-bg-subtle hover:text-foreground transition-colors duration-200 capitalize"
              >
                {section}
              </a>
            ))}
          </div>

          {/* Theme toggle — always visible */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-muted hover:bg-bg-subtle hover:text-foreground transition-colors duration-200"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Burger — mobile only */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 rounded-lg text-muted hover:bg-bg-subtle hover:text-foreground transition-colors duration-200"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.header>
      <HamburgerDropdown sections={sections} mobileOpen={mobileOpen} onClick={handleNavClick} />
    </>
  );
}
