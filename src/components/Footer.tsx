import React from 'react';
import { Lock, ArrowUp } from 'lucide-react';
import type { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2b0808] border-t border-[#e7d9d1]/15 py-8 relative z-10 text-[#e7d9d1]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Copyright */}
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt={settings.brandName}
              className="h-9 w-auto object-contain brightness-0 invert opacity-90"
            />
            <span className="ed-label text-[10px] text-[#e7d9d1]/65">
              © 2026 {settings.brandName}
            </span>
          </div>

          {/* Minimal Editorial Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 ed-label text-[10px] sm:text-[11px]">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#e7d9d1]/80 hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={settings.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#e7d9d1]/80 hover:text-white transition-colors"
            >
              YouTube
            </a>
            <a
              href={settings.vimeoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#e7d9d1]/80 hover:text-white transition-colors"
            >
              Vimeo
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-[#e7d9d1]/75 hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#e7d9d1]/85 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
