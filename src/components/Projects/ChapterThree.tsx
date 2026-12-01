import React from 'react';

export const ChapterThree: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Chapter Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between pb-6 border-b border-limestone-300 gap-4">
        <div>
          <span className="text-label text-terracotta font-medium tracking-wider block mb-2">
            CHAPTER 03
          </span>
          <h3 className="text-h2 font-normal text-charcoal tracking-tight uppercase">
            MISCELLANEOUS WORKS & SPATIAL EXPERIMENTS
          </h3>
        </div>
        <div className="text-label text-charcoal-muted uppercase">
          03 / Furniture, Product Visuals & Graphic Layouts
        </div>
      </div>

      {/* Asymmetric Editorial Gallery Grid */}
      <div className="space-y-12">
        {/* Row 1: Asymmetrical 7 / 5 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Item 01: Furniture 3D Modeling (7 cols) */}
          <div className="lg:col-span-7 group">
            <div className="border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
              <div className="aspect-[16/10] overflow-hidden bg-limestone-200 rounded-[2px] relative">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop"
                  alt="Sculptural Lounge Chair 3D Model"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 px-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <span className="text-label text-charcoal-muted block mb-1">
                    01 • 3D PROP & FURNITURE MODELING
                  </span>
                  <h4 className="font-display text-xl font-normal text-charcoal group-hover:text-terracotta transition-colors duration-200">
                    The Curva Armchair & Smoked Oak Plinth
                  </h4>
                </div>
                <div className="text-right text-xs font-sans text-charcoal-muted">
                  Autodesk Maya • Subdivision Topology
                </div>
              </div>
              <p className="mt-2 text-body-sm text-charcoal-light px-1">
                Detailed study in parametric curving upholstery, micro-creasing, and realistic thread seams paired with a CNC-milled oak timber plinth.
              </p>
            </div>
          </div>

          {/* Item 02: Product Luminaire Visualization (5 cols) */}
          <div className="lg:col-span-5 group">
            <div className="border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
              <div className="aspect-[4/5] overflow-hidden bg-limestone-200 rounded-[2px] relative">
                <img
                  src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1000&auto=format&fit=crop"
                  alt="Minimalist Lighting Luminaire Product Visualization"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 px-1">
                <span className="text-label text-charcoal-muted block mb-1">
                  02 • PRODUCT & LIGHTING VISUALIZATION
                </span>
                <h4 className="font-display text-xl font-normal text-charcoal group-hover:text-terracotta transition-colors duration-200">
                  Lumen Spherical Pendant
                </h4>
                <p className="mt-2 text-body-sm text-charcoal-light">
                  Simulating diffuse translucent glass scattering, internal filament glow, and anisotropic brushed champagne gold hardware.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Asymmetrical 5 / 7 Split (Reverse Ryhthm) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Item 03: Ceramic & Material Experiment (5 cols) */}
          <div className="lg:col-span-5 group">
            <div className="border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
              <div className="aspect-[4/5] overflow-hidden bg-limestone-200 rounded-[2px] relative">
                <img
                  src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1000&auto=format&fit=crop"
                  alt="Ceramic Texture & PBR Shader Study"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 px-1">
                <span className="text-label text-charcoal-muted block mb-1">
                  03 • SHADER & MATERIAL EXPERIMENT
                </span>
                <h4 className="font-display text-xl font-normal text-charcoal group-hover:text-terracotta transition-colors duration-200">
                  Wabi-Sabi Stoneware Vessel
                </h4>
                <p className="mt-2 text-body-sm text-charcoal-light">
                  Procedural micro-roughness displacement, particulate sand glaze, and unglazed terracotta clay exploration in Chaos V-Ray.
                </p>
              </div>
            </div>
          </div>

          {/* Item 04: Graphic Design & Editorial Layout Practice (7 cols) */}
          <div className="lg:col-span-7 group">
            <div className="border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
              <div className="aspect-[16/10] overflow-hidden bg-limestone-200 rounded-[2px] relative">
                <img
                  src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop"
                  alt="Editorial Graphic Layout and Monograph Practice"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 px-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <span className="text-label text-charcoal-muted block mb-1">
                    04 • GRAPHIC DESIGN & ART DIRECTION
                  </span>
                  <h4 className="font-display text-xl font-normal text-charcoal group-hover:text-terracotta transition-colors duration-200">
                    Architectural Monograph & Identity
                  </h4>
                </div>
                <div className="text-right text-xs font-sans text-charcoal-muted">
                  Adobe InDesign & Photoshop
                </div>
              </div>
              <p className="mt-2 text-body-sm text-charcoal-light px-1">
                Applying rigorous Swiss typography, mathematical baseline grids, and negative space to contemporary architectural literature.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
