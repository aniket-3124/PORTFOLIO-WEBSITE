import React from 'react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';
import { FlippableProjectCard } from './FlippableProjectCard';

interface WorkSectionMiscProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const WorkSectionMisc: React.FC<WorkSectionMiscProps> = ({ onSelectProject }) => {
  const items = portfolioData.filter((item) => item.section === 'miscellaneous');
  if (items.length === 0) return null;

  return (
    <section
      id="miscellaneous"
      className="py-[100px] lg:py-[140px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Editorial Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              04 // MISCELLANEOUS ARCHIVE
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Artifacts & Studies (09 — 16)
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            PROPS, SHADERS & GRAPHIC COMPOSITIONS
          </h2>
        </div>
        <div className="text-body-sm text-charcoal-muted max-w-[440px]">
          Eight focused experiments spanning custom 3D furniture topology, product luminaires, procedural material shaders, and editorial typography.
        </div>
      </div>

      {/* Editorial 8-Item Gallery Grid with Varied Proportions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {items.map((item) => (
          <FlippableProjectCard
            key={item.id}
            item={item}
            onInspectModal={onSelectProject}
            variant="compact"
            imageAspectClass={item.aspectRatioClass || 'aspect-square'}
          />
        ))}
      </div>
    </section>
  );
};
