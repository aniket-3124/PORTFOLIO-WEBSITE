import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full overflow-hidden text-limestone">
      <div className="relative z-10 pt-[124px] lg:pt-[156px] pb-[64px] lg:pb-[104px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto">
        {/* Editorial Meta Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-10 border-b border-limestone/20 gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-terracotta-subtle" aria-hidden="true" />
            <span className="text-label text-limestone font-medium">
              ANIKET GUPTA — INTERIOR DESIGNER & 3D VISUALIZER
            </span>
          </div>
          <div className="text-label text-limestone-200">
            Kolkata, India • 2026 Portfolio Edition
          </div>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (Columns 1-7): Typography & Core Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-6">
              <h1 className="text-display-xl font-bold text-limestone tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
                Spaces imagined.<br />
                <span className="text-limestone-200">Atmospheres crafted.</span>
              </h1>

              <div className="pt-4 max-w-[580px]">
                <p className="text-body-lg text-limestone-200 font-normal leading-relaxed">
                  I transform spatial concepts into compelling visual experiences through thoughtful modeling, material exploration, lighting and realistic visualization. My work focuses on communicating design intent, spatial character and atmosphere through carefully crafted visuals.
                </p>
              </div>
            </div>

            {/* Primary & Secondary Liquid Glass Action Buttons */}
            <div className="pt-10 flex flex-wrap items-center gap-4">
              <a
                href="#featured-one"
                className="group inline-flex items-center justify-center h-[52px] px-7 rounded-full liquid-glass-accent text-limestone font-sans text-[14px] font-medium tracking-wide uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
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
                className="inline-flex items-center justify-center h-[52px] px-7 rounded-full liquid-glass-btn text-limestone font-sans text-[14px] font-medium tracking-wide uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
              >
                <span>Contact</span>
                <ArrowUpRight size={16} className="ml-2" aria-hidden="true" />
              </a>
            </div>

            {/* Core Metadata Bar */}
            <div className="mt-12 pt-8 border-t border-limestone/20 grid grid-cols-2 sm:grid-cols-3 gap-6 text-limestone">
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
                <span className="font-sans text-sm font-medium text-limestone">3ds Max, V-Ray, Blender, After Effects & Adobe Premiere</span>
              </div>
            </div>
          </div>

          {/* Right Column (Columns 8-12): Liquid Glass Feature Card */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="liquid-glass liquid-glass-interactive p-3.5 rounded-[24px]">
              <div className="aspect-[16/9] overflow-hidden bg-charcoal/40 relative rounded-[16px] border border-limestone/20">
                <img
                  src="/renders/forest-2.png"
                  alt="Lakeside forest environment 3D visualization with misty pine trees, weathered wooden cabin, wildflowers, and reflective water by Aniket Gupta"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  loading="eager"
                />
              </div>

              <div className="mt-3.5 px-1.5 flex items-center justify-between text-xs text-limestone-200">
                <span className="font-display font-bold text-limestone uppercase tracking-wider">
                  ENVIRONMENT VISUALIZATION
                </span>
                <span className="font-mono text-[11px] text-limestone px-2.5 py-0.5 rounded-full liquid-glass-pill">
                  BLENDER
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Cue */}
        <div className="mt-14 pt-6 border-t border-limestone/20 flex items-center justify-between text-xs text-limestone-200">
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
