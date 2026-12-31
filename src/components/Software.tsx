import React from 'react';

interface ToolItem {
  number: string;
  name: string;
  discipline: string;
  application: string;
}

export const Software: React.FC = () => {
  const tools: ToolItem[] = [
    {
      number: '01',
      name: 'Autodesk 3ds Max',
      discipline: 'Spatial Modeling & Scene Assembly',
      application: 'High-poly architectural environments, interior fixtures, asset topology, and scene composition.',
    },
    {
      number: '02',
      name: 'Blender',
      discipline: '3D Modeling, Shading & Procedural Workflows',
      application: 'Subdivision prop modeling, node-based procedural shaders, UV unwrapping, and real-time look development.',
    },
    {
      number: '03',
      name: 'V-Ray',
      discipline: 'Advanced Material Shading & Production Rendering',
      application: 'Complex layered shaders, PBR textures, subsurface scattering, and high-resolution commercial passes.',
    },
    {
      number: '04',
      name: 'Corona Renderer',
      discipline: 'Photorealistic GI & Light Transport',
      application: 'Physically accurate lighting setups, caustics, architectural daylight simulation, and interactive framing.',
    },
    {
      number: '05',
      name: 'Autodesk AutoCAD',
      discipline: 'Architectural Drafting & Spatial Plans',
      application: 'Translating 2D architectural blueprints, elevations, structural plans, and millwork dimensions into 3D space.',
    },
    {
      number: '06',
      name: 'Adobe Photoshop',
      discipline: 'Post-Production & Matte Finishing',
      application: 'Multi-pass render compositing, color grading, material enhancement, and atmospheric depth refinement.',
    },
    {
      number: '07',
      name: 'Adobe After Effects',
      discipline: 'Motion Compositing & Architectural Walkthroughs',
      application: 'Temporal grading, render pass animation compositing, depth-of-field sweeps, and title sequence finishing.',
    },
    {
      number: '08',
      name: 'Adobe Premiere Pro',
      discipline: 'Video Editing & Walkthrough Assembly',
      application: 'Sequencing architectural flythrough edits, pacing cuts, sound-ready timeline mastering, and final client reels.',
    },
  ];

  return (
    <section
      id="software"
      className="py-[100px] lg:py-[140px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone/20"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-8 border-b border-limestone/20 gap-6">
        <div>
          <span className="text-label text-terracotta-subtle font-medium mb-3 block">
            06 // TECHNICAL INSTRUMENTATION
          </span>
          <h2 className="text-h1 font-normal text-limestone tracking-tight uppercase">
            TOOLS OF THE TRADE
          </h2>
        </div>
        <p className="text-body-sm text-limestone-200 max-w-[420px]">
          A focused pipeline engineered for architectural fidelity, accurate material physics, and seamless transition from 2D drafts to photorealism.
        </p>
      </div>

      {/* Minimal Typographic Editorial List */}
      <div className="divide-y divide-limestone/20">
        {tools.map((tool) => (
          <div
            key={tool.number}
            className="group py-8 lg:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-8 items-baseline transition-colors duration-200 hover:bg-limestone/5 px-2 sm:px-4 -mx-2 sm:-mx-4"
          >
            {/* Index / Number */}
            <div className="md:col-span-1 text-label text-limestone-200 font-display font-medium">
              {tool.number}
            </div>

            {/* Software Name */}
            <div className="md:col-span-4">
              <h3 className="font-display text-2xl lg:text-[28px] font-normal text-limestone tracking-tight group-hover:text-terracotta-subtle transition-colors duration-200">
                {tool.name}
              </h3>
              <span className="text-label text-limestone-200 mt-1 block">
                {tool.discipline}
              </span>
            </div>

            {/* Editorial Application Description */}
            <div className="md:col-span-7 pt-2 md:pt-0">
              <p className="text-body text-limestone-200 font-normal leading-relaxed max-w-[640px]">
                {tool.application}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
