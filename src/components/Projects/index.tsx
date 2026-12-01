import React from 'react';
import { ChapterOne } from './ChapterOne';
import { ChapterTwo } from './ChapterTwo';
import { ChapterThree } from './ChapterThree';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-[120px] lg:py-[160px] px-5 sm:px-8 lg:px-[60px] max-w-[1320px] mx-auto border-t border-limestone-300 space-y-28 lg:space-y-36"
    >
      {/* Global Section Intro */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-limestone-300 gap-6">
        <div>
          <span className="text-label text-terracotta font-medium tracking-wider block mb-2">
            Selected Works Archive
          </span>
          <h2 className="text-display-l font-normal text-charcoal tracking-tight uppercase">
            PROJECT CHAPTERS
          </h2>
        </div>
        <p className="text-body text-charcoal-light max-w-[440px]">
          Curated case studies across interior architecture, AutoCAD plan realization, and spatial prop modeling.
        </p>
      </div>

      {/* Chapter 01: Before / After Studies */}
      <ChapterOne />

      {/* Chapter 02: Floor Plan to 3D */}
      <ChapterTwo />

      {/* Chapter 03: Miscellaneous */}
      <ChapterThree />
    </section>
  );
};
