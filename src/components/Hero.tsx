import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import type { SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
  onOpenShowreel: () => void;
  onOpenBookingModal: () => void;
}

const HERO_FRAMES = [
  {
    src: '/media/Photos/Wedding/02.jpg',
    position: 'center 25%',
    alt: 'Swaroop Naik Films candid wedding ceremony'
  },
  {
    src: '/media/Photos/Wedding/03.jpg',
    position: 'center 20%',
    alt: 'Royal bridal fine art portrait by Swaroop Naik Films'
  },
  {
    src: '/media/Photos/Wedding/09y.jpg',
    position: 'center 30%',
    alt: 'Joyous wedding celebration captured by Swaroop Naik Films'
  }
];

export const Hero: React.FC<HeroProps> = ({ settings, onOpenShowreel, onOpenBookingModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      aria-label={`${settings.brandName} Cinema Showcase`}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#2b0808] text-[#e7d9d1] flex flex-col justify-end"
    >
      {/* Full-Bleed Crossfading Editorial Backdrop */}
      <div className="absolute inset-0 z-0">
        {HERO_FRAMES.map((frame, index) => (
          <div
            key={frame.src}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={frame.src}
              alt={frame.alt}
              style={{ objectPosition: frame.position }}
              className={`w-full h-full object-cover ${
                index === activeIndex ? 'animate-ken-burns' : 'scale-100'
              }`}
            />
          </div>
        ))}

        {/* Editorial Cinema Vignette (Preserving Theme's Deep Maroon #2b0808) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(43,8,8,0.62) 0%, rgba(43,8,8,0.16) 34%, rgba(43,8,8,0.28) 54%, rgba(43,8,8,0.78) 100%)'
          }}
        />
      </div>

      {/* Centered Editorial Headline */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-28 sm:pb-32 pt-36 text-center">
        <p className="ed-label text-[#e7d9d1]/85 mb-4 sm:mb-5">
          {settings.brandName} · Fine Art Photography &amp; Cinema
        </p>

        <h1 className="font-vogue font-normal text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] leading-[0.98] tracking-[-0.03em] text-[#e7d9d1] max-w-5xl mx-auto">
          Stories framed{' '}
          <em className="italic font-normal text-[#e7d9d1]">in timeless light.</em>
        </h1>

        <p className="mt-6 text-xs sm:text-sm md:text-base text-[#e7d9d1]/85 max-w-xl mx-auto leading-relaxed font-normal">
          {settings.heroSubheading}
        </p>

        {/* Subtle Dual Editorial Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenBookingModal}
            className="ed-pill bg-[#e7d9d1] text-[#2b0808] hover:bg-[#8b0101] hover:text-[#e7d9d1] border border-[#e7d9d1] hover:border-[#8b0101] shadow-xl cursor-pointer"
          >
            <span>Book Your Date</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenShowreel}
            className="ed-pill border border-[#e7d9d1]/60 text-[#e7d9d1] hover:bg-[#e7d9d1]/15 backdrop-blur-sm cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Watch Cinema Reel</span>
          </button>
        </div>
      </div>

      {/* Bottom 3-Column Editorial Controls Bar */}
      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 pb-7 sm:pb-9 flex items-center justify-between text-[#e7d9d1]">
        <span className="ed-label text-[10px] sm:text-[11px] opacity-85">
          Shriwardhan · Mumbai · Kokan
        </span>

        <a
          href="#welcome"
          className="hidden sm:flex flex-col items-center gap-2 ed-label text-[10px] opacity-80 hover:opacity-100 transition-opacity"
        >
          <span>Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>

        <div className="flex items-center gap-5">
          <a
            href="#showreel"
            className="ed-label text-[10px] sm:text-[11px] opacity-85 hover:opacity-100 transition-opacity"
          >
            Films ↓
          </a>
          <div className="hidden md:flex items-center gap-1.5">
            {HERO_FRAMES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show hero frame ${idx + 1}`}
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === activeIndex ? 'w-7 bg-[#e7d9d1]' : 'w-2 bg-[#e7d9d1]/35 hover:bg-[#e7d9d1]/65'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Bottom Hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8b0101]/50 z-10" />
    </section>
  );
};
