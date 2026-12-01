import React from 'react';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export const ChapterOne: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Chapter Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between pb-6 border-b border-limestone-300 gap-4">
        <div>
          <span className="text-label text-terracotta font-medium tracking-wider block mb-2">
            CHAPTER 01
          </span>
          <h3 className="text-h2 font-normal text-charcoal tracking-tight uppercase">
            INTERIOR & EXTERIOR VISUALIZATION — BEFORE / AFTER
          </h3>
        </div>
        <div className="text-label text-charcoal-muted uppercase">
          01 / Interactive Light & Topology Studies
        </div>
      </div>

      {/* Project 01: Minimalist Living Pavilion */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Interactive 16:9 Before/After Slider */}
        <div className="lg:col-span-8">
          <BeforeAfterSlider
            beforeImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop&sat=-100&contrast=120"
            afterImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop"
            beforeLabel="CLAY LIGHT PASS / 3DS MAX"
            afterLabel="CORONA RENDER FINAL"
            altText="The Travertine Residence Living Pavilion"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-charcoal-muted">
            <span>Drag the central divider or use arrow keys to inspect texture and global illumination</span>
            <span className="hidden sm:inline font-mono">16:9 4K ARCHITECTURAL FRAME</span>
          </div>
        </div>

        {/* Right Column: Editorial Details */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6 pt-2">
          <div>
            <div className="flex items-center space-x-2 text-label text-charcoal-muted mb-2">
              <span>RESIDENTIAL INTERIOR</span>
              <span>•</span>
              <span>KOLKATA</span>
            </div>
            <h4 className="text-h3 font-normal text-charcoal tracking-tight mb-4">
              The Travertine Pavilion
            </h4>
            <p className="text-body text-charcoal-light font-normal leading-relaxed mb-6">
              A bespoke interior environment designed to explore physical light propagation across porous limestone, dark smoked oak, and natural linen. Modeled with millimeter accuracy from schematic elevations, focusing on caustic refractions and shadow falloff.
            </p>
          </div>

          <div className="pt-6 border-t border-limestone-300 space-y-4">
            <div>
              <span className="block text-label text-charcoal-muted mb-1">Software Stack</span>
              <div className="flex flex-wrap gap-2 text-xs font-sans font-medium text-charcoal">
                <span className="px-2.5 py-1 bg-limestone-200 border border-limestone-300 rounded-[2px]">
                  Autodesk 3ds Max
                </span>
                <span className="px-2.5 py-1 bg-limestone-200 border border-limestone-300 rounded-[2px]">
                  Corona Renderer
                </span>
                <span className="px-2.5 py-1 bg-limestone-200 border border-limestone-300 rounded-[2px]">
                  Adobe Photoshop
                </span>
              </div>
            </div>

            <div>
              <span className="block text-label text-charcoal-muted mb-1">Key Discipline</span>
              <span className="text-body-sm text-charcoal font-normal">
                PBR Material Calibration & Daylight Physics
              </span>
            </div>
          </div>
        </div>
      </article>

      {/* Project 02: Exterior Architectural Courtyard */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-8 border-t border-limestone-200">
        {/* Left Column: Interactive 16:9 Before/After Slider */}
        <div className="lg:col-span-8">
          <BeforeAfterSlider
            beforeImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop&sat=-100&contrast=110"
            afterImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop"
            beforeLabel="MASSING WIREFRAME PASS"
            afterLabel="V-RAY ATMOSPHERIC COMP"
            altText="Brutalist Courtyard Villa Exterior"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-charcoal-muted">
            <span>Interactive comparison between geometrical structural mesh and environmental render</span>
            <span className="hidden sm:inline font-mono">EXTERIOR ARCHITECTURE</span>
          </div>
        </div>

        {/* Right Column: Editorial Details */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6 pt-2">
          <div>
            <div className="flex items-center space-x-2 text-label text-charcoal-muted mb-2">
              <span>EXTERIOR VISUALIZATION</span>
              <span>•</span>
              <span>COMMISSION STUDY</span>
            </div>
            <h4 className="text-h3 font-normal text-charcoal tracking-tight mb-4">
              Brutalist Courtyard Villa
            </h4>
            <p className="text-body text-charcoal-light font-normal leading-relaxed mb-6">
              Exploring tactile monolithic concrete forms, water reflection physics, and landscape integration. The wireframe pass highlights clean quad topology and structural alignment derived directly from architectural CAD blueprints.
            </p>
          </div>

          <div className="pt-6 border-t border-limestone-300 space-y-4">
            <div>
              <span className="block text-label text-charcoal-muted mb-1">Software Stack</span>
              <div className="flex flex-wrap gap-2 text-xs font-sans font-medium text-charcoal">
                <span className="px-2.5 py-1 bg-limestone-200 border border-limestone-300 rounded-[2px]">
                  Autodesk AutoCAD
                </span>
                <span className="px-2.5 py-1 bg-limestone-200 border border-limestone-300 rounded-[2px]">
                  Autodesk 3ds Max
                </span>
                <span className="px-2.5 py-1 bg-limestone-200 border border-limestone-300 rounded-[2px]">
                  Chaos V-Ray
                </span>
              </div>
            </div>

            <div>
              <span className="block text-label text-charcoal-muted mb-1">Key Discipline</span>
              <span className="text-body-sm text-charcoal font-normal">
                CAD Conversion & Environmental Shading
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
