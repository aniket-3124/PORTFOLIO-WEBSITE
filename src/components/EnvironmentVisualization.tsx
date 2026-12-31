import React from 'react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';
import { FlippableProjectCard } from './FlippableProjectCard';

interface EnvironmentVisualizationProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const EnvironmentVisualization: React.FC<EnvironmentVisualizationProps> = ({
  onSelectProject,
}) => {
  const items = portfolioData.filter((item) => item.section === 'environment');
  if (items.length === 0) return null;

  return (
    <section
      id="environment-visualization"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone/20"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone/20 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta-subtle font-medium tracking-wider">
              04 // ENVIRONMENT VISUALIZATION
            </span>
            <span className="w-8 h-[1px] bg-limestone/30" aria-hidden="true" />
            <span className="text-label text-limestone-200 uppercase">
              Landscape & Atmospheric Study
            </span>
          </div>
          <h2 className="text-display-l font-normal text-limestone tracking-tight uppercase">
            ENVIRONMENT VISUALIZATION
          </h2>
        </div>
        <p className="text-body text-limestone-200 max-w-[460px]">
          Full-environment 3D world building combining dense conifer foliage, misty atmospheric depth, weathered timber architecture, and shoreline water reflections. Select the card to flip and read details.
        </p>
      </div>

      {/* Flippable Project Card */}
      <div className="space-y-12">
        {items.map((item) => (
          <FlippableProjectCard
            key={item.id}
            item={item}
            onInspectModal={onSelectProject}
            variant="hero"
            imageAspectClass="aspect-[16/9]"
          />
        ))}
      </div>
    </section>
  );
};
