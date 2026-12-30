import React from 'react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';
import { FlippableProjectCard } from './FlippableProjectCard';

interface WorkSectionTwoProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const WorkSectionTwo: React.FC<WorkSectionTwoProps> = ({ onSelectProject }) => {
  const items = portfolioData.filter((item) => item.section === 'featured-2');
  if (items.length === 0) return null;

  return (
    <section
      id="featured-two"
      className="py-[100px] lg:py-[140px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Editorial Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              03 // FEATURED WORK: PART II
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Blueprints & Material Physics (05 — 08)
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            PLAN TRANSLATION & MATERIAL CRAFT
          </h2>
        </div>
        <div className="text-body-sm text-charcoal-muted max-w-[420px]">
          Four further case studies highlighting CAD translation into 3D volume, physically-based shaders, and refined millwork.
        </div>
      </div>

      {/* Visual Rhythm: 1 Hero Full Width Card + 3-Column Vignettes */}
      <div className="space-y-12">
        <FlippableProjectCard
          item={items[0]}
          onInspectModal={onSelectProject}
          variant="hero"
          imageAspectClass="aspect-[21/9] sm:aspect-[16/8]"
        />

        {/* 3-Column Rhythm for Works 06, 07, 08 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {items.slice(1).map((item) => (
            <FlippableProjectCard
              key={item.id}
              item={item}
              onInspectModal={onSelectProject}
              imageAspectClass="aspect-[4/3]"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
