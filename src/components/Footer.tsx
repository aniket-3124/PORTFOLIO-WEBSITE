import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="liquid-glass-subtle border-x-0 border-b-0 border-t border-limestone/20 text-limestone pt-20 pb-16 px-5 sm:px-8 lg:px-[60px]">
      <div className="max-w-[1320px] mx-auto">
        {/* Top Tier: Monograph Identification & Back to Top */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between pb-16 border-b border-charcoal-light/40 gap-8">
          <div>
            <span className="text-label text-terracotta-subtle tracking-wider block mb-2">
              PORTFOLIO EDITION 2026
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-limestone">
              ANIKET GUPTA
            </h2>
            <p className="mt-2 text-body-sm text-limestone-300 max-w-[380px]">
              Interior Designer & 3D Visualizer translating architectural blueprints into atmospheric physical renderings.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start md:self-auto inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-wider text-limestone-300 hover:text-limestone transition-colors duration-200 py-2 border-b border-transparent hover:border-limestone"
            aria-label="Scroll back to top of page"
          >
            <span>Return to Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Middle Tier: Editorial Contact Grid */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-charcoal-light/40">
          {/* Location */}
          <div>
            <span className="block text-label text-limestone-200 uppercase mb-3">
              Location / Studio
            </span>
            <address className="not-italic text-sm font-sans text-limestone leading-relaxed">
              Kolkata, West Bengal<br />
              India
            </address>
          </div>

          {/* Email */}
          <div>
            <span className="block text-label text-limestone-200 uppercase mb-3">
              Electronic Mail
            </span>
            <a
              href="mailto:aniketgupta3124@gmail.com"
              className="text-sm font-sans text-limestone hover:text-terracotta transition-colors duration-200 block"
            >
              aniketgupta3124@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div>
            <span className="block text-label text-limestone-200 uppercase mb-3">
              Direct Telephone
            </span>
            <a
              href="tel:+919123803970"
              className="text-sm font-sans text-limestone hover:text-terracotta transition-colors duration-200 block"
            >
              +91 91238 03970
            </a>
          </div>

          {/* Professional Network */}
          <div>
            <span className="block text-label text-limestone-200 uppercase mb-3">
              Network & Social
            </span>
            <ul className="space-y-1.5 text-sm font-sans">
              <li>
                <a
                  href="https://linkedin.com/in/aniket3124"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-limestone hover:text-terracotta transition-colors duration-200 inline-block"
                >
                  LinkedIn / aniket3124
                </a>
              </li>
              <li>
                <a
                  href="https://behance.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-limestone hover:text-terracotta transition-colors duration-200 inline-block"
                >
                  Behance Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Tier: Legal & Minimalist Colophon */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between text-xs text-limestone-200 font-sans gap-4">
          <div>
            © {new Date().getFullYear()} Aniket Gupta. All rights reserved. Architectural imagery curated for portfolio display.
          </div>
          <div className="flex items-center space-x-6 text-[11px] uppercase tracking-wider">
            <span>Roboto Bold & Helvetica Now</span>
            <span>•</span>
            <span>Limestone & Charcoal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
