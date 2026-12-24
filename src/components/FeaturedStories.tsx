import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { MediaItem } from '../types';

interface FeaturedStoriesProps {
  mediaItems: MediaItem[];
  onSelectPhoto: (item: MediaItem) => void;
}

interface StorySlide {
  id: string;
  label: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  objectPosition: string;
  linkedMediaId?: string;
}

const CURATED_STORIES: StorySlide[] = [
  {
    id: 'story-1',
    label: 'Wedding · Mumbai',
    title: 'Pratik & Shruti',
    excerpt:
      'From the quiet anticipation before the varmala to the radiant joy of the sacred vows — an intimate celebration told in rich natural light and unhurried frames.',
    imageUrl: '/media/Photos/Wedding/02.jpg',
    objectPosition: 'center 25%',
    linkedMediaId: 'w-1'
  },
  {
    id: 'story-2',
    label: 'Bridal Portrait · Shriwardhan',
    title: 'Royal Bridal Elegance',
    excerpt:
      'Soft coastal light, heirloom silks, and a calm moment right before the music begins. Fine-art portraiture crafted on Sony cinema prime glass.',
    imageUrl: '/media/Photos/Wedding/03.jpg',
    objectPosition: 'center 18%',
    linkedMediaId: 'w-2'
  },
  {
    id: 'story-3',
    label: 'Milestone · First Birthday',
    title: 'Aarav’s First Year',
    excerpt:
      'Tiny footsteps, bright smiles, and a room full of proud applause. Capturing childhood milestones with the same cinematic warmth we bring to luxury weddings.',
    imageUrl: '/media/Photos/Birthday Shoots/001.JPG',
    objectPosition: 'center 25%',
    linkedMediaId: 'b-1'
  }
];

export const FeaturedStories: React.FC<FeaturedStoriesProps> = ({ mediaItems, onSelectPhoto }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const current = CURATED_STORIES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? CURATED_STORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === CURATED_STORIES.length - 1 ? 0 : prev + 1));
  };

  const handleOpenStory = () => {
    const matched =
      mediaItems.find((m) => m.id === current.linkedMediaId) ||
      mediaItems.find((m) => m.type === 'photo');
    if (matched) {
      onSelectPhoto(matched);
    }
  };

  return (
    <section
      id="stories"
      className="py-24 sm:py-32 bg-[#dfcfc6]/60 border-y border-[#8b0101]/15 relative z-10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Split Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <p className="ed-label text-[#8b0101] mb-3">Selected Chapters</p>
            <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02] text-[#2b0808]">
              Featured <em className="italic font-normal text-[#8b0101]">stories.</em>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4a2929] max-w-xl leading-relaxed">
              A glance across the mandap, a garland lifted high, a room full of applause. Step inside each celebration one frame at a time.
            </p>
          </div>

          <a
            href="#portfolio"
            className="ed-pill border border-[#8b0101]/40 text-[#2b0808] hover:bg-[#8b0101] hover:text-[#e7d9d1] hover:border-[#8b0101] self-start md:self-auto"
          >
            <span>View Full Gallery</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 2-Column Editorial Story Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Image */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={handleOpenStory}
              className="group relative block w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-[#2b0808] text-left cursor-zoom-in"
              aria-label={`View ${current.title} story`}
            >
              <img
                key={current.id}
                src={current.imageUrl}
                alt={current.title}
                style={{ objectPosition: current.objectPosition }}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b0808]/35 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
            </button>
          </div>

          {/* Right Editorial Copy & Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <span className="ed-label text-[#8b0101] block">{current.label}</span>
              <h3 className="font-vogue font-normal text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.04] text-[#2b0808]">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4a2929] leading-[1.8]">
                {current.excerpt}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleOpenStory}
                  className="ed-pill border border-[#2b0808] text-[#2b0808] hover:bg-[#2b0808] hover:text-[#e7d9d1] cursor-pointer"
                >
                  <span>View The Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Minimal Slider Controls (← → 01 / 03) */}
            <div className="flex items-center justify-between pt-8 border-t border-[#8b0101]/20">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous story"
                  className="w-12 h-12 rounded-full border border-[#8b0101]/35 text-[#2b0808] hover:bg-[#8b0101] hover:text-[#e7d9d1] hover:border-[#8b0101] flex items-center justify-center transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next story"
                  className="w-12 h-12 rounded-full border border-[#8b0101]/35 text-[#2b0808] hover:bg-[#8b0101] hover:text-[#e7d9d1] hover:border-[#8b0101] flex items-center justify-center transition-all cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <span className="ed-label text-[#4a2929] font-mono">
                {String(activeSlide + 1).padStart(2, '0')} / {String(CURATED_STORIES.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
