import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, AlertCircle } from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ item, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-charcoal/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-limestone border border-limestone-300 rounded-[2px] p-6 sm:p-8 lg:p-10 shadow-2xl focus:outline-none"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 w-11 h-11 rounded-[2px] border border-limestone-300 bg-limestone-100 flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-limestone transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
        >
          <X size={20} />
        </button>

        {/* Modal Header Metadata */}
        <div className="flex items-center space-x-3 text-label text-terracotta font-medium mb-3">
          <span>{item.itemNumber} // {item.category.toUpperCase()}</span>
          <span>•</span>
          <span className="font-mono text-charcoal-muted">{item.year}</span>
        </div>

        <h3 id="modal-title" className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-charcoal tracking-tight pr-12 mb-6">
          {item.title}
        </h3>

        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden bg-limestone-200 rounded-[2px] border border-limestone-300 mb-6">
          <img
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover"
          />

          {item.isMockImage && (
            <div className="absolute bottom-3 left-3 right-3 bg-charcoal/90 text-limestone p-2.5 rounded-[2px] text-xs font-sans flex items-center space-x-2">
              <AlertCircle size={15} className="text-terracotta shrink-0" />
              <span>
                <strong>Temporary Mock Visual:</strong> Extracted from 4×4 contact sheet tile {item.itemNumber}. Ready to replace with Aniket's high-resolution project render.
              </span>
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-limestone-300">
          <div className="md:col-span-8 space-y-4">
            <span className="text-label text-charcoal-muted block">Project Scope & Placeholder Description</span>
            <p className="text-body text-charcoal-light leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4 text-xs font-sans">
            <div>
              <span className="text-label text-charcoal-muted block mb-1">Role / Discipline</span>
              <span className="font-medium text-charcoal">{item.role}</span>
            </div>
            <div>
              <span className="text-label text-charcoal-muted block mb-1">Project Year</span>
              <span className="font-mono text-charcoal">{item.year}</span>
            </div>
            <div>
              <span className="text-label text-charcoal-muted block mb-1">Status</span>
              <span className="text-charcoal-light">Temporary Reference Tile {item.itemNumber}</span>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-8 pt-6 border-t border-limestone-300 flex items-center justify-between">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-wider text-terracotta hover:text-terracotta-hover font-medium"
          >
            <span>Inquire about similar work</span>
            <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-sans uppercase tracking-wider text-charcoal-muted hover:text-charcoal py-2 px-4 border border-limestone-300 rounded-[2px]"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
