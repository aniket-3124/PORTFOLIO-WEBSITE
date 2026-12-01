import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';

interface WorkSectionMiscProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const WorkSectionMisc: React.FC<WorkSectionMiscProps> = ({ onSelectProject }) => {
  const items = portfolioData.filter((item) => item.section === 'miscellaneous');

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <article key={item.id} className="group">
            <button
              type="button"
              onClick={() => onSelectProject(item)}
              className="w-full text-left h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
            >
              <div className="project-card-press border border-limestone-300 p-3 bg-limestone-100 rounded-[2px] flex flex-col justify-between h-full transition-colors duration-200 group-hover:border-charcoal/40">
                <div>
                  {/* Image container with varied aspect ratios */}
                  <div className={`${item.aspectRatioClass || 'aspect-square'} overflow-hidden bg-limestone-200 rounded-[2px] relative mb-3.5`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <span className="absolute top-2 left-2 bg-charcoal/80 text-limestone text-[10px] font-mono px-2 py-0.5 rounded-[2px]">
                      {item.itemNumber}
                    </span>
                  </div>

                  {/* Always-Visible Typography (No Hover Requirement) */}
                  <div className="px-1 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-charcoal-muted">
                      <span className="text-label text-terracotta text-[11px]">{item.category}</span>
                      <span className="font-mono text-[11px]">{item.year}</span>
                    </div>
                    <h3 className="font-display text-base font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-start justify-between">
                      <span className="line-clamp-2">{item.title}</span>
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta shrink-0 ml-1 mt-0.5" />
                    </h3>
                    <p className="text-body-sm text-charcoal-light text-xs leading-relaxed line-clamp-2 pt-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Metadata */}
                <div className="px-1 pt-3 mt-3 border-t border-limestone-200 text-[11px] font-sans text-charcoal-muted">
                  {item.role}
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
