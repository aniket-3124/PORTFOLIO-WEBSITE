import React from 'react';
import { Award, GraduationCap, MapPin, Globe } from 'lucide-react';

export const StudioBackground: React.FC = () => {
  return (
    <section
      id="studio"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              07 // STUDIO & BACKGROUND
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              Qualifications & Location
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            PRACTICE & CREDENTIALS
          </h2>
        </div>
        <p className="text-body text-charcoal-light max-w-[460px]">
          Combining classical spatial planning rigor with modern rendering pipelines and generative AI integration from Jadavpur University.
        </p>
      </div>

      {/* Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (Columns 1-7): Academic Background & Languages */}
        <div className="lg:col-span-7 space-y-10">
          <div>
            <h3 className="font-display text-2xl font-normal text-charcoal mb-6">
              Academic Qualifications
            </h3>
            <div className="space-y-6">
              {/* Diploma Jadavpur */}
              <div className="border border-limestone-300 bg-limestone-100 p-6 rounded-[2px] space-y-2">
                <div className="flex items-center justify-between text-xs text-charcoal-muted font-mono">
                  <span>2026 EDITION</span>
                  <span>KOLKATA, INDIA</span>
                </div>
                <div className="flex items-start space-x-3 pt-1">
                  <Award size={20} className="text-terracotta shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-lg font-normal text-charcoal">
                      Diploma in Multimedia & Animation with GenAI
                    </h4>
                    <p className="text-body-sm text-charcoal-muted">
                      Jadavpur University, Kolkata, India
                    </p>
                  </div>
                </div>
                <p className="text-body-sm text-charcoal-light pt-2 leading-relaxed">
                  Specialized training in 3D architectural environments, lighting physics, texture synthesis, and emerging Generative AI pipelines for conceptual spatial iteration.
                </p>
              </div>

              {/* B.Com */}
              <div className="border border-limestone-300 bg-limestone-100 p-6 rounded-[2px] space-y-2">
                <div className="flex items-center justify-between text-xs text-charcoal-muted font-mono">
                  <span>2022 – 2025</span>
                  <span>GRADUATION</span>
                </div>
                <div className="flex items-start space-x-3 pt-1">
                  <GraduationCap size={20} className="text-charcoal-muted shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-lg font-normal text-charcoal">
                      Bachelor of Commerce (B.Com)
                    </h4>
                    <p className="text-body-sm text-charcoal-muted">
                      Prafulla Chandra College
                    </p>
                  </div>
                </div>
                <p className="text-body-sm text-charcoal-light pt-2 leading-relaxed">
                  Grounding design practice in commercial viability, project budgeting, and professional client contract management.
                </p>
              </div>
            </div>
          </div>

          {/* Languages & Collaboration Scope */}
          <div className="pt-6 border-t border-limestone-300">
            <h4 className="text-label text-charcoal-muted mb-4">
              Communication & Working Languages
            </h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 border border-limestone-300 bg-limestone-100 rounded-[2px]">
                <span className="text-xs font-mono text-charcoal-muted block">01</span>
                <span className="font-sans text-sm font-medium text-charcoal">English</span>
                <span className="text-xs text-charcoal-muted block mt-0.5">Professional</span>
              </div>
              <div className="p-3 border border-limestone-300 bg-limestone-100 rounded-[2px]">
                <span className="text-xs font-mono text-charcoal-muted block">02</span>
                <span className="font-sans text-sm font-medium text-charcoal">Hindi</span>
                <span className="text-xs text-charcoal-muted block mt-0.5">Native / Fluent</span>
              </div>
              <div className="p-3 border border-limestone-300 bg-limestone-100 rounded-[2px]">
                <span className="text-xs font-mono text-charcoal-muted block">03</span>
                <span className="font-sans text-sm font-medium text-charcoal">Bengali</span>
                <span className="text-xs text-charcoal-muted block mt-0.5">Native / Fluent</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Columns 8-12): Studio Location & Technical Rig */}
        <div className="lg:col-span-5 space-y-8">
          <div className="border border-limestone-300 bg-limestone-100 p-6 sm:p-8 rounded-[2px] space-y-6">
            <div className="flex items-center space-x-3 text-terracotta">
              <MapPin size={22} />
              <h3 className="font-display text-xl font-normal text-charcoal">
                Studio Location & Availability
              </h3>
            </div>

            <p className="text-body text-charcoal-light leading-relaxed">
              Based in <strong>Kolkata, West Bengal, India</strong>, available for regional design studio commissions, remote global architectural visualization partnerships, and freelance spatial projects.
            </p>

            <div className="pt-4 border-t border-limestone-300 space-y-3 text-xs font-sans">
              <div className="flex items-center justify-between">
                <span className="text-charcoal-muted">Timezone:</span>
                <span className="font-mono text-charcoal font-medium">IST (UTC +05:30)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-charcoal-muted">Delivery Format:</span>
                <span className="font-mono text-charcoal font-medium">4K / EXR / PSD / DWG</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-charcoal-muted">Response Time:</span>
                <span className="font-mono text-charcoal font-medium">Within 24–48 Hours</span>
              </div>
            </div>
          </div>

          <div className="border border-limestone-300 p-6 rounded-[2px] bg-limestone-200/50 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-sans text-charcoal font-medium">
              <Globe size={16} className="text-terracotta" />
              <span>Direct Project Engagement</span>
            </div>
            <p className="text-body-sm text-charcoal-light leading-relaxed">
              Accepting architectural visualizations, floor plan to 3D conversions, interior render passes, and 3D prop assets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
