import React from 'react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';
import { FlippableProjectCard } from './FlippableProjectCard';

interface WorkSectionOneProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const WorkSectionOne: React.FC<WorkSectionOneProps> = ({ onSelectProject }) => {
  const items = portfolioData.filter((item) => item.section === 'featured-1');

  return (
    <section
      id="featured-one"
      className="py-[100px] lg:py-[140px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Editorial Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              02 // FEATURED WORK: PART I
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Spatial Studies (01 — 04)
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            ARCHITECTURAL INTERIORS & ATMOSPHERE
          </h2>
        </div>
        <div className="text-body-sm text-charcoal-muted max-w-[420px]">
          Four core explorations demonstrating spatial massing, natural daylight transport, and millimeter-accurate modeling. Select any card to flip and read details.
        </div>
      </div>

      {/* 4 Works in an Asymmetric Editorial Rhythm */}
      <div className="space-y-16 lg:space-y-24">
        {/* Row 1: Work 01 (7 cols) & Work 02 (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <FlippableProjectCard
            item={items[0]}
            onInspectModal={onSelectProject}
            imageAspectClass="aspect-[16/10]"
            className="lg:col-span-7"
          />
          <FlippableProjectCard
            item={items[1]}
            onInspectModal={onSelectProject}
            imageAspectClass="aspect-[4/5]"
            className="lg:col-span-5"
          />
        </div>

        {/* Row 2: Work 03 (5 cols) & Work 04 (7 cols) - Reverse Rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <FlippableProjectCard
            item={items[2]}
            onInspectModal={onSelectProject}
            imageAspectClass="aspect-[4/3]"
            className="lg:col-span-5"
          />
          <FlippableProjectCard
            item={items[3]}
            onInspectModal={onSelectProject}
            imageAspectClass="aspect-[16/9]"
            className="lg:col-span-7"
          />
        </div>
      </div>
    </section>
  );
};
