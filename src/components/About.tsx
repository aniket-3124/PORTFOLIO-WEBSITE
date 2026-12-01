import React from 'react';
import { Award, GraduationCap, MapPin, Download } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300"
    >
      {/* Chapter Marker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b border-limestone-300 gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-label text-terracotta font-medium tracking-wider">
              06 // BIOGRAPHY & BACKGROUND
            </span>
            <span className="w-8 h-[1px] bg-limestone-300" aria-hidden="true" />
            <span className="text-label text-charcoal-muted uppercase">
              About Aniket Gupta
            </span>
          </div>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            DESIGNER PROFILE & CREDENTIALS
          </h2>
        </div>
        <div className="text-body-sm text-charcoal-muted max-w-[420px]">
          Interior Designer and 3D Visualizer dedicated to transforming spatial concepts into functional, atmosphere-driven photorealistic spaces.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (Columns 1-7): Biography & Education */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-normal text-charcoal">
              A problem-solving approach to spatial visualization
            </h3>
            <p className="text-body-lg text-charcoal-light font-normal leading-relaxed">
              Based in Kolkata, India, I specialize in understanding client requirements, developing design concepts, and translating them into realistic 3D visualizations. My approach balances functionality, spatial planning, aesthetics, materials, lighting, and practicality.
            </p>
            <p className="text-body text-charcoal-muted font-normal leading-relaxed">
              I believe in a collaborative design process, working closely with architects, studios, and private clients throughout concept development, visualization, revisions, and final delivery to ensure outcomes align with the architectural vision.
            </p>
          </div>

          {/* Education & Qualifications Directly from CV */}
          <div className="pt-6 border-t border-limestone-300 space-y-6">
            <span className="text-label text-charcoal-muted block">
              Qualifications & Academic Background
            </span>

            {/* Jadavpur Univ */}
            <div className="border border-limestone-300 bg-limestone-100 p-5 rounded-[2px] space-y-1.5">
              <div className="flex items-center justify-between text-xs text-charcoal-muted font-mono">
                <span>DIPLOMA 2026</span>
                <span>KOLKATA, INDIA</span>
              </div>
              <div className="flex items-start space-x-3 pt-1">
                <Award size={18} className="text-terracotta shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-base font-normal text-charcoal">
                    Diploma in Multimedia & Animation with GenAI
                  </h4>
                  <p className="text-xs text-charcoal-muted">
                    Jadavpur University
                  </p>
                </div>
              </div>
            </div>

            {/* B.Com */}
            <div className="border border-limestone-300 bg-limestone-100 p-5 rounded-[2px] space-y-1.5">
              <div className="flex items-center justify-between text-xs text-charcoal-muted font-mono">
                <span>2022 – 2025</span>
                <span>UNDERGRADUATE</span>
              </div>
              <div className="flex items-start space-x-3 pt-1">
                <GraduationCap size={18} className="text-charcoal-muted shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-base font-normal text-charcoal">
                    Bachelor of Commerce (B.Com)
                  </h4>
                  <p className="text-xs text-charcoal-muted">
                    Prafulla Chandra College
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="pt-4 border-t border-limestone-300 flex flex-wrap gap-4 text-xs font-sans">
            <div className="text-charcoal-muted">Verified Working Languages:</div>
            <span className="font-medium text-charcoal">English (Moderate)</span>
            <span>•</span>
            <span className="font-medium text-charcoal">Hindi (Fluent)</span>
            <span>•</span>
            <span className="font-medium text-charcoal">Bengali (Fluent)</span>
          </div>
        </div>

        {/* Right Column (Columns 8-12): Portrait Container & CV Download */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-limestone-300 p-3 bg-limestone-100 rounded-[2px]">
            <div className="aspect-[4/5] overflow-hidden bg-limestone-200 rounded-[2px] relative">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                alt="Portrait placeholder for Aniket Gupta"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-charcoal/90 text-limestone text-[11px] font-sans p-2 rounded-[2px]">
                <strong>Portrait Placeholder:</strong> To be replaced with Aniket’s studio photograph.
              </div>
            </div>
            <div className="mt-3 px-1 flex items-center justify-between text-xs text-charcoal-muted">
              <span className="font-display font-medium text-charcoal">ANIKET GUPTA</span>
              <span className="flex items-center space-x-1">
                <MapPin size={12} className="text-terracotta" />
                <span>Kolkata, West Bengal, India</span>
              </span>
            </div>
          </div>

          {/* Curriculum Vitae Download - Labeled as Draft Template */}
          <div className="p-4 border border-limestone-300 bg-limestone-100 rounded-[2px] flex items-center justify-between">
            <div>
              <span className="text-label text-charcoal font-medium block">
                Curriculum Vitae (Source Template)
              </span>
              <span className="text-xs text-charcoal-muted">
                Aniket_CV_Template.docx • Draft format
              </span>
            </div>
            <a
              href="/Aniket_CV_Template.docx"
              download
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-charcoal text-limestone text-xs font-sans uppercase tracking-wider rounded-[2px] hover:bg-terracotta transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
              title="Download source CV template"
            >
              <Download size={13} />
              <span>Download Draft</span>
            </a>
          </div>
          <p className="text-[11px] text-charcoal-muted font-sans px-1">
            Note: Source document is marked as template in workspace. Approved final CV will replace this download upon official sign-off.
          </p>
        </div>
      </div>
    </section>
  );
};
