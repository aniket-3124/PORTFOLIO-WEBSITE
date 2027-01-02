import React from 'react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';
import { FlippableProjectCard } from './FlippableProjectCard';

interface WorkSectionOneProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const WorkSectionOne: React.FC<WorkSectionOneProps> = ({ onSelectProject }) => {
  const items = portfolioData.filter((item) => item.section === 'featured-1');
  if (items.length === 0) return null;

  return (
    <section
      id="featured-one"
      className="py-[100px] lg:py-[140px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone/20"
    >
      {/* Editorial Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone/20 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta-subtle font-medium tracking-wider">
              02 // FEATURED WORK
            </span>
            <span className="w-8 h-[1px] bg-limestone/30" aria-hidden="true" />
            <span className="text-label text-limestone-200 uppercase">
              Spatial Studies (01 — {String(items.length).padStart(2, '0')})
            </span>
          </div>
          <h2 className="text-display-l font-normal text-limestone tracking-tight uppercase">
            ARCHITECTURAL INTERIORS & ATMOSPHERE
          </h2>
        </div>
        <div className="text-body-sm text-limestone-200 max-w-[420px]">
          Selected explorations demonstrating spatial massing, natural daylight transport, and millimeter-accurate modeling. Select any card to flip and read details.
        </div>
      </div>

      {/* Editorial Rhythm:
          1st: Modern Two-Story Villa
          2nd & 3rd: Banquet Event Hall (both side by side)
          4th: Contemporary Lounge Interior
          5th: 3D Cutaway Floor Plan Study */}
      <div className="space-y-12 lg:space-y-16">
        {items[0] && (
          <FlippableProjectCard
            item={items[0]}
            onInspectModal={onSelectProject}
            variant="hero"
            imageAspectClass="aspect-[16/9]"
          />
        )}

        {items[1] && items[2] && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
            <FlippableProjectCard
              item={items[1]}
              onInspectModal={onSelectProject}
              imageAspectClass="aspect-[16/9]"
            />
            <FlippableProjectCard
              item={items[2]}
              onInspectModal={onSelectProject}
              imageAspectClass="aspect-[16/9]"
            />
          </div>
        )}

        {items[3] && (
          <FlippableProjectCard
            item={items[3]}
            onInspectModal={onSelectProject}
            variant="hero"
            imageAspectClass="aspect-[16/9]"
          />
        )}

        {items[4] && (
          <FlippableProjectCard
            item={items[4]}
            onInspectModal={onSelectProject}
            variant="hero"
            imageAspectClass="aspect-[16/9]"
          />
        )}

        {/* Additional Featured Studies (06–13) — Paired Side by Side */}
        {items.slice(5).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
            {items.slice(5).map((item) => (
              <FlippableProjectCard
                key={item.id}
                item={item}
                onInspectModal={onSelectProject}
                imageAspectClass="aspect-[16/9]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
