import React, { useState, useRef, useCallback } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  altText: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'RAW CLAY / WIREFRAME',
  afterLabel = 'FINAL CORONA RENDER',
  altText,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      handleMove(e.touches[0].clientX);
    },
    [handleMove]
  );

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={`Interactive before and after comparison for ${altText}`}
      className="relative w-full aspect-[16/9] overflow-hidden select-none border border-limestone-300 rounded-[2px] bg-limestone-200 cursor-ew-resize"
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
    >
      {/* Background (After / Final Render) Image */}
      <img
        src={afterImage}
        alt={`${altText} — ${afterLabel}`}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        loading="lazy"
      />

      {/* Foreground (Before / Clay) Image - Clipped */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={`${altText} — ${beforeLabel}`}
          className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
          style={{
            width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
          }}
          loading="lazy"
        />
      </div>

      {/* Vertical Comparison Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-charcoal pointer-events-none z-20"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        {/* 44px Circular Draggable Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparison slider handle"
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={handleKeyDown}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-limestone border-2 border-charcoal flex items-center justify-center shadow-none cursor-grab active:cursor-grabbing pointer-events-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
        >
          <div className="flex items-center space-x-1 text-charcoal">
            <svg
              className="w-3.5 h-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
            <svg
              className="w-3.5 h-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Editorial Floating Badges */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none bg-charcoal/90 text-limestone text-[11px] font-sans font-medium px-3 py-1.5 rounded-[2px] tracking-wider uppercase">
        {beforeLabel}
      </div>
      <div className="absolute top-4 right-4 z-10 pointer-events-none bg-limestone/95 text-charcoal border border-limestone-300 text-[11px] font-sans font-medium px-3 py-1.5 rounded-[2px] tracking-wider uppercase">
        {afterLabel}
      </div>
    </div>
  );
};
