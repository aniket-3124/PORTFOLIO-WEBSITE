import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';

interface WorkSectionTwoProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export const WorkSectionTwo: React.FC<WorkSectionTwoProps> = ({ onSelectProject }) => {
  const items = portfolioData.filter((item) => item.section === 'featured-2');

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
        {/* Lead Hero Project (Work 05: Floor Plan to 3D Penthouse) */}
        <article className="group">
          <button
            type="button"
            onClick={() => onSelectProject(items[0])}
            className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
          >
            <div className="project-card-press border border-limestone-300 p-4 sm:p-6 bg-limestone-100 rounded-[2px] transition-colors duration-200 group-hover:border-charcoal/40">
              <div className="aspect-[21/9] sm:aspect-[16/8] overflow-hidden bg-limestone-200 rounded-[2px] relative mb-6">
                <img
                  src={items[0].image}
                  alt={items[0].alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-charcoal/90 text-limestone text-xs font-mono px-3 py-1 rounded-[2px]">
                  {items[0].itemNumber} // FEATURED COMMISSION
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                <div className="lg:col-span-7">
                  <div className="flex items-center space-x-3 text-xs text-charcoal-muted mb-2">
                    <span className="text-label text-terracotta">{items[0].category}</span>
                    <span>•</span>
                    <span className="font-mono">{items[0].year}</span>
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-center">
                    <span>{items[0].title}</span>
                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta ml-2" />
                  </h3>
                </div>
                <div className="lg:col-span-5 space-y-2">
                  <p className="text-body text-charcoal-light leading-relaxed">
                    {items[0].description}
                  </p>
                  <div className="text-xs font-sans text-charcoal-muted">
                    Technical Discipline: {items[0].role}
                  </div>
                </div>
              </div>
            </div>
          </button>
        </article>

        {/* 3-Column Rhythm for Works 06, 07, 08 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.slice(1).map((item) => (
            <article key={item.id} className="group">
              <button
                type="button"
                onClick={() => onSelectProject(item)}
                className="w-full text-left h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
              >
                <div className="project-card-press border border-limestone-300 p-3 bg-limestone-100 rounded-[2px] flex flex-col justify-between h-full transition-colors duration-200 group-hover:border-charcoal/40">
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-limestone-200 rounded-[2px] relative mb-4">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-charcoal/80 text-limestone text-[11px] font-mono px-2 py-0.5 rounded-[2px]">
                        {item.itemNumber}
                      </span>
                    </div>

                    <div className="px-1 space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-charcoal-muted">
                        <span className="text-label text-terracotta">{item.category}</span>
                        <span className="font-mono">{item.year}</span>
                      </div>
                      <h4 className="font-display text-lg font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-center justify-between">
                        <span>{item.title}</span>
                        <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta shrink-0 ml-1" />
                      </h4>
                      <p className="text-body-sm text-charcoal-light leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-1 pt-4 mt-4 border-t border-limestone-200 text-xs font-sans text-charcoal-muted">
                    {item.role}
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
