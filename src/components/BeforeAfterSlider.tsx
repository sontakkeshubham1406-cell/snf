import React, { useState, useRef, useCallback } from 'react';
import { SlidersHorizontal } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section
      id="color-grading"
      className="py-24 sm:py-32 bg-[#e7d9d1] relative z-10 border-t border-[#8b0101]/15"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="ed-label text-[#8b0101] mb-3">Post-Production Craft</p>
          <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02] text-[#2b0808] mb-5">
            The Art of <em className="italic font-normal text-[#8b0101]">Color.</em>
          </h2>
          <p className="text-[#4a2929] text-sm sm:text-base leading-relaxed">
            Drag horizontally to compare our flat RAW camera capture with our signature DaVinci Resolve color grade and fine-art skin retouching.
          </p>
        </div>

        {/* Sleek Editorial Comparison Frame */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#8b0101]/25 select-none cursor-ew-resize shadow-2xl"
          >
            {/* Master Color Graded Image */}
            <img
              src="/media/Photos/Wedding/03.jpg"
              alt="Color Graded Master Stills"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute top-4 right-4 px-3.5 py-1.5 bg-[#8b0101] text-[#e7d9d1] ed-label text-[10px]">
              Master Color Graded
            </div>

            {/* RAW Flat Profile Image */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src="/media/Photos/Wedding/03.jpg"
                alt="RAW Unedited Flat Profile"
                className="absolute inset-0 w-full h-full object-cover object-top filter contrast-75 brightness-90 grayscale-[50%]"
              />
              <div className="absolute top-4 left-4 px-3.5 py-1.5 bg-[#2b0808]/90 text-[#e7d9d1] border border-[#e7d9d1]/25 ed-label text-[10px]">
                RAW Flat S-Log
              </div>
            </div>

            {/* Minimal Hairline Divider & Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#e7d9d1] cursor-ew-resize shadow-[0_0_16px_rgba(43,8,8,0.6)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#8b0101] border-2 border-[#e7d9d1] shadow-xl flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4 text-[#e7d9d1]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between ed-label text-[10px] text-[#4a2929] mt-4 px-1">
            <span>← RAW Camera Flat</span>
            <span>Master DaVinci Grade →</span>
          </div>
        </div>
      </div>
    </section>
  );
};
