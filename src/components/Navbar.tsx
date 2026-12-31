import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation & Escape key listener for menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const navLinks = [
    { name: 'Work', href: '#featured-one', id: 'featured-one' },
    { name: 'Daylight Study', href: '#daylight-study', id: 'daylight-study' },
    { name: 'Environment', href: '#environment-visualization', id: 'environment-visualization' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Software', href: '#software', id: 'software' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-limestone/95 border-b border-limestone-300 shadow-none backdrop-blur-sm'
          : 'bg-limestone'
      }`}
      style={{ height: '76px' }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-[60px] h-full flex items-center justify-between">
        {/* Name / Logo Left */}
        <a
          href="#home"
          className="font-display font-medium text-[18px] tracking-tight text-charcoal hover:text-charcoal-light transition-colors duration-200 flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
          aria-label="Aniket Gupta - Return to top"
        >
          <span>ANIKET GUPTA</span>
          <span className="hidden sm:inline text-xs text-charcoal-muted font-sans font-normal tracking-wider uppercase">
            / 3D VISUALIZER
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans text-[13px] font-medium tracking-wide transition-colors duration-200 relative py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px] ${
                  isActive ? 'text-charcoal' : 'text-charcoal-light hover:text-charcoal'
                }`}
              >
                {link.name}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-terracotta"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}

          <a
            href="#contact"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-charcoal text-limestone text-xs font-sans font-medium uppercase tracking-wider rounded-[2px] hover:bg-terracotta transition-colors duration-200 ml-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
          >
            <span>Inquire</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </nav>

        {/* Compact Accessible Menu Trigger (Mobile & Tablet) */}
        <button
          ref={menuTriggerRef}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex items-center justify-center w-11 h-11 text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
          aria-label={menuOpen ? 'Close Navigation Menu (Press Escape)' : 'Open Navigation Menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-overlay"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Full-Screen Accessible Menu Overlay */}
      {menuOpen && (
        <div
          id="mobile-menu-overlay"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="lg:hidden fixed inset-x-0 top-[76px] bottom-0 bg-limestone z-50 px-6 py-8 flex flex-col justify-between overflow-y-auto border-t border-limestone-300"
        >
          <div className="flex items-center justify-between pb-4 border-b border-limestone-200">
            <span className="text-label text-charcoal-muted uppercase">
              Directory ({portfolioData.length} Works Cataloged)
            </span>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuTriggerRef.current?.focus();
              }}
              className="text-xs font-mono uppercase text-charcoal-muted hover:text-charcoal py-1 px-2 border border-limestone-300 rounded-[2px]"
            >
              [ESC] Close
            </button>
          </div>

          <nav className="flex flex-col space-y-4 my-auto py-6" aria-label="Mobile Navigation Drawer">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-display text-2xl tracking-tight min-h-[44px] flex items-center justify-between border-b border-limestone-200 pb-2.5 ${
                    isActive ? 'text-terracotta font-medium' : 'text-charcoal font-normal'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <span className="w-2 h-2 rounded-full bg-terracotta" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={16} className="text-charcoal-muted" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-limestone-300 text-xs text-charcoal-muted space-y-2">
            <div className="font-sans">
              Aniket Gupta — Interior Designer & 3D Visualizer
            </div>
            <div className="font-mono text-[11px]">
              Kolkata, India • aniketgupta3124@gmail.com
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
