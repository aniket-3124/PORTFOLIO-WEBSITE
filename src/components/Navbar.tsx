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
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-[48px] pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1320px] mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between rounded-full liquid-glass-nav transition-all duration-300 ${
          isScrolled ? 'shadow-[0_18px_44px_-12px_rgba(0,0,0,0.6)]' : ''
        }`}
      >
        {/* Name / Logo Left */}
        <a
          href="#home"
          className="font-display font-bold text-[16px] sm:text-[17px] tracking-tight text-limestone hover:text-terracotta-subtle transition-colors duration-200 flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone rounded-full px-1"
          aria-label="Aniket Gupta - Return to top"
        >
          <span>ANIKET GUPTA</span>
          <span className="hidden md:inline text-[11px] text-limestone-200 font-sans font-normal tracking-wider uppercase">
            / 3D VISUALIZER
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans text-[13px] font-medium tracking-wide transition-all duration-200 px-3 py-1.5 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone ${
                  isActive
                    ? 'bg-limestone/20 text-limestone shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] border border-limestone/25'
                    : 'text-limestone-200 hover:text-limestone hover:bg-limestone/10 border border-transparent'
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <a
            href="#contact"
            className="inline-flex items-center space-x-1.5 px-4 py-1.5 liquid-glass-accent text-limestone text-xs font-sans font-medium uppercase tracking-wider rounded-full ml-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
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
          className="lg:hidden flex items-center justify-center w-10 h-10 text-limestone liquid-glass-btn rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
          aria-label={menuOpen ? 'Close Navigation Menu (Press Escape)' : 'Open Navigation Menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-overlay"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Full-Screen Accessible Liquid Glass Menu Overlay */}
      {menuOpen && (
        <div
          id="mobile-menu-overlay"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="pointer-events-auto lg:hidden fixed inset-x-4 top-[84px] bottom-4 liquid-glass rounded-[24px] z-50 px-6 py-8 flex flex-col justify-between overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-4 border-b border-limestone/20">
            <span className="text-label text-limestone-200 uppercase">
              Directory ({portfolioData.length} Works Cataloged)
            </span>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuTriggerRef.current?.focus();
              }}
              className="text-xs font-mono uppercase text-limestone-200 hover:text-limestone py-1.5 px-3 liquid-glass-btn rounded-full"
            >
              [ESC] Close
            </button>
          </div>

          <nav className="flex flex-col space-y-3 my-auto py-6" aria-label="Mobile Navigation Drawer">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-display text-2xl tracking-tight min-h-[44px] flex items-center justify-between border-b border-limestone/15 pb-2.5 px-2 rounded-[10px] ${
                    isActive
                      ? 'text-terracotta-subtle font-bold bg-limestone/10'
                      : 'text-limestone font-medium hover:bg-limestone/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <span className="w-2 h-2 rounded-full bg-terracotta-subtle" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={16} className="text-limestone-200" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-limestone/20 text-xs text-limestone-200 space-y-2">
            <div className="font-sans text-limestone">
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
