import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, PortfolioItem } from '../data/portfolioData';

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
          Four core explorations demonstrating spatial massing, natural daylight transport, and millimeter-accurate modeling.
        </div>
      </div>

      {/* 4 Works in an Asymmetric Editorial Rhythm */}
      <div className="space-y-16 lg:space-y-24">
        {/* Row 1: Work 01 (7 cols) & Work 02 (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Work 01 */}
          <article className="lg:col-span-7 group">
            <button
              type="button"
              onClick={() => onSelectProject(items[0])}
              className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
            >
              <div className="project-card-press border border-limestone-300 p-3 bg-limestone-100 rounded-[2px] transition-colors duration-200 group-hover:border-charcoal/40">
                <div className="aspect-[16/10] overflow-hidden bg-limestone-200 rounded-[2px] relative mb-4">
                  <img
                    src={items[0].image}
                    alt={items[0].alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-charcoal/80 text-limestone text-[11px] font-mono px-2 py-0.5 rounded-[2px]">
                    {items[0].itemNumber}
                  </span>
                </div>

                <div className="px-1 flex flex-col space-y-2">
                  <div className="flex items-center justify-between text-xs text-charcoal-muted">
                    <span className="text-label text-terracotta">{items[0].category}</span>
                    <span className="font-mono">{items[0].year}</span>
                  </div>
                  <h3 className="font-display text-xl lg:text-2xl font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-center justify-between">
                    <span>{items[0].title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta shrink-0 ml-2" />
                  </h3>
                  <p className="text-body-sm text-charcoal-light leading-relaxed">
                    {items[0].description}
                  </p>
                  <div className="pt-2 text-xs font-sans text-charcoal-muted">
                    Role: {items[0].role}
                  </div>
                </div>
              </div>
            </button>
          </article>

          {/* Work 02 */}
          <article className="lg:col-span-5 group">
            <button
              type="button"
              onClick={() => onSelectProject(items[1])}
              className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
            >
              <div className="project-card-press border border-limestone-300 p-3 bg-limestone-100 rounded-[2px] transition-colors duration-200 group-hover:border-charcoal/40">
                <div className="aspect-[4/5] overflow-hidden bg-limestone-200 rounded-[2px] relative mb-4">
                  <img
                    src={items[1].image}
                    alt={items[1].alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-charcoal/80 text-limestone text-[11px] font-mono px-2 py-0.5 rounded-[2px]">
                    {items[1].itemNumber}
                  </span>
                </div>

                <div className="px-1 flex flex-col space-y-2">
                  <div className="flex items-center justify-between text-xs text-charcoal-muted">
                    <span className="text-label text-terracotta">{items[1].category}</span>
                    <span className="font-mono">{items[1].year}</span>
                  </div>
                  <h3 className="font-display text-xl font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-center justify-between">
                    <span>{items[1].title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta shrink-0 ml-2" />
                  </h3>
                  <p className="text-body-sm text-charcoal-light leading-relaxed">
                    {items[1].description}
                  </p>
                  <div className="pt-2 text-xs font-sans text-charcoal-muted">
                    Role: {items[1].role}
                  </div>
                </div>
              </div>
            </button>
          </article>
        </div>

        {/* Row 2: Work 03 (5 cols) & Work 04 (7 cols) - Reverse Rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Work 03 */}
          <article className="lg:col-span-5 group">
            <button
              type="button"
              onClick={() => onSelectProject(items[2])}
              className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
            >
              <div className="project-card-press border border-limestone-300 p-3 bg-limestone-100 rounded-[2px] transition-colors duration-200 group-hover:border-charcoal/40">
                <div className="aspect-[4/3] overflow-hidden bg-limestone-200 rounded-[2px] relative mb-4">
                  <img
                    src={items[2].image}
                    alt={items[2].alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-charcoal/80 text-limestone text-[11px] font-mono px-2 py-0.5 rounded-[2px]">
                    {items[2].itemNumber}
                  </span>
                </div>

                <div className="px-1 flex flex-col space-y-2">
                  <div className="flex items-center justify-between text-xs text-charcoal-muted">
                    <span className="text-label text-terracotta">{items[2].category}</span>
                    <span className="font-mono">{items[2].year}</span>
                  </div>
                  <h3 className="font-display text-xl font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-center justify-between">
                    <span>{items[2].title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta shrink-0 ml-2" />
                  </h3>
                  <p className="text-body-sm text-charcoal-light leading-relaxed">
                    {items[2].description}
                  </p>
                  <div className="pt-2 text-xs font-sans text-charcoal-muted">
                    Role: {items[2].role}
                  </div>
                </div>
              </div>
            </button>
          </article>

          {/* Work 04 */}
          <article className="lg:col-span-7 group">
            <button
              type="button"
              onClick={() => onSelectProject(items[3])}
              className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta rounded-[2px]"
            >
              <div className="project-card-press border border-limestone-300 p-3 bg-limestone-100 rounded-[2px] transition-colors duration-200 group-hover:border-charcoal/40">
                <div className="aspect-[16/9] overflow-hidden bg-limestone-200 rounded-[2px] relative mb-4">
                  <img
                    src={items[3].image}
                    alt={items[3].alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-charcoal/80 text-limestone text-[11px] font-mono px-2 py-0.5 rounded-[2px]">
                    {items[3].itemNumber}
                  </span>
                </div>

                <div className="px-1 flex flex-col space-y-2">
                  <div className="flex items-center justify-between text-xs text-charcoal-muted">
                    <span className="text-label text-terracotta">{items[3].category}</span>
                    <span className="font-mono">{items[3].year}</span>
                  </div>
                  <h3 className="font-display text-xl lg:text-2xl font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200 flex items-center justify-between">
                    <span>{items[3].title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta shrink-0 ml-2" />
                  </h3>
                  <p className="text-body-sm text-charcoal-light leading-relaxed">
                    {items[3].description}
                  </p>
                  <div className="pt-2 text-xs font-sans text-charcoal-muted">
                    Role: {items[3].role}
                  </div>
                </div>
              </div>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
};
