import React, { useState } from 'react';

export const ChapterTwo: React.FC = () => {
  const [activeView, setActiveView] = useState<'2d' | '3d'>('3d');

  const galleryImages = [
    {
      title: 'Primary Dining Vignette',
      detail: 'Custom fluted timber partition with diffused warm LED cove lighting.',
      src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Minimalist Kitchen Island',
      detail: 'Honed Pietra Grey marble counter with integrated induction cooktop.',
      src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Lounge Spatial Composition',
      detail: 'Low-slung bespoke upholstery and brushed brass architectural accents.',
      src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between pb-6 border-b border-limestone-300 gap-4">
        <div>
          <span className="text-label text-terracotta font-medium tracking-wider block mb-2">
            CHAPTER 02
          </span>
          <h3 className="text-h2 font-normal text-charcoal tracking-tight uppercase">
            FLOOR PLAN TO 3D TRANSLATION
          </h3>
        </div>
        <div className="text-label text-charcoal-muted uppercase">
          02 / 2D AutoCAD Schematics to Immersive Living Space
        </div>
      </div>

      {/* Main Feature: 2D Floor Plan vs 3D Spatial Toggle */}
      <div className="border border-limestone-300 bg-limestone-100 p-4 sm:p-6 lg:p-8 rounded-[2px]">
        {/* Toggle Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-limestone-300 gap-4">
          <div>
            <span className="text-label text-charcoal-muted block mb-1">Project Commission</span>
            <h4 className="font-display text-xl sm:text-2xl font-normal text-charcoal tracking-tight">
              Aura Residence — 2,800 Sq.Ft Penthouse
            </h4>
          </div>

          {/* Interactive Toggle Switch */}
          <div
            role="tablist"
            aria-label="View toggle between 2D floor plan and 3D render"
            className="inline-flex p-1 bg-limestone-200 border border-limestone-300 rounded-[2px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === '2d'}
              onClick={() => setActiveView('2d')}
              className={`px-4 py-2 font-sans text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-[2px] ${
                activeView === '2d'
                  ? 'bg-charcoal text-limestone shadow-none'
                  : 'text-charcoal hover:text-charcoal-light'
              }`}
            >
              2D AutoCAD Blueprint
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === '3d'}
              onClick={() => setActiveView('3d')}
              className={`px-4 py-2 font-sans text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-[2px] ${
                activeView === '3d'
                  ? 'bg-terracotta text-limestone shadow-none'
                  : 'text-charcoal hover:text-charcoal-light'
              }`}
            >
              3D Realized Visualization
            </button>
          </div>
        </div>

        {/* Dynamic Display Area */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-limestone-200 rounded-[2px] border border-limestone-300">
          {activeView === '2d' ? (
            <div className="w-full h-full relative flex items-center justify-center bg-[#EFECE5]">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop"
                alt="Original 2D Architectural Schematic Floor Plan"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-charcoal/20 pointer-events-none" />
              <div className="absolute bottom-4 left-4 bg-charcoal/90 text-limestone text-xs px-3 py-1.5 font-mono rounded-[2px] uppercase tracking-wider">
                AUTOCAD DWG SCHEMATIC • DIMENSION ACCURACY ±2MM
              </div>
            </div>
          ) : (
            <div className="w-full h-full relative">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop"
                alt="Final 3D Realized Interior Space Corona Render"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
              />
              <div className="absolute bottom-4 left-4 bg-terracotta text-limestone text-xs px-3 py-1.5 font-sans font-medium rounded-[2px] uppercase tracking-wider">
                FINAL PHOTOREALISTIC INTERIOR COMPOSITION
              </div>
            </div>
          )}
        </div>

        {/* Narrative & Specification */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-limestone-300">
          <div className="md:col-span-8">
            <h5 className="text-h4 font-normal text-charcoal mb-3">
              Spatial Conversion Strategy
            </h5>
            <p className="text-body text-charcoal-light font-normal leading-relaxed">
              Commencing with structural CAD layouts, walls, joinery, and ceiling bulkheads were extruded to exact architectural heights. Sunlight orientation was accurately simulated according to the building's geographical coordinates in Kolkata, balancing ambient glare and soft shadow transitions across custom walnut millwork and micro-cement surfaces.
            </p>
          </div>
          <div className="md:col-span-4 space-y-3">
            <div>
              <span className="block text-label text-charcoal-muted">Area</span>
              <span className="font-sans text-sm font-medium text-charcoal">2,800 Sq. Ft. Penthouse</span>
            </div>
            <div>
              <span className="block text-label text-charcoal-muted">Tools Deployed</span>
              <span className="font-sans text-sm font-medium text-charcoal">AutoCAD, 3ds Max, Corona, Photoshop</span>
            </div>
          </div>
        </div>
      </div>

      {/* Supporting Render Gallery */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="text-h3 font-normal text-charcoal">
            Supporting Interior Vignettes
          </h4>
          <span className="text-label text-charcoal-muted">
            Detailed Spatial Studies
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="group border border-limestone-300 bg-limestone-100 p-3 rounded-[2px] flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-limestone-200 rounded-[2px] mb-4">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="px-1">
                <h5 className="font-display text-base font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200">
                  {item.title}
                </h5>
                <p className="text-body-sm text-charcoal-muted mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
