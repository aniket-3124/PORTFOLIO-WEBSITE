import React from 'react';

export const EnvironmentVisualization: React.FC = () => {
  return (
    <section
      id="environment-visualization"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              06 // ENVIRONMENT VISUALIZATION
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Landscape & Atmospheric Study
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            ENVIRONMENT VISUALIZATION
          </h2>
        </div>
        <p className="text-body text-charcoal-light max-w-[460px]">
          Full-environment 3D world building combining dense conifer foliage, misty atmospheric depth, weathered timber architecture, and shoreline water reflections.
        </p>
      </div>

      {/* Main Editorial Showcase */}
      <div className="border border-limestone-300 bg-limestone-100 p-4 sm:p-6 lg:p-8 rounded-[2px] space-y-6">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-limestone-200 rounded-[2px] border border-limestone-300">
          <img
            src="/renders/forest-2.png"
            alt="Lakeside forest environment 3D visualization with misty pine trees, weathered wooden cabin, wildflowers, and reflective water"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 items-start">
          <div className="md:col-span-4 space-y-1">
            <span className="text-label text-charcoal-muted block">Scene Study</span>
            <p className="font-display text-lg font-medium text-charcoal">
              Misty Lakeside Forest & Cabin
            </p>
          </div>
          <div className="md:col-span-4 space-y-1">
            <span className="text-label text-charcoal-muted block">Atmospheric Setup</span>
            <p className="text-body-sm text-charcoal-light">
              Overcast diffused sky, volumetric distance fog, and calm shoreline water reflections
            </p>
          </div>
          <div className="md:col-span-4 space-y-1">
            <span className="text-label text-charcoal-muted block">Craft Focus</span>
            <p className="text-body-sm text-charcoal-light">
              Foliage scattering, terrain dressing, weathered material shaders, and natural depth
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
