'use client';

import React, { useState, useEffect } from 'react';
import { SITE_BRAND, FOOTER_DATA } from '@/data/content';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const shortTagline = SITE_BRAND.tagline.split('.')[0];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => {
        const scrolled = window.scrollY > 20;
        return scrolled !== prev ? scrolled : prev;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-[#161826]/95 backdrop-blur-md border-b-2 border-[#257bf4] shadow-glow'
        : 'bg-[#161826]/85 backdrop-blur-sm border-b border-white/10'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-11 h-11 bg-[#257bf4] border-2 border-white flex items-center justify-center font-pixel text-base text-white shadow-glow group-hover:scale-105 transition-transform rounded-sm">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-pixel text-sm sm:text-base tracking-widest text-white group-hover:text-[#257bf4] transition-colors leading-tight">
              {SITE_BRAND.name}
            </span>
            <span className="text-xs font-sans font-bold tracking-wider text-[#257bf4] uppercase">
              {shortTagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {FOOTER_DATA.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans font-bold text-sm tracking-wider uppercase text-white/80 hover:text-[#257bf4] transition-colors hover:translate-x-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="primary" size="sm" href="#download" pixelCorners={false}>
            GRIND NOW
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-3 md:hidden">
          <Button variant="primary" size="sm" href="#download" pixelCorners={false}>
            START
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2.5 bg-[#111827] border border-white/20 text-white hover:border-[#257bf4] focus:outline-none rounded-sm"
          >
            {mobileMenuOpen ? (
              <span className="font-sans font-bold text-base block px-1">✕</span>
            ) : (
              <span className="font-sans font-bold text-base block px-1">☰</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161826] border-b-2 border-[#257bf4] px-5 pt-4 pb-7 shadow-glow animate-float-up">
          <div className="flex flex-col gap-4">
            {FOOTER_DATA.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-sans font-bold text-base uppercase tracking-wider text-white hover:text-[#257bf4] py-2 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <Button variant="primary" size="md" href="#download" className="w-full">
                DOWNLOAD APP
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
