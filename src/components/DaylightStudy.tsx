import React, { useState } from 'react';
import { Sun, Sunset, Moon, Sunrise } from 'lucide-react';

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
      id: '08:00',
      timeLabel: '08:00 AM',
      name: 'Morning Inflow & Dawn',
      sunElevation: '+18° East Azimuth',
      colorTemp: '4800K (Cool Dawn)',
      primaryLight: 'Corona Physical Sun / Low Angle',
      description: 'Soft horizontal rays grazing textured travertine walls and creating gentle, elongated shadow falloffs across wide-plank oak flooring.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      icon: <Sunrise size={16} />,
    },
    {
      id: '13:00',
      timeLabel: '01:00 PM',
      name: 'Solar Midday Zenith',
      sunElevation: '+68° Overhead Zenith',
      colorTemp: '6000K (Clean Daylight)',
      primaryLight: 'Corona Sun & Sky / High Illuminance',
      description: 'Peak ambient illumination penetrating deep into the floor plate. Crisp, defined shadow geometries highlighting the architectural openings.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop',
      icon: <Sun size={16} />,
    },
    {
      id: '17:30',
      timeLabel: '05:30 PM',
      name: 'Golden Hour Dusk',
      sunElevation: '+08° West Horizon',
      colorTemp: '3200K (Warm Amber)',
      primaryLight: 'Low-Horizon Sky / Warm Scattering',
      description: 'Warm atmospheric amber light washing horizontal interior planes. Material textures gain deep richness as indirect sky tones cool down.',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
      icon: <Sunset size={16} />,
    },
    {
      id: '21:00',
      timeLabel: '09:00 PM',
      name: 'Architectural Evening Scene',
      sunElevation: 'Below Horizon',
      colorTemp: '2700K (Interior Coves)',
      primaryLight: 'Photometric IES Downlights & Linear LEDs',
      description: 'Natural light fades out, revealing the layered artificial lighting scheme: concealed cove lighting, warm wall grazing, and intimate task spots.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop',
      icon: <Moon size={16} />,
    },
  ];

  const [selectedTime, setSelectedTime] = useState<TimeState>(timeStates[2]); // Default: Golden hour

  return (
    <section
      id="daylight-study"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              05 // FEATURED INTERACTIVE STORY
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Solar & Ambient Light Simulation
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            A DAY IN THE LIVING PAVILION
          </h2>
        </div>
        <p className="text-body text-charcoal-light max-w-[460px]">
          Inspect how physical lighting calculation in Corona Renderer transforms the spatial mood, color temperature, and shadow drama across 24 hours.
        </p>
      </div>

      {/* Main Interactive Showcase */}
      <div className="border border-limestone-300 bg-limestone-100 p-4 sm:p-6 lg:p-8 rounded-[2px] space-y-6">
        {/* Time Selector Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-limestone-300 gap-4">
          <div className="text-label text-charcoal-muted uppercase">
            Select Observation Time:
          </div>

          <div
            role="tablist"
            aria-label="Select daylight study time"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-limestone-200 border border-limestone-300 rounded-[2px]"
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
                  className={`flex items-center justify-center space-x-2 px-3 py-2 text-xs font-sans font-medium tracking-wider uppercase transition-all duration-200 rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${
                    isSelected
                      ? 'bg-charcoal text-limestone shadow-none'
                      : 'text-charcoal hover:text-charcoal-light'
                  }`}
                >
                  <span className={isSelected ? 'text-terracotta' : 'text-charcoal-muted'}>
                    {state.icon}
                  </span>
                  <span>{state.name.split(' ')[0]} — {state.id}</span>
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
              * Values represent architectural visualization settings & light simulation presets, not physical sensor measurements.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
