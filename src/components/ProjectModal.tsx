import React, { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ item, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [item]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (item?.images && item.images.length > 1) {
        if (e.key === 'ArrowLeft') {
          setActiveSlide((prev) => (prev - 1 + item.images!.length) % item.images!.length);
        } else if (e.key === 'ArrowRight') {
          setActiveSlide((prev) => (prev + 1) % item.images!.length);
        }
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

  const slides =
    item.images && item.images.length > 0
      ? item.images
      : [{ src: item.image, alt: item.alt }];
  const hasCarousel = slides.length > 1;
  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/55 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto liquid-glass text-limestone rounded-[28px] p-6 sm:p-8 lg:p-10 focus:outline-none"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 w-11 h-11 rounded-full liquid-glass-btn flex items-center justify-center text-limestone focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
        >
          <X size={20} />
        </button>

        {/* Modal Header Metadata */}
        <div className="flex items-center space-x-3 text-label text-terracotta-subtle font-medium mb-3">
          <span>{item.itemNumber} // {item.category.toUpperCase()}</span>
          <span>•</span>
          <span className="font-mono text-limestone-200">{item.year}</span>
        </div>

        <h3 id="modal-title" className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-limestone tracking-tight pr-12 mb-6">
          {item.title}
        </h3>

        {/* Image / Carousel Container */}
        <div className="relative aspect-[16/10] overflow-hidden bg-charcoal/40 rounded-[18px] border border-limestone/20 mb-6">
          <img
            src={currentSlide.src}
            alt={currentSlide.alt}
            className="w-full h-full object-cover"
          />

          {hasCarousel && (
            <>
              <span className="absolute top-3 left-3 liquid-glass-pill text-limestone text-xs font-mono px-3 py-1 rounded-full">
                {currentSlide.label ? `${currentSlide.label} • ` : ''}
                {activeSlide + 1} / {slides.length}
              </span>

              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full liquid-glass-btn text-limestone flex items-center justify-center"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full liquid-glass-btn text-limestone flex items-center justify-center"
              >
                <ChevronRight size={20} />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center space-x-2 liquid-glass-pill px-3 py-1.5 rounded-full">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      idx === activeSlide
                        ? 'w-5 bg-terracotta-subtle'
                        : 'w-2 bg-limestone/45 hover:bg-limestone/80'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {item.isMockImage && (
            <div className="absolute bottom-3 left-3 right-3 liquid-glass-pill text-limestone p-2.5 rounded-[12px] text-xs font-sans flex items-center space-x-2">
              <AlertCircle size={15} className="text-terracotta-subtle shrink-0" />
              <span>
                <strong>Temporary Mock Visual:</strong> Extracted from 4×4 contact sheet tile {item.itemNumber}. Ready to replace with Aniket's high-resolution project render.
              </span>
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-limestone/20">
          <div className="md:col-span-8 space-y-4">
            <span className="text-label text-limestone-200 block">Project Scope & Description</span>
            <p className="text-body text-limestone-200 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4 text-xs font-sans">
            <div>
              <span className="text-label text-limestone-200 block mb-1">Role / Discipline</span>
              <span className="font-medium text-limestone">{item.role}</span>
            </div>
            <div>
              <span className="text-label text-limestone-200 block mb-1">Project Year</span>
              <span className="font-mono text-limestone">{item.year}</span>
            </div>
            <div>
              <span className="text-label text-limestone-200 block mb-1">Status</span>
              <span className="text-limestone-200">Cataloged Work {item.itemNumber}</span>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-8 pt-6 border-t border-limestone/20 flex items-center justify-between gap-4">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-wider text-terracotta-subtle hover:text-limestone font-medium transition-colors"
          >
            <span>Inquire about similar work</span>
            <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-sans uppercase tracking-wider text-limestone py-2.5 px-5 liquid-glass-btn rounded-full"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
