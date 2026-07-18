import React from 'react';
import { SITE_BRAND, FOOTER_DATA } from '@/data/content';
import { Badge } from '@/components/ui/Badge';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#161826] border-t-2 border-[#257bf4] py-16 text-white relative overflow-hidden">
      {/* Subtle background glow accent */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-[#257bf4]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#257bf4] border-2 border-white flex items-center justify-center font-pixel text-sm text-white shadow-glow rounded-sm">
                R
              </div>
              <span className="font-pixel text-base tracking-widest text-white">{SITE_BRAND.name}</span>
              <Badge variant="retro" size="sm">
                {SITE_BRAND.version}
              </Badge>
            </div>
            <p className="font-sans text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
              {SITE_BRAND.tagline} Turn daily physical discipline, bio-calibrated nutrition, and age-calibrated sleep into character progression.
            </p>
            <div className="pt-2">
              <p className="font-sans font-extrabold text-base sm:text-lg text-[#257bf4] tracking-wide">
                {FOOTER_DATA.quote}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-pixel text-xs tracking-wider text-[#257bf4] uppercase mb-4">
              NAVIGATE ARENA
            </h4>
            <ul className="grid grid-cols-2 gap-3">
              {FOOTER_DATA.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans font-bold text-sm sm:text-base text-white/80 hover:text-[#257bf4] transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#257bf4] text-xs">►</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store / Community / Status */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-pixel text-xs tracking-wider text-[#257bf4] uppercase mb-4">
              SERVER STATUS
            </h4>
            <div className="p-4 bg-[#111827] border border-white/15 rounded-sm space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-sans font-bold">
                <span className="text-white/80">GAME SERVERS:</span>
                <span className="text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-sans font-bold">
                <span className="text-white/80">SEASON 1:</span>
                <span className="text-[#257bf4]">AWAKENING</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-sans font-bold pt-2 border-t border-white/10">
                <span className="text-white/80">COMMUNITY:</span>
                <a
                  href={SITE_BRAND.discordUrl}
                  className="text-cyan-400 hover:underline"
                >
                  Join Discord →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-sans font-medium text-white/60">
          <p>{FOOTER_DATA.copyright}</p>
          <div className="flex items-center gap-6">
            <a href="#todo-terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#todo-privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#todo-support" className="hover:text-white transition-colors">
              Support & Bug Bounty
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
