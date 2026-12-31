import React from 'react';
import { Award, GraduationCap, MapPin, Download } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone/20"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone/20 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta-subtle font-medium tracking-wider">
              07 // BIOGRAPHY & BACKGROUND
            </span>
            <span className="w-8 h-[1px] bg-limestone/30" aria-hidden="true" />
            <span className="text-label text-limestone-200 uppercase">
              About Aniket Gupta
            </span>
          </div>
          <h2 className="text-display-l font-normal text-limestone tracking-tight uppercase">
            DESIGNER PROFILE & CREDENTIALS
          </h2>
        </div>
        <div className="text-body-sm text-limestone-200 max-w-[420px]">
          Interior Designer and 3D Visualizer dedicated to transforming spatial concepts into functional, atmosphere-driven photorealistic spaces.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (Columns 1-7): Biography & Education */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-normal text-limestone">
              A problem-solving approach to spatial visualization
            </h3>
            <p className="text-body-lg text-limestone-200 font-normal leading-relaxed">
              Based in Kolkata, India, I specialize in understanding client requirements, developing design concepts, and translating them into realistic 3D visualizations. My approach balances functionality, spatial planning, aesthetics, materials, lighting, and practicality.
            </p>
            <p className="text-body text-limestone-200 font-normal leading-relaxed">
              I believe in a collaborative design process, working closely with architects, studios, and private clients throughout concept development, visualization, revisions, and final delivery to ensure outcomes align with the architectural vision.
            </p>
          </div>

          {/* Education & Qualifications Directly from CV */}
          <div className="pt-6 border-t border-limestone/20 space-y-6">
            <span className="text-label text-limestone-200 block">
              Qualifications & Academic Background
            </span>

            {/* Jadavpur Univ */}
            <div className="liquid-glass liquid-glass-interactive p-5 rounded-[20px] space-y-1.5">
              <div className="flex items-center justify-between text-xs text-limestone-200 font-mono">
                <span>DIPLOMA 2026</span>
                <span>KOLKATA, INDIA</span>
              </div>
              <div className="flex items-start space-x-3 pt-1">
                <Award size={18} className="text-terracotta-subtle shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-base font-bold text-limestone">
                    Diploma in Multimedia & Animation with GenAI (DMAGAI)
                  </h4>
                  <p className="text-xs text-limestone-200">
                    Jadavpur University
                  </p>
                </div>
              </div>
            </div>

            {/* B.Com */}
            <div className="liquid-glass liquid-glass-interactive p-5 rounded-[20px] space-y-1.5">
              <div className="flex items-center justify-between text-xs text-limestone-200 font-mono">
                <span>2022 – 2025</span>
                <span>UNDERGRADUATE</span>
              </div>
              <div className="flex items-start space-x-3 pt-1">
                <GraduationCap size={18} className="text-limestone-200 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-base font-bold text-limestone">
                    Bachelor of Commerce (B.Com)
                  </h4>
                  <p className="text-xs text-limestone-200">
                    Prafulla Chandra College
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="pt-4 border-t border-limestone/20 flex flex-wrap gap-4 text-xs font-sans text-limestone-200">
            <div className="text-limestone-200">Verified Working Languages:</div>
            <span className="font-medium text-limestone">English (Moderate)</span>
            <span>•</span>
            <span className="font-medium text-limestone">Hindi (Fluent)</span>
            <span>•</span>
            <span className="font-medium text-limestone">Bengali (Fluent)</span>
          </div>
        </div>

        {/* Right Column (Columns 8-12): Portrait Container & CV Download */}
        <div className="lg:col-span-5 space-y-6">
          <div className="liquid-glass liquid-glass-interactive p-3.5 rounded-[24px]">
            <div className="aspect-[4/5] overflow-hidden bg-charcoal/40 rounded-[16px] border border-limestone/20 relative">
              <img
                src="/profile.png"
                alt="Aniket Gupta — Interior Designer & 3D Visualizer"
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <div className="mt-3.5 px-1.5 flex items-center justify-between text-xs text-limestone-200">
              <span className="font-display font-bold text-limestone">ANIKET GUPTA</span>
              <span className="flex items-center space-x-1">
                <MapPin size={12} className="text-terracotta-subtle" />
                <span>Kolkata, West Bengal, India</span>
              </span>
            </div>
          </div>

          {/* Curriculum Vitae Download - Linked to Aniket_CV_.pdf */}
          <div className="liquid-glass liquid-glass-interactive p-5 rounded-[20px] flex items-center justify-between gap-4">
            <div>
              <span className="text-label text-limestone font-medium block">
                Curriculum Vitae (PDF)
              </span>
              <span className="text-xs text-limestone-200">
                Aniket_CV_.pdf • Verified Portfolio CV
              </span>
            </div>
            <a
              href="/Aniket_CV_.pdf"
              download="Aniket_Gupta_CV.pdf"
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 liquid-glass-accent text-limestone text-xs font-sans font-medium uppercase tracking-wider rounded-full shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
              title="Download Aniket Gupta CV (PDF)"
            >
              <Download size={13} />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
