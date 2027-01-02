import React, { useState, useRef } from 'react';
import { ArrowUpRight, RotateCw, X, Maximize2 } from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';

interface FlippableProjectCardProps {
  item: PortfolioItem;
  onInspectModal?: (item: PortfolioItem) => void;
  imageAspectClass?: string;
  variant?: 'standard' | 'hero' | 'compact';
  className?: string;
}

export const FlippableProjectCard: React.FC<FlippableProjectCardProps> = ({
  item,
  onInspectModal,
  imageAspectClass,
  variant = 'standard',
  className = '',
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const frontBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const aspect = imageAspectClass || item.aspectRatioClass || 'aspect-[4/3]';
  const isCompact = variant === 'compact';
  const isHero = variant === 'hero';

  const handleFlipToBack = () => {
    setIsFlipped(true);
    setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 150);
  };

  const handleFlipToFront = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsFlipped(false);
    setTimeout(() => {
      frontBtnRef.current?.focus();
    }, 150);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && isFlipped) {
      e.stopPropagation();
      handleFlipToFront();
    }
  };

  return (
    <article
      className={`flip-card-perspective group self-start h-fit ${className}`}
      onKeyDown={handleKeyDown}
    >
      <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        {/* FRONT FACE — Apple Liquid Glass */}
        <div
          aria-hidden={isFlipped}
          className={`flip-card-face flip-card-front ${isFlipped ? 'pointer-events-none select-none' : ''}`}
        >
          <button
            ref={frontBtnRef}
            type="button"
            tabIndex={isFlipped ? -1 : 0}
            aria-expanded={isFlipped}
            aria-label={`Flip ${item.title} card to read project details`}
            onClick={handleFlipToBack}
            className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone rounded-[24px] block"
          >
            <div
              className={`liquid-glass liquid-glass-interactive rounded-[24px] flex flex-col ${
                isHero ? 'p-4 sm:p-6' : 'p-3.5'
              }`}
            >
              <div>
                {/* Image Frame */}
                <div
                  className={`${aspect} overflow-hidden bg-charcoal/40 rounded-[16px] border border-limestone/20 relative ${
                    isHero ? 'mb-6' : isCompact ? 'mb-3.5' : 'mb-4'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span
                    className={`absolute liquid-glass-pill text-limestone font-mono rounded-full ${
                      isHero
                        ? 'top-4 left-4 text-xs px-3.5 py-1'
                        : isCompact
                          ? 'top-2.5 left-2.5 text-[10px] px-2.5 py-0.5'
                          : 'top-3 left-3 text-[11px] px-2.5 py-0.5'
                    }`}
                  >
                    {isHero ? `${item.itemNumber} // FEATURED COMMISSION` : item.itemNumber}
                  </span>

                  {/* Subtle Liquid Glass Flip Prompt Pill */}
                  <span className="absolute bottom-3 right-3 liquid-glass-pill text-limestone text-[10px] font-sans font-medium uppercase tracking-wider px-3 py-1.5 rounded-full inline-flex items-center space-x-1.5">
                    <RotateCw size={11} className="text-terracotta-subtle" aria-hidden="true" />
                    <span>Flip Card</span>
                  </span>
                </div>

                {/* Front Metadata Layout */}
                {isHero ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline px-1">
                    <div className="lg:col-span-7">
                      <div className="flex items-center space-x-3 text-xs text-limestone-200 mb-2">
                        <span className="text-label text-terracotta-subtle">{item.category}</span>
                        <span>•</span>
                        <span className="font-mono">{item.year}</span>
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl font-bold text-limestone tracking-tight group-hover:text-terracotta-subtle transition-colors duration-200 flex items-center">
                        <span>{item.title}</span>
                        <ArrowUpRight
                          size={20}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta-subtle ml-2"
                          aria-hidden="true"
                        />
                      </h3>
                    </div>
                    <div className="lg:col-span-5 space-y-2">
                      <p className="text-body text-limestone-200 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="text-xs font-sans text-limestone-200">
                        {item.role}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="px-1 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-limestone-200">
                      <span
                        className={`text-label text-terracotta-subtle ${isCompact ? 'text-[11px]' : ''}`}
                      >
                        {item.category}
                      </span>
                      <span className={`font-mono ${isCompact ? 'text-[11px]' : ''}`}>
                        {item.year}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold text-limestone tracking-tight group-hover:text-terracotta-subtle transition-colors duration-200 flex items-start justify-between ${
                        isCompact ? 'text-base' : 'text-xl lg:text-2xl'
                      }`}
                    >
                      <span className={isCompact ? 'line-clamp-2' : ''}>{item.title}</span>
                      <ArrowUpRight
                        size={isCompact ? 14 : 18}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terracotta-subtle shrink-0 ml-1 mt-0.5"
                        aria-hidden="true"
                      />
                    </h3>
                    <p
                      className={`text-body-sm text-limestone-200 leading-relaxed pt-1 ${
                        isCompact ? 'text-xs line-clamp-2' : 'line-clamp-2'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                )}
              </div>

              {!isHero && (
                <div
                  className={`px-1 pt-3 mt-3 border-t border-limestone/15 font-sans text-limestone-200 flex items-center justify-between ${
                    isCompact ? 'text-[11px]' : 'text-xs'
                  }`}
                >
                  <span>{item.role}</span>
                </div>
              )}
            </div>
          </button>
        </div>

        {/* BACK FACE — Apple Liquid Glass */}
        <div
          aria-hidden={!isFlipped}
          className={`flip-card-face flip-card-back ${
            isFlipped ? 'pointer-events-auto' : 'pointer-events-none select-none'
          }`}
        >
          <div
            className={`liquid-glass text-limestone rounded-[24px] w-full h-full flex flex-col justify-between overflow-y-auto ${
              isHero ? 'p-6 sm:p-8 lg:p-10' : isCompact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
            }`}
          >
          {/* Back Header with Close Option */}
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-limestone/20">
            <div>
              <span className="text-label text-terracotta-subtle font-medium block">
                {item.itemNumber} // {item.category}
              </span>
              <span className="font-mono text-xs text-limestone-200 mt-0.5 block">
                Year: {item.year}
              </span>
            </div>

            {/* Explicit Close Option on Card Back (44x44px touch target) */}
            <button
              ref={closeBtnRef}
              type="button"
              tabIndex={isFlipped ? 0 : -1}
              onClick={handleFlipToFront}
              aria-label={`Close ${item.title} details and return to card front`}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 gap-1.5 liquid-glass-btn text-limestone rounded-full text-xs font-sans font-medium uppercase tracking-wider shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
            >
              <X size={15} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          {/* Full Readable Card Back Details */}
          <div className="my-auto py-4">
            {isHero ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-5 aspect-[16/10] overflow-hidden rounded-[14px] border border-limestone/20 bg-charcoal/40">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="font-display font-bold text-limestone tracking-tight text-2xl lg:text-3xl">
                    {item.title}
                  </h4>
                  <p className="font-sans text-limestone-200 leading-relaxed text-sm sm:text-base">
                    {item.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-limestone/15 text-xs font-sans">
                    <div>
                      <span className="text-label text-terracotta-subtle block mb-0.5">
                        Role &amp; Tools
                      </span>
                      <span className="text-limestone font-medium">{item.role}</span>
                    </div>
                    <div>
                      <span className="text-label text-terracotta-subtle block mb-0.5">
                        Category
                      </span>
                      <span className="text-limestone font-medium">{item.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h4
                  className={`font-display font-bold text-limestone tracking-tight ${
                    isCompact ? 'text-lg' : 'text-xl lg:text-2xl'
                  }`}
                >
                  {item.title}
                </h4>

                <p
                  className={`font-sans text-limestone-200 leading-relaxed ${
                    isCompact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                  }`}
                >
                  {item.description}
                </p>

                <div className="pt-2 space-y-2 text-xs font-sans">
                  <div>
                    <span className="text-label text-terracotta-subtle block mb-0.5">
                      Role &amp; Tools
                    </span>
                    <span className="text-limestone font-medium">{item.role}</span>
                  </div>

                  {item.isMockImage && (
                    <div className="pt-2 text-[11px] text-limestone-200 border-t border-limestone/15">
                      Visual status: Temporary abstract placeholder (Tile {item.itemNumber}). Ready for Aniket’s high-resolution render.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Back Footer Actions */}
          <div className="pt-4 mt-4 border-t border-limestone/20 flex flex-wrap items-center justify-between gap-2">
            {onInspectModal && (
              <button
                type="button"
                tabIndex={isFlipped ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  onInspectModal(item);
                }}
                className="inline-flex items-center space-x-1.5 min-h-[44px] px-4 liquid-glass-accent text-limestone rounded-full text-xs font-sans font-medium uppercase tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-limestone"
              >
                <Maximize2 size={13} aria-hidden="true" />
                <span>Inspect Visual</span>
              </button>
            )}

            {item.href && (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isFlipped ? 0 : -1}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center space-x-1 min-h-[44px] px-3 text-xs font-sans uppercase tracking-wider text-terracotta-subtle hover:text-limestone transition-colors duration-200"
              >
                <span>Case Study</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
          </div>
        </div>
      </div>
    </article>
  );
};
