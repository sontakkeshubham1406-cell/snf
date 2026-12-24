import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import type { ServicePackage } from '../types';

interface ServicesSectionProps {
  services: ServicePackage[];
  onSelectService: (title: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, onSelectService }) => {
  return (
    <section id="services" className="py-24 sm:py-32 bg-[#e7d9d1] relative z-10 border-t border-[#8b0101]/15">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-10 border-b border-[#8b0101]/20">
          <div>
            <p className="ed-label text-[#8b0101] mb-3">Commissions &amp; Investment</p>
            <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02] text-[#2b0808]">
              Services &amp; <em className="italic font-normal text-[#8b0101]">Rates.</em>
            </h2>
          </div>

          <p className="text-[#4a2929] text-sm sm:text-base max-w-md leading-relaxed">
            Transparent single-day and event packages for weddings, birthday milestones, and pre-wedding cinema films.
          </p>
        </div>

        {/* Clean Editorial Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((pkg, idx) => (
            <article
              key={pkg.id}
              className={`relative flex flex-col justify-between p-8 sm:p-10 transition-all duration-300 border ${
                pkg.popular
                  ? 'bg-[#2b0808] text-[#e7d9d1] border-[#2b0808] shadow-2xl'
                  : 'bg-[#e7d9d1] text-[#2b0808] border-[#8b0101]/25 hover:border-[#8b0101]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span
                    className={`ed-label text-[10px] ${
                      pkg.popular ? 'text-[#e7d9d1]/75' : 'text-[#8b0101]'
                    }`}
                  >
                    0{idx + 1} · {pkg.category}
                  </span>
                  {pkg.popular ? (
                    <span className="ed-label text-[9px] px-3 py-1 bg-[#8b0101] text-[#e7d9d1]">
                      Signature Choice
                    </span>
                  ) : (
                    <span className="ed-label text-[10px] text-[#4a2929]">{pkg.duration}</span>
                  )}
                </div>

                <h3 className="font-vogue font-normal text-3xl sm:text-4xl leading-tight mb-3">
                  {pkg.title}
                </h3>

                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-8 ${
                    pkg.popular ? 'text-[#e7d9d1]/80' : 'text-[#4a2929]'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`mb-8 pb-6 border-b ${
                    pkg.popular ? 'border-[#e7d9d1]/20' : 'border-[#8b0101]/20'
                  }`}
                >
                  <span
                    className={`ed-label text-[10px] block mb-1.5 ${
                      pkg.popular ? 'text-[#e7d9d1]/65' : 'text-[#4a2929]'
                    }`}
                  >
                    Starting Investment · {pkg.duration}
                  </span>
                  <span
                    className={`font-vogue text-4xl sm:text-5xl ${
                      pkg.popular ? 'text-[#e7d9d1]' : 'text-[#8b0101]'
                    }`}
                  >
                    {pkg.price}
                  </span>
                </div>

                {/* Deliverables */}
                <ul className="space-y-3.5 mb-10 text-xs sm:text-sm">
                  {pkg.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.popular ? 'text-[#e7d9d1]' : 'text-[#8b0101]'
                        }`}
                      />
                      <span className={pkg.popular ? 'text-[#e7d9d1]/90' : 'text-[#2b0808]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(pkg.title)}
                className={`ed-pill w-full justify-center cursor-pointer border ${
                  pkg.popular
                    ? 'bg-[#e7d9d1] text-[#2b0808] border-[#e7d9d1] hover:bg-[#8b0101] hover:text-[#e7d9d1] hover:border-[#8b0101]'
                    : 'bg-transparent text-[#2b0808] border-[#8b0101]/50 hover:bg-[#8b0101] hover:text-[#e7d9d1] hover:border-[#8b0101]'
                }`}
              >
                <span>Reserve This Package</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
