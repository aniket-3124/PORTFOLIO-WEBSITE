import React from 'react';

interface PrincipleItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const CorePrinciples: React.FC = () => {
  const principles: PrincipleItem[] = [
    {
      number: '01',
      title: 'Spatial Planning & Scale',
      subtitle: 'Dimensional Accuracy',
      description: 'Translating 2D architectural CAD drafts, sections, and structural layouts into 3D volume with millimeter precision.',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=900&auto=format&fit=crop',
    },
    {
      number: '02',
      title: 'Physically-Based Lighting',
      subtitle: 'Atmospheric Physics',
      description: 'Replicating real-world daylight paths, sun azimuth angles, and ambient bounce light using Corona and Chaos V-Ray.',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=900&auto=format&fit=crop',
    },
    {
      number: '03',
      title: 'Tactile Materiality',
      subtitle: 'PBR Shaders & Textures',
      description: 'Carefully calibrating diffuse, roughness, normal, and displacement maps to reflect genuine wood, stone, metals, and textiles.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=900&auto=format&fit=crop',
    },
    {
      number: '04',
      title: 'Collaborative Iteration',
      subtitle: 'Partnering with Clients',
      description: 'Maintaining transparent milestones from clay wireframes to final grade, ensuring outcomes align with the architectural vision.',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=900&auto=format&fit=crop',
    },
  ];

  return (
    <section
      id="method"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              03 // METHOD
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Core Principles
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            HOW SPACES ARE CRAFTED
          </h2>
        </div>
        <p className="text-body text-charcoal-light max-w-[460px]">
          Four foundational principles guiding every interior visualization, ensuring functional integrity and visual sophistication.
        </p>
      </div>

      {/* 4 Image-Led Principle Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {principles.map((item) => (
          <div
            key={item.number}
            className="group border border-limestone-300 bg-limestone-100 p-3 rounded-[2px] flex flex-col justify-between transition-colors duration-200 hover:border-charcoal/30"
          >
            <div>
              {/* Card Image Container */}
              <div className="aspect-[4/3] overflow-hidden bg-limestone-200 rounded-[2px] mb-4 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <span className="absolute top-2.5 left-2.5 bg-charcoal/80 text-limestone text-[11px] font-mono px-2 py-0.5 rounded-[2px]">
                  {item.number}
                </span>
              </div>

              {/* Card Typography */}
              <div className="px-1">
                <span className="text-label text-terracotta block mb-1">
                  {item.subtitle}
                </span>
                <h3 className="font-display text-lg font-normal text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-body-sm text-charcoal-light mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
