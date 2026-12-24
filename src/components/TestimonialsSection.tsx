import React from 'react';
import { Star } from 'lucide-react';
import type { Testimonial } from '../types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  return (
    <section className="py-24 sm:py-32 bg-[#e7d9d1] relative z-10 border-t border-[#8b0101]/15">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <p className="ed-label text-[#8b0101] mb-3">Google Verified · 5.0 Rated</p>
          <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02] text-[#2b0808]">
            Kind <em className="italic font-normal text-[#8b0101]">Words.</em>
          </h2>
        </div>

        {/* Editorial Quote Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="border-t border-[#8b0101]/30 pt-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#8b0101] mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <blockquote className="font-serif-luxury italic text-xl sm:text-2xl text-[#2b0808] leading-[1.55] mb-8">
                  “{t.quote}”
                </blockquote>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-[#8b0101]/15">
                <img
                  src={t.avatarUrl}
                  alt={t.clientName}
                  className="w-12 h-12 rounded-full object-cover object-top border border-[#8b0101]/30"
                />
                <div>
                  <h4 className="font-vogue text-lg text-[#2b0808] leading-tight">
                    {t.clientName}
                  </h4>
                  <span className="text-xs text-[#4a2929] block mt-0.5">{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
