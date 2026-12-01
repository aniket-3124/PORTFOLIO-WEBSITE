import React from 'react';

interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  deliverable: string;
  description: string;
}

export const Process: React.FC = () => {
  const steps: ProcessStep[] = [
    {
      number: '01',
      phase: 'BRIEFING & ANALYSIS',
      title: 'Blueprint Ingestion & Spatial Planning',
      deliverable: 'AutoCAD DWG Analysis • Scale Verification',
      description: 'Reviewing architectural drawings, floor plans, and material boards. Establishing precise site boundaries and architectural constraints.',
    },
    {
      number: '02',
      phase: 'GEOMETRY',
      title: '3D Modeling & Topology Assembly',
      deliverable: '3ds Max / Maya • Quad Mesh Cleanliness',
      description: 'Constructing architectural envelopes, millwork details, ceiling bulkheads, and custom furniture with millimeter accuracy.',
    },
    {
      number: '03',
      phase: 'LIGHTING & COMPOSITION',
      title: 'Camera Framing & Clay Lighting Study',
      deliverable: 'Low-Angle Sun • Clay Review Milestone',
      description: 'Selecting purposeful architectural viewpoints (eye-level 1.5m perspectives) and configuring physical solar angles before texturing.',
    },
    {
      number: '04',
      phase: 'SHADING',
      title: 'PBR Material Calibration & Physics',
      deliverable: 'Physically Based Shaders • Texture Mapping',
      description: 'Authoring realistic material properties: stone porosity, timber reflection falloffs, fabric weaves, and glass refraction indexes.',
    },
    {
      number: '05',
      phase: 'FINALIZATION',
      title: 'Multi-Pass Rendering & Post-Compositing',
      deliverable: 'Corona / V-Ray 4K Comp • Photoshop Finish',
      description: 'Rendering beauty and ambient occlusion passes, final color balancing, and collaborative revisions to match the client vision.',
    },
  ];

  return (
    <section
      id="process"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              06 // EXECUTION PROCESS
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Methodical Workflow
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            FROM BLUEPRINT TO PHOTOREALISM
          </h2>
        </div>
        <p className="text-body text-charcoal-light max-w-[460px]">
          A structured 5-step collaborative sequence designed to eliminate surprises and ensure every render accurately reflects design intent.
        </p>
      </div>

      {/* Numbered Sequence Steps */}
      <div className="divide-y divide-limestone-300 border-b border-limestone-300">
        {steps.map((step) => (
          <div
            key={step.number}
            className="group py-8 lg:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors duration-200 hover:bg-limestone-200/40 px-2 sm:px-4 -mx-2 sm:-mx-4"
          >
            {/* Number Marker */}
            <div className="md:col-span-2 flex items-baseline space-x-3">
              <span className="font-display text-2xl font-normal text-terracotta">
                {step.number}
              </span>
              <span className="text-label text-charcoal-muted uppercase text-[11px]">
                {step.phase}
              </span>
            </div>

            {/* Title & Deliverables */}
            <div className="md:col-span-4">
              <h3 className="font-display text-xl lg:text-2xl font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200">
                {step.title}
              </h3>
              <span className="text-label text-charcoal-muted mt-2 block font-mono text-[11px]">
                {step.deliverable}
              </span>
            </div>

            {/* Editorial Description */}
            <div className="md:col-span-6 pt-1 md:pt-0">
              <p className="text-body text-charcoal-light font-normal leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
