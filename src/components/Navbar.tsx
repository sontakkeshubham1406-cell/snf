import React, { useState, useEffect } from 'react';
import { Lock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import type { SiteSettings } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
  isAdmin: boolean;
  onLogoutAdmin: () => void;
  unreadInquiriesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  onOpenAdmin,
  isAdmin,
  onLogoutAdmin,
  unreadInquiriesCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Stories', href: '#stories' },
    { name: 'Gallery', href: '#portfolio' },
    { name: 'Films', href: '#showreel' },
    { name: 'Packages', href: '#services' },
    { name: 'Proofing', href: '#proofing' },
    { name: 'About', href: '#about' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#e7d9d1]/92 backdrop-blur-md border-b border-[#8b0101]/15 py-3 text-[#2b0808] shadow-sm'
            : 'bg-gradient-to-b from-[#2b0808]/65 via-[#2b0808]/20 to-transparent py-5 sm:py-6 text-[#e7d9d1]'
        }`}
      >
        <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <a href="#home" className="flex items-center group shrink-0" aria-label={settings.brandName}>
              <img
                src="/logo.png"
                alt={settings.brandName}
                className={`h-11 sm:h-13 md:h-14 w-auto object-contain transition-all duration-300 group-hover:opacity-80 ${
                  isScrolled ? '' : 'brightness-0 invert opacity-95'
                }`}
              />
            </a>

            {/* Centered Editorial Navigation */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-11 whitespace-nowrap">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-opacity duration-300 hover:opacity-60 relative py-1 ${
                    isScrolled ? 'text-[#2b0808]' : 'text-[#e7d9d1]'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3 sm:gap-4">
              {isAdmin ? (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={onOpenAdmin}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold border flex items-center gap-2 transition-all ${
                      isScrolled
                        ? 'bg-[#8b0101]/10 text-[#8b0101] border-[#8b0101]/30 hover:bg-[#8b0101]/20'
                        : 'bg-[#e7d9d1]/15 text-[#e7d9d1] border-[#e7d9d1]/40 hover:bg-[#e7d9d1]/25'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin</span>
                    {unreadInquiriesCount > 0 && (
                      <span className="bg-[#8b0101] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                        {unreadInquiriesCount}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={onLogoutAdmin}
                    className="text-[11px] uppercase tracking-wider opacity-75 hover:opacity-100 transition-opacity"
                  >
                    Exit
                  </button>
                </div>
              ) : (
                <button
                  onClick={onOpenAdmin}
                  className={`hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all ${
                    isScrolled
                      ? 'border-[#8b0101]/25 text-[#2b0808] hover:border-[#8b0101] hover:text-[#8b0101]'
                      : 'border-[#e7d9d1]/35 text-[#e7d9d1] hover:bg-[#e7d9d1]/15'
                  }`}
                  title="Studio Admin Dashboard"
                  aria-label="Admin Dashboard Login"
                >
                  <Lock className="w-3.5 h-3.5" />
                </button>
              )}

              <a
                href="#contact"
                className={`ed-pill border ${
                  isScrolled
                    ? 'border-[#8b0101] bg-[#8b0101] text-[#e7d9d1] hover:bg-[#2b0808] hover:border-[#2b0808]'
                    : 'border-[#e7d9d1]/60 text-[#e7d9d1] hover:bg-[#e7d9d1] hover:text-[#2b0808]'
                }`}
              >
                <span>Enquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {/* Minimal 2-bar Editorial Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex flex-col items-end justify-center gap-1.5 w-10 h-10 p-2 focus:outline-none"
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
              >
                <span
                  className={`block h-[1.5px] w-6 transition-all duration-300 ${
                    isScrolled ? 'bg-[#2b0808]' : 'bg-[#e7d9d1]'
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 transition-all duration-300 ${
                    isScrolled ? 'bg-[#2b0808]' : 'bg-[#e7d9d1]'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#2b0808] text-[#e7d9d1] flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <img
              src="/logo.png"
              alt={settings.brandName}
              className="h-11 w-auto object-contain brightness-0 invert opacity-95"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 rounded-full border border-[#e7d9d1]/35 flex items-center justify-center text-2xl leading-none hover:bg-[#e7d9d1] hover:text-[#2b0808] transition-colors"
              aria-label="Close Menu"
            >
              ×
            </button>
          </div>

          <nav className="flex flex-col items-center justify-center gap-4 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-vogue text-4xl sm:text-5xl tracking-tight text-[#e7d9d1] hover:italic hover:text-white transition-all"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-vogue italic text-4xl sm:text-5xl tracking-tight text-[#e7d9d1] underline underline-offset-8 decoration-[#8b0101] mt-2"
            >
              Enquire Now
            </a>
          </nav>

          <div className="flex items-center justify-between border-t border-[#e7d9d1]/20 pt-5 text-[11px] uppercase tracking-[0.2em]">
            <span className="opacity-75">{settings.location}</span>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center gap-1.5 opacity-80 hover:opacity-100"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Studio Admin</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
