import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SiteSettings } from '../types';

interface AboutGearSectionProps {
  settings: SiteSettings;
}

export const AboutGearSection: React.FC<AboutGearSectionProps> = ({ settings }) => {
  return (
    <section id="about" className="bg-[#dfcfc6] text-[#2b0808] relative z-10 border-t border-[#8b0101]/15">
      {/* 50/50 Editorial Founder Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Full-Height Portrait */}
        <div className="relative min-h-[420px] sm:min-h-[560px] lg:min-h-[680px] overflow-hidden bg-[#2b0808]">
          <img
            src="/media/Photos/Wedding/03.jpg"
            alt={`${settings.photographerName}, founder of ${settings.brandName}`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2b0808]/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-[#e7d9d1]">
            <span className="ed-label text-[10px] opacity-85 block mb-1">
              Lead Director &amp; Cinematographer
            </span>
            <span className="font-vogue text-2xl sm:text-3xl">{settings.brandName}</span>
          </div>
        </div>

        {/* Editorial Bio Copy */}
        <div className="px-6 sm:px-12 lg:px-16 xl:px-24 py-16 sm:py-24 flex flex-col justify-center">
          <span className="ed-label text-[#8b0101] mb-4">Behind The Camera</span>

          <h2 className="font-vogue font-normal text-5xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.0] text-[#2b0808] mb-8">
            Swaroop <em className="italic font-normal text-[#8b0101]">Naik</em>
          </h2>

          <div className="space-y-5 text-sm sm:text-base text-[#4a2929] leading-[1.85] max-w-xl">
            <p>{settings.bioText}</p>
            <p>
              The moments that draw us in are often over in a heartbeat — a proud glance across the mandap, laughter during the haldi, or a quiet smile before the vows. We work unobtrusively with cinema-grade Sony cameras and prime glass so every frame feels honest and timeless.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-8">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="ed-line-link text-[#2b0808] hover:text-[#8b0101]"
            >
              <span>@swaroopnaikfilms</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="ed-label text-[10px] text-[#4a2929]">
              {settings.location}
            </span>
          </div>
        </div>
      </div>

      {/* Hairline-Bordered Cinema Gear Directory */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-t border-[#8b0101]/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="ed-label text-[#8b0101] block mb-2">Production Arsenal</span>
            <h3 className="font-vogue font-normal text-3xl sm:text-5xl text-[#2b0808]">
              Gears <em className="italic font-normal text-[#8b0101]">We Shoot On.</em>
            </h3>
          </div>
          <span className="ed-label text-[10px] text-[#4a2929]">
            100+ Weddings · Full-Frame 4K Cinema Pipeline
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="border-t border-[#8b0101]/30 pt-5">
            <span className="ed-label text-[10px] text-[#8b0101] block mb-3">01 · Cameras</span>
            <ul className="space-y-2 text-sm text-[#2b0808] font-medium">
              {settings.gearList.cameras.map((cam, i) => (
                <li key={i}>{cam}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#8b0101]/30 pt-5">
            <span className="ed-label text-[10px] text-[#8b0101] block mb-3">02 · Cine Optics</span>
            <ul className="space-y-2 text-sm text-[#2b0808] font-medium">
              {settings.gearList.lenses.map((lens, i) => (
                <li key={i}>{lens}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#8b0101]/30 pt-5">
            <span className="ed-label text-[10px] text-[#8b0101] block mb-3">03 · Aerial Drones</span>
            <ul className="space-y-2 text-sm text-[#2b0808] font-medium">
              <li>DJI Mavic 3 Pro</li>
              <li>DJI Mavic 2 Pro</li>
            </ul>
          </div>

          <div className="border-t border-[#8b0101]/30 pt-5">
            <span className="ed-label text-[10px] text-[#8b0101] block mb-3">04 · Lighting &amp; Rig</span>
            <ul className="space-y-2 text-sm text-[#2b0808] font-medium">
              <li>Ronin RS5 Gimbal</li>
              <li>Godox LC500 &amp; Nanlite RGB</li>
              <li>Viltrox 5-inch Cinema Monitor</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
