import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative pt-[110px] lg:pt-[150px] pb-[60px] lg:pb-[100px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto"
    >
      {/* Editorial Meta Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-10 border-b border-limestone-300 gap-4">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-terracotta" aria-hidden="true" />
          <span className="text-label text-charcoal font-medium">
            ANIKET GUPTA — INTERIOR DESIGNER & 3D VISUALIZER
          </span>
        </div>
        <div className="text-label text-charcoal-muted">
          Kolkata, India • 2026 Portfolio Edition
        </div>
      </div>

      {/* Asymmetric Editorial Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column (Columns 1-7): Typography & Core Proposition */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-6">
            <h1 className="text-display-xl font-normal text-charcoal tracking-tight">
              Spaces imagined.<br />
              <span className="text-charcoal-light">Atmospheres crafted.</span>
            </h1>

            <div className="pt-4 max-w-[580px]">
              <p className="text-body-lg text-charcoal-light font-normal leading-relaxed">
                I transform spatial concepts into compelling visual experiences through thoughtful modeling, material exploration, lighting and realistic visualization. My work focuses on communicating design intent, spatial character and atmosphere through carefully crafted visuals.
              </p>
            </div>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="pt-10 flex flex-wrap items-center gap-4">
            <a
              href="#featured-one"
              className="group inline-flex items-center justify-center h-[52px] px-7 rounded-[2px] bg-terracotta text-limestone font-sans text-[14px] font-medium tracking-wide uppercase transition-all duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
            >
              <span>Explore Work</span>
              <ArrowDown
                size={16}
                className="ml-2 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center h-[52px] px-7 rounded-[2px] bg-transparent border border-charcoal text-charcoal font-sans text-[14px] font-medium tracking-wide uppercase transition-all duration-200 hover:bg-charcoal hover:text-limestone focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal"
            >
              <span>Contact</span>
              <ArrowUpRight size={16} className="ml-2" aria-hidden="true" />
            </a>
          </div>

          {/* Core Metadata Bar */}
          <div className="mt-12 pt-8 border-t border-limestone-300 grid grid-cols-2 sm:grid-cols-3 gap-6 text-charcoal">
            <div>
              <span className="block text-label text-charcoal-muted mb-1">Total Works</span>
              <span className="font-mono text-sm font-medium">16 Cataloged Works</span>
            </div>
            <div>
              <span className="block text-label text-charcoal-muted mb-1">Education</span>
              <span className="font-sans text-sm font-medium">Jadavpur University DMAGAI</span>
            </div>
            <div>
              <span className="block text-label text-charcoal-muted mb-1">Specialization</span>
              <span className="font-sans text-sm font-medium">3ds Max, Corona, V-Ray, Blender, After Effects & Adobe Premiere</span>
            </div>
          </div>
        </div>

        {/* Right Column (Columns 8-12): Strong Visual Reference */}
        <div className="lg:col-span-5 relative mt-4 lg:mt-0">
          <div className="relative border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
            <div className="aspect-[4/5] overflow-hidden bg-limestone-200 relative rounded-[2px]">
              <img
                src="/mock-tiles/tile-01.png"
                alt="Lead project visual — Temporary abstract mock from contact sheet tile 01"
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                loading="eager"
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-charcoal/90 text-limestone p-2 rounded-[2px] text-[11px] font-sans">
                <span>Temporary Reference Visual (Tile 01) — Replace with Aniket's real hero render</span>
              </div>
            </div>

            <div className="mt-3 px-1 flex items-center justify-between text-xs text-charcoal-muted">
              <span className="font-display font-medium text-charcoal uppercase tracking-wider">
                PORTFOLIO SEED 2026
              </span>
              <span className="font-mono text-[11px]">4×4 CONTACT SHEET TILE 01</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="mt-14 pt-6 border-t border-limestone-300 flex items-center justify-between text-xs text-charcoal-muted">
        <a
          href="#featured-one"
          className="inline-flex items-center space-x-2 text-charcoal-muted hover:text-charcoal transition-colors duration-200"
          aria-label="Scroll down to featured works"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
          <span className="uppercase tracking-widest text-[11px]">Scroll to discover selected works</span>
          <ArrowDown size={13} />
        </a>

        <div className="hidden sm:inline font-mono text-[11px]">
          16 CATALOGED ITEMS // 3 SECTIONS
        </div>
      </div>
    </section>
  );
};
