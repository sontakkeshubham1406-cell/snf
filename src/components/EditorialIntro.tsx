import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SiteSettings } from '../types';

interface EditorialIntroProps {
  settings: SiteSettings;
}

export const EditorialIntro: React.FC<EditorialIntroProps> = ({ settings }) => {
  return (
    <section
      id="welcome"
      className="py-24 sm:py-32 lg:py-36 bg-[#e7d9d1] text-[#2b0808] relative z-10"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="ed-label text-[#8b0101] mb-4">
          {settings.tagline}
        </p>

        <h2 className="font-vogue font-normal text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.05] text-[#2b0808]">
          Swaroop Naik Films{' '}
          <span
            lang="mr"
            className="block sm:inline font-serif-luxury italic text-2xl sm:text-4xl lg:text-5xl text-[#8b0101]/90 mt-2 sm:mt-0 sm:ml-2"
          >
            स्वरूप नाईक फिल्म्स
          </span>
        </h2>

        <div className="mt-10 space-y-5 text-base sm:text-lg text-[#4a2929] leading-[1.8] max-w-2xl mx-auto font-normal">
          <p>
            Years from now, you will open your wedding album and smile at fleeting glances you never knew were caught on camera.
          </p>
          <p>
            A quiet blessing before the pheras. A burst of laughter under a shower of petals. The warmth of family gathered in celebration.
          </p>
          <p>
            Led by <span className="text-[#2b0808] font-semibold">{settings.photographerName}</span> across Shriwardhan, Mumbai &amp; Kokan, we craft unscripted photography and 4K cinema films built to outlive trends.
          </p>
        </div>

        {/* Hairline Editorial Links */}
        <div className="mt-11 flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-[#2b0808]">
          <a href="#about" className="ed-line-link hover:text-[#8b0101]">
            <span>Meet Swaroop</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a href="#services" className="ed-line-link hover:text-[#8b0101]">
            <span>Explore Packages</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a href="#proofing" className="ed-line-link hover:text-[#8b0101]">
            <span>Client Proofing</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Minimal Editorial Metrics Strip */}
        <div className="mt-16 pt-10 border-t border-[#8b0101]/20 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
          <div>
            <span className="block font-vogue text-3xl sm:text-4xl text-[#8b0101]">100+</span>
            <span className="ed-label text-[10px] text-[#4a2929] mt-1 block">Weddings Covered</span>
          </div>
          <div className="border-x border-[#8b0101]/15 px-2">
            <span className="block font-vogue text-3xl sm:text-4xl text-[#2b0808]">4K</span>
            <span className="ed-label text-[10px] text-[#4a2929] mt-1 block">Sony Cinema Line</span>
          </div>
          <div>
            <span className="block font-vogue text-3xl sm:text-4xl text-[#8b0101]">100%</span>
            <span className="ed-label text-[10px] text-[#4a2929] mt-1 block">Client Proofed</span>
          </div>
        </div>
      </div>
    </section>
  );
};
