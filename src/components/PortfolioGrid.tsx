import React, { useState, useMemo } from 'react';
import { Camera, Video, Play, Heart, Search, MapPin, ArrowUpRight } from 'lucide-react';
import type { MediaItem, Category } from '../types';

interface PortfolioGridProps {
  mediaItems: MediaItem[];
  onSelectPhoto: (item: MediaItem) => void;
  onSelectVideo: (item: MediaItem) => void;
  onToggleLike: (id: string) => void;
}

const CATEGORIES: Category[] = [
  'All',
  'Weddings',
  'Birthday Shoots',
  'Cinematic Shoots',
  'Edits & Trailers',
  'Commercial'
];

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  mediaItems,
  onSelectPhoto,
  onSelectVideo,
  onToggleLike
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [mediaTypeFilter, setMediaTypeFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return mediaItems.filter((item) => {
      const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const typeMatch = mediaTypeFilter === 'all' || item.type === mediaTypeFilter;
      const searchLower = searchQuery.toLowerCase();
      const searchMatch =
        !searchQuery ||
        item.title.toLowerCase().includes(searchLower) ||
        item.description?.toLowerCase().includes(searchLower) ||
        item.clientName?.toLowerCase().includes(searchLower) ||
        item.gearUsed?.toLowerCase().includes(searchLower) ||
        item.exif?.location?.toLowerCase().includes(searchLower);

      return categoryMatch && typeMatch && searchMatch;
    });
  }, [mediaItems, selectedCategory, mediaTypeFilter, searchQuery]);

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#e7d9d1] relative z-10">
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#8b0101]/20 mb-10">
          <div>
            <p className="ed-label text-[#8b0101] mb-3">Curated Archive</p>
            <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02] text-[#2b0808]">
              Photo <em className="italic font-normal text-[#8b0101]">Gallery.</em>
            </h2>
          </div>

          <p className="text-[#4a2929] text-sm sm:text-base max-w-md leading-relaxed">
            Intimate wedding ceremonies, bridal portraiture, and milestone celebrations — click any frame to view in full resolution.
          </p>
        </div>

        {/* Minimal Editorial Filter Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-[#2b0808] text-[#e7d9d1] border-[#2b0808]'
                    : 'bg-transparent text-[#2b0808] border-[#8b0101]/25 hover:border-[#8b0101]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Media Type Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b0101]/60" />
              <input
                type="text"
                placeholder="Search couple, city, gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border border-[#8b0101]/25 rounded-full pl-9 pr-4 py-2 text-xs text-[#2b0808] placeholder-[#6b4b4b] focus:outline-none focus:border-[#8b0101] transition-colors"
              />
            </div>

            <div className="flex items-center p-1 rounded-full border border-[#8b0101]/25">
              <button
                type="button"
                onClick={() => setMediaTypeFilter('all')}
                className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  mediaTypeFilter === 'all' ? 'bg-[#8b0101] text-[#e7d9d1]' : 'text-[#4a2929] hover:text-[#2b0808]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setMediaTypeFilter('photo')}
                className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                  mediaTypeFilter === 'photo' ? 'bg-[#8b0101] text-[#e7d9d1]' : 'text-[#4a2929] hover:text-[#2b0808]'
                }`}
              >
                <Camera className="w-3 h-3" />
                Stills
              </button>
              <button
                type="button"
                onClick={() => setMediaTypeFilter('video')}
                className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                  mediaTypeFilter === 'video' ? 'bg-[#8b0101] text-[#e7d9d1]' : 'text-[#4a2929] hover:text-[#2b0808]'
                }`}
              >
                <Video className="w-3 h-3" />
                Films
              </button>
            </div>
          </div>
        </div>

        {/* Tight-Gutter Editorial Photo Wall */}
        {filteredItems.length === 0 ? (
          <div className="border border-[#8b0101]/20 p-16 text-center max-w-lg mx-auto my-12">
            <Search className="w-10 h-10 text-[#8b0101]/40 mx-auto mb-4" />
            <h3 className="text-2xl font-vogue text-[#2b0808] mb-2">No Frames Found</h3>
            <p className="text-[#4a2929] text-sm mb-6">
              Try clearing your search or choosing another collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setMediaTypeFilter('all');
                setSearchQuery('');
              }}
              className="ed-pill bg-[#8b0101] text-[#e7d9d1] hover:bg-[#2b0808] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => (item.type === 'video' ? onSelectVideo(item) : onSelectPhoto(item))}
                className="group relative overflow-hidden bg-[#2b0808] cursor-zoom-in"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={item.type === 'video' ? (item.thumbnailUrl || item.url) : item.url}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Video Badges */}
                  {item.type === 'video' && (
                    <>
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                        <span className="px-2.5 py-1 bg-[#2b0808]/80 backdrop-blur-sm text-[10px] uppercase font-semibold tracking-widest text-[#e7d9d1] flex items-center gap-1.5">
                          <Video className="w-3 h-3" />
                          4K Film
                        </span>
                        {item.videoDuration && (
                          <span className="px-2 py-1 bg-[#8b0101] text-[#e7d9d1] text-[10px] font-mono font-bold">
                            {item.videoDuration}
                          </span>
                        )}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-[#2b0808]/20 group-hover:bg-[#2b0808]/40 transition-colors">
                        <div className="w-14 h-14 rounded-full border border-[#e7d9d1]/80 bg-[#2b0808]/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 text-[#e7d9d1] fill-current ml-0.5" />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Editorial Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2b0808]/90 via-[#2b0808]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-5 flex flex-col justify-end">
                    <span className="ed-label text-[10px] text-[#e7d9d1]/80 mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-vogue text-xl sm:text-2xl text-[#e7d9d1] leading-tight line-clamp-1">
                      {item.title}
                    </h3>

                    <div className="mt-3 pt-3 border-t border-[#e7d9d1]/20 flex items-center justify-between text-[11px] text-[#e7d9d1]/85">
                      <span className="flex items-center gap-1 truncate max-w-[65%]">
                        {item.exif?.location ? (
                          <>
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span className="truncate">{item.exif.location}</span>
                          </>
                        ) : (
                          <span className="truncate">{item.clientName || item.gearUsed || 'Swaroop Naik Films'}</span>
                        )}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleLike(item.id);
                        }}
                        className="flex items-center gap-1 text-[#e7d9d1] hover:text-white transition-colors cursor-pointer"
                        title="Appreciate frame"
                      >
                        <Heart className="w-3.5 h-3.5 fill-[#8b0101] text-[#e7d9d1]" />
                        <span className="font-mono text-[11px]">{item.likesCount || 0}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Editorial CTA */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="ed-pill border border-[#8b0101] text-[#8b0101] hover:bg-[#8b0101] hover:text-[#e7d9d1]"
          >
            <span>Commission Your Story</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
