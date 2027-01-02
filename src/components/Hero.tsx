import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full overflow-hidden text-limestone">
      <div className="relative z-10 pt-[96px] lg:pt-[110px] pb-[40px] lg:pb-[52px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto">
        {/* Editorial Meta Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-7 border-b border-limestone/20 gap-3">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-terracotta-subtle" aria-hidden="true" />
            <span className="text-label text-limestone font-medium">
              ANIKET GUPTA — INTERIOR DESIGNER &amp; 3D VISUALIZER
            </span>
          </div>
          <div className="text-label text-limestone-200">
            Kolkata, India <span className="mx-1.5" aria-hidden="true">&bull;</span> 2026 Portfolio Edition
          </div>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (Columns 1-6): Typography & Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h1 className="font-display text-5xl sm:text-6xl xl:text-[68px] leading-[1.04] tracking-[-0.03em] font-bold text-limestone drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
                Spaces imagined.<br />
                <span className="text-limestone-200">Atmospheres crafted.</span>
              </h1>

              <div className="pt-2 max-w-[540px]">
                <p className="text-body-lg text-limestone-200 font-normal leading-relaxed">
                  I transform spatial concepts into compelling visual experiences through thoughtful modeling, material exploration, lighting and realistic visualization. My work focuses on communicating design intent, spatial character and atmosphere through carefully crafted visuals.
                </p>
              </div>
            </div>

            {/* Primary & Secondary Liquid Glass Action Buttons */}
            <div className="pt-7 flex flex-wrap items-center gap-4">
              <a
                href="#featured-one"
                className="group inline-flex items-center justify-center h-[48px] px-7 rounded-full liquid-glass-accent text-limestone font-sans text-[14px] font-medium tracking-wide uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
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
                className="inline-flex items-center justify-center h-[48px] px-7 rounded-full liquid-glass-btn text-limestone font-sans text-[14px] font-medium tracking-wide uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
              >
                <span>Contact</span>
                <ArrowUpRight size={16} className="ml-2" aria-hidden="true" />
              </a>
            </div>

            {/* Core Metadata Bar */}
            <div className="mt-8 pt-6 border-t border-limestone/20 grid grid-cols-2 sm:grid-cols-3 gap-5 text-limestone">
              <div>
                <span className="block text-label text-limestone-200 mb-1">Total Works</span>
                <span className="font-mono text-sm font-medium text-limestone">{portfolioData.length} Cataloged Works</span>
              </div>
              <div>
                <span className="block text-label text-limestone-200 mb-1">Education</span>
                <span className="font-sans text-sm font-medium text-limestone">Jadavpur University DMAGAI</span>
              </div>
              <div>
                <span className="block text-label text-limestone-200 mb-1">Specialization</span>
                <span className="font-sans text-sm font-medium text-limestone">3ds Max, V-Ray, Blender, After Effects &amp; Adobe Premiere</span>
              </div>
            </div>
          </div>

          {/* Right Column (Columns 7-12): BUILDING 2.1 Liquid Glass Feature Card */}
          <div className="lg:col-span-6 relative mt-2 lg:mt-0">
            <div className="liquid-glass liquid-glass-interactive p-3 rounded-[24px]">
              <div className="aspect-[16/9] overflow-hidden bg-charcoal/40 relative rounded-[16px] border border-limestone/20">
                <img
                  src="/renders/building-2.1.png"
                  alt="Multi-story residential apartment exterior 3D visualization with balconies and ground stilt lighting by Aniket Gupta"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  loading="eager"
                />
              </div>

              <div className="mt-3 px-1.5 flex items-center justify-between text-xs text-limestone-200">
                <span className="font-display font-bold text-limestone uppercase tracking-wider">
                  EXTERIOR VISUALIZATION
                </span>
                <span className="font-mono text-[11px] text-limestone px-2.5 py-0.5 rounded-full liquid-glass-pill">
                  3DS MAX &amp; V-RAY
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Cue */}
        <div className="mt-8 pt-4 border-t border-limestone/20 flex items-center justify-between text-xs text-limestone-200">
          <a
            href="#featured-one"
            className="inline-flex items-center space-x-2 text-limestone-200 hover:text-limestone transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone rounded-full px-2 py-1"
            aria-label="Scroll down to featured works"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta-subtle animate-pulse" />
            <span className="uppercase tracking-widest text-[11px]">Scroll to discover selected works</span>
            <ArrowDown size={13} />
          </a>

          <div className="hidden sm:inline font-mono text-[11px] text-limestone-200">
            {portfolioData.length} CATALOGED WORKS // FEATURED COLLECTION
          </div>
        </div>
      </div>
    </section>
  );
};
