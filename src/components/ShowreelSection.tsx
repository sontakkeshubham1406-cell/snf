import React from 'react';
import { Play, ArrowUpRight, Film } from 'lucide-react';

interface ShowreelSectionProps {
  onOpenShowreel: () => void;
}

const FILM_REELS = [
  {
    id: 'reel-main',
    title: 'Pratik & Shruti — Wedding Film',
    duration: '12:45',
    tag: 'DCI 4K · Sony FX3',
    poster: '/media/Photos/Wedding/02.jpg',
    featured: true
  },
  {
    id: 'reel-garland',
    title: 'The Garland Exchange',
    duration: '03:20',
    tag: 'Cinematic Teaser',
    poster: '/media/Photos/Wedding/04.jpg',
    featured: false
  },
  {
    id: 'reel-joy',
    title: 'Two Souls, One Story',
    duration: '01:45',
    tag: 'Highlight Reel',
    poster: '/media/Photos/Wedding/09y.jpg',
    featured: false
  }
];

export const ShowreelSection: React.FC<ShowreelSectionProps> = ({ onOpenShowreel }) => {
  return (
    <section
      id="showreel"
      className="py-24 sm:py-32 bg-[#2b0808] text-[#e7d9d1] relative z-10 overflow-hidden"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#e7d9d1]/15 mb-14">
          <div>
            <p className="ed-label text-[#e7d9d1]/70 mb-3 flex items-center gap-2">
              <Film className="w-3.5 h-3.5 text-[#a80d0d]" />
              <span>2026 Cinema Collection</span>
            </p>
            <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02] text-[#e7d9d1]">
              Wedding <em className="italic font-normal text-[#e7d9d1]/90">Films.</em>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#e7d9d1]/75 max-w-xl leading-relaxed">
              Shot on Sony FX3 &amp; Alpha Cinema Line with prime cine glass and licensed film scores — crafted to let you relive every vow and cheer.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenShowreel}
            className="ed-pill border border-[#e7d9d1]/50 text-[#e7d9d1] hover:bg-[#e7d9d1] hover:text-[#2b0808] self-start md:self-auto cursor-pointer"
          >
            <span>Play Master Showreel</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Asymmetric Cinema Showcase Grid (1.45fr : 1fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Wide Cinema Feature */}
          <div className="lg:col-span-7">
            <article
              onClick={onOpenShowreel}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#180404] border border-[#e7d9d1]/15">
                <img
                  src={FILM_REELS[0].poster}
                  alt={FILM_REELS[0].title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2b0808]/80 via-[#2b0808]/20 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#e7d9d1]/80 bg-[#2b0808]/55 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#8b0101] group-hover:border-[#8b0101] group-hover:scale-105 transition-all duration-300">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 text-[#e7d9d1] fill-current ml-1" />
                  </div>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="ed-label text-[10px] px-3 py-1 bg-[#2b0808]/80 border border-[#e7d9d1]/20 text-[#e7d9d1]">
                    {FILM_REELS[0].tag}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-4 pt-5 border-b border-[#e7d9d1]/15 pb-4">
                <h3 className="font-vogue text-2xl sm:text-4xl text-[#e7d9d1] group-hover:italic transition-all">
                  {FILM_REELS[0].title}
                </h3>
                <span className="ed-label text-[#e7d9d1]/70 font-mono shrink-0">
                  {FILM_REELS[0].duration}
                </span>
              </div>
            </article>
          </div>

          {/* Secondary Stacked Cinema Cuts */}
          <div className="lg:col-span-5 space-y-8">
            {FILM_REELS.slice(1).map((reel) => (
              <article
                key={reel.id}
                onClick={onOpenShowreel}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#180404] border border-[#e7d9d1]/15">
                  <img
                    src={reel.poster}
                    alt={reel.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2b0808]/75 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full border border-[#e7d9d1]/75 bg-[#2b0808]/55 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#8b0101] group-hover:border-[#8b0101] transition-all">
                      <Play className="w-5 h-5 text-[#e7d9d1] fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute top-3 left-3 ed-label text-[10px] px-2.5 py-1 bg-[#2b0808]/80 text-[#e7d9d1]">
                    {reel.tag}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 pt-4 border-b border-[#e7d9d1]/15 pb-3">
                  <h3 className="font-vogue text-2xl sm:text-3xl text-[#e7d9d1] group-hover:italic transition-all">
                    {reel.title}
                  </h3>
                  <span className="ed-label text-[#e7d9d1]/70 font-mono shrink-0">
                    {reel.duration}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Technical Specs Strip */}
        <div className="mt-14 pt-8 border-t border-[#e7d9d1]/15 flex flex-wrap items-center justify-between gap-4 ed-label text-[10px] sm:text-[11px] text-[#e7d9d1]/70">
          <span>DCI 4K 60FPS Cinema Workflow</span>
          <span>·</span>
          <span>Licensed Film Soundtracks</span>
          <span>·</span>
          <span>DaVinci Resolve Studio Color Grading</span>
          <span>·</span>
          <span>DJI Mavic 3 Pro Aerial Coverage</span>
        </div>
      </div>
    </section>
  );
};
