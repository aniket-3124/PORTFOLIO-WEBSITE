import React, { useState } from 'react';
import { Sunrise, Moon } from 'lucide-react';

interface TimeState {
  id: string;
  timeLabel: string;
  name: string;
  sunElevation: string;
  colorTemp: string;
  primaryLight: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

export const DaylightStudy: React.FC = () => {
  const timeStates: TimeState[] = [
    {
      id: 'morning',
      timeLabel: '08:00 AM',
      name: 'Morning Daylight',
      sunElevation: '+28° East Azimuth',
      colorTemp: '5400K (Natural Daylight)',
      primaryLight: 'Ambient Sky & Directional Sun',
      description:
        'Crisp morning illumination revealing the white stucco massing, vertical timber cladding, stone driveway paving, and soft architectural shadows across the facade.',
      image: '/renders/villa-morning.jpg',
      icon: <Sunrise size={16} />,
    },
    {
      id: 'evening',
      timeLabel: '08:30 PM',
      name: 'Evening Architectural Scene',
      sunElevation: 'Below Horizon',
      colorTemp: '2700K (Warm Interior & Cove LEDs)',
      primaryLight: 'Recessed Cove Strip, Carport Downlights & Window Glow',
      description:
        'Natural daylight recedes as the exterior lighting rig takes over: warm linear cove lighting along the upper timber soffit, illuminated carport bay, and glowing interior windows.',
      image: '/renders/villa-evening.png',
      icon: <Moon size={16} />,
    },
  ];

  const [selectedTime, setSelectedTime] = useState<TimeState>(timeStates[0]);

  return (
    <section
      id="daylight-study"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone/20"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-limestone/20 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta-subtle font-medium tracking-wider">
              03 // FEATURED INTERACTIVE STORY
            </span>
            <span className="w-8 h-[1px] bg-limestone/30" aria-hidden="true" />
            <span className="text-label text-limestone-200 uppercase">
              Morning & Evening Light Study
            </span>
          </div>
          <h2 className="text-display-l font-normal text-limestone tracking-tight uppercase">
            MORNING TO EVENING TRANSITION
          </h2>
        </div>
        <p className="text-body text-limestone-200 max-w-[460px]">
          Compare how natural morning daylight and layered evening architectural lighting transform the same modern villa facade.
        </p>
      </div>

      {/* Main Interactive Showcase */}
      <div className="border border-limestone/50 bg-limestone-100/80 backdrop-blur-md p-4 sm:p-6 lg:p-8 rounded-[2px] space-y-6">
        {/* Time Selector Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-limestone-300 gap-4">
          <div className="text-label text-charcoal-muted uppercase">
            Select Lighting Condition:
          </div>

          <div
            role="tablist"
            aria-label="Select morning or evening lighting study"
            className="grid grid-cols-2 gap-2 p-1 bg-limestone-200 border border-limestone-300 rounded-[2px]"
          >
            {timeStates.map((state) => {
              const isSelected = selectedTime.id === state.id;
              return (
                <button
                  key={state.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTime(state)}
                  className={`flex items-center justify-center space-x-2 px-5 py-2.5 text-xs font-sans font-medium tracking-wider uppercase transition-all duration-200 rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${
                    isSelected
                      ? 'bg-charcoal text-limestone shadow-none'
                      : 'text-charcoal hover:text-charcoal-light'
                  }`}
                >
                  <span className={isSelected ? 'text-terracotta' : 'text-charcoal-muted'}>
                    {state.icon}
                  </span>
                  <span>{state.id === 'morning' ? 'Morning' : 'Evening'}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Architectural Render Frame */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-limestone-200 rounded-[2px] border border-limestone-300">
          <img
            key={selectedTime.id}
            src={selectedTime.image}
            alt={`${selectedTime.name} — ${selectedTime.timeLabel} architectural lighting rendering`}
            className="w-full h-full object-cover transition-opacity duration-500 ease-in-out"
          />

          {/* Floating Time Badge */}
          <div className="absolute top-4 left-4 bg-charcoal/90 text-limestone px-3.5 py-1.5 rounded-[2px] text-xs font-sans font-medium uppercase tracking-wider flex items-center space-x-2">
            <span className="text-terracotta" aria-hidden="true">•</span>
            <span>{selectedTime.timeLabel} — {selectedTime.name}</span>
          </div>
        </div>

        {/* Synchronized Telemetry & Readouts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-limestone-300">
          {/* Narrative Description (7 cols) */}
          <div className="md:col-span-7 space-y-2">
            <span className="text-label text-terracotta font-medium">
              Lighting Behavior & Atmospheric Intent
            </span>
            <p className="text-body text-charcoal-light leading-relaxed">
              {selectedTime.description}
            </p>
          </div>

          {/* Technical Readouts (5 cols) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4 text-xs font-sans">
            <div>
              <span className="block text-label text-charcoal-muted mb-1">
                Sun Coordinates
              </span>
              <span className="font-mono text-charcoal font-medium">
                {selectedTime.sunElevation}
              </span>
            </div>
            <div>
              <span className="block text-label text-charcoal-muted mb-1">
                Color Temp
              </span>
              <span className="font-mono text-charcoal font-medium">
                {selectedTime.colorTemp}
              </span>
            </div>
            <div className="col-span-2">
              <span className="block text-label text-charcoal-muted mb-1">
                Primary Lighting Rig
              </span>
              <span className="font-mono text-charcoal font-medium text-[11px]">
                {selectedTime.primaryLight}
              </span>
            </div>
            <div className="col-span-2 pt-2 border-t border-limestone-300 text-[10px] text-charcoal-muted">
              * Values represent architectural visualization settings & light simulation presets.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
