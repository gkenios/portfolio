import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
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
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 20);

    if (latest <= 80) {
      setIsVisible(true);
      lastScrollY.current = latest;
    } else if (Math.abs(latest - lastScrollY.current) >= SCROLL_DELTA_THRESHOLD) {
      setIsVisible(latest < lastScrollY.current);
      lastScrollY.current = latest;
    }
  });

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: isVisible ? 0 : -80, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.28, ease }}
        aria-hidden={!isVisible}
        className={`fixed top-4 right-4 md:right-auto md:left-1/2 md:-translate-x-1/2 z-50 w-fit rounded-xl border px-4 py-2 will-change-transform transition-[background-color,border-color,box-shadow] duration-250 ${
          isVisible ? '' : 'pointer-events-none'
        } ${
          isVisible && isScrolled
            ? 'bg-bg/80 backdrop-blur-md border-border-main/45 shadow-lg'
            : 'bg-bg/30 border-border-main/15'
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
