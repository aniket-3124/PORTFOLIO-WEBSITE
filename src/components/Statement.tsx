import React from 'react';

export const Statement: React.FC = () => {
  return (
    <section
      id="statement"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Index */}
      <div className="flex items-center space-x-3 mb-8">
        <span className="text-label text-terracotta font-medium tracking-wider">
          02 // POINT OF VIEW
        </span>
        <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
        <span className="text-label text-charcoal-muted uppercase">
          Spatial Philosophy
        </span>
      </div>

      {/* Main Statement Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Column: Bold Typographic Manifesto */}
        <div className="lg:col-span-8 space-y-8">
          <h2 className="text-display-l font-normal text-charcoal tracking-tight leading-[1.1]">
            Visualizing an interior is not merely rendering surfaces. It is choreographing natural light, human scale, and emotional resonance.
          </h2>

          <div className="max-w-[620px] pt-4 space-y-4">
            <p className="text-body-lg text-charcoal-light font-normal leading-relaxed">
              Every space tells a story through its proportions, material transitions, and how sunlight shifts across a room from morning to dusk. My practice bridges technical CAD drafting and photorealistic CGI to de-risk design choices before physical construction begins.
            </p>
            <p className="text-body text-charcoal-muted font-normal leading-relaxed">
              By balancing functionality, spatial planning, acoustics, materials, and lighting physics, 3D visualization becomes an active tool for design discovery rather than an afterthought.
            </p>
          </div>
        </div>

        {/* Right Column: Tactile Detail Image */}
        <div className="lg:col-span-4 mt-4 lg:mt-0">
          <div className="border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
            <div className="aspect-[3/4] overflow-hidden bg-limestone-200 rounded-[2px] relative">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000&auto=format&fit=crop"
                alt="Tactile architectural detail showing natural wood grain and limestone interplay"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <div className="mt-3 px-1 flex items-center justify-between text-xs text-charcoal-muted">
              <span className="font-sans uppercase tracking-wider text-[11px]">Material Study</span>
              <span className="font-mono">Porous Travertine & Smoked Oak</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
