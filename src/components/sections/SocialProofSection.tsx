'use client';

import React from 'react';

export const SocialProofSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 bg-[#161826] border-y border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured On Header */}
        <div className="text-center mb-8">
          <span className="font-sans font-black text-xs sm:text-sm uppercase tracking-widest text-[#257bf4]">
            FEATURED ON &amp; ACCLAIMED BY
          </span>
        </div>

        {/* Logo Strip / Featured In Grid (Hevy-Inspired) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 items-center justify-center opacity-80 max-w-5xl mx-auto mb-12">
          <div className="flex items-center justify-center p-4 bg-[#111827] border border-white/10 rounded-sm hover:border-[#257bf4]/50 transition-colors">
            <span className="font-sans font-extrabold text-sm sm:text-base text-white tracking-tight">
              MEN&apos;S HEALTH <span className="text-red-500 font-pixel text-[10px] ml-1">CYBER</span>
            </span>
          </div>

          <div className="flex items-center justify-center p-4 bg-[#111827] border border-white/10 rounded-sm hover:border-[#257bf4]/50 transition-colors">
            <span className="font-sans font-extrabold text-sm sm:text-base text-white tracking-tight">
              PRODUCT HUNT <span className="text-[#257bf4] font-mono font-bold ml-1">#1 RPG</span>
            </span>
          </div>

          <div className="flex items-center justify-center p-4 bg-[#111827] border border-white/10 rounded-sm hover:border-[#257bf4]/50 transition-colors">
            <span className="font-sans font-extrabold text-sm sm:text-base text-white tracking-tight">
              SPORTS ILLUSTRATED
            </span>
          </div>

          <div className="flex items-center justify-center p-4 bg-[#111827] border border-white/10 rounded-sm hover:border-[#257bf4]/50 transition-colors">
            <span className="font-sans font-extrabold text-sm sm:text-base text-white tracking-tight">
              BIO-HACKING <span className="text-purple-400 font-bold ml-1">WEEKLY</span>
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center justify-center p-4 bg-[#111827] border border-white/10 rounded-sm hover:border-[#257bf4]/50 transition-colors">
            <span className="font-sans font-extrabold text-sm sm:text-base text-white tracking-tight">
              GOLDEN KITTY <span className="text-amber-400 font-pixel text-[10px] ml-1">★ WINNER</span>
            </span>
          </div>
        </div>

        {/* Hevy-style Bottom Credibility Bar */}
        <div className="max-w-4xl mx-auto bg-[#111827] border-2 border-white/15 p-6 sm:p-8 rounded-sm shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-[#257bf4]" />
          <div className="absolute top-0 left-0 w-2 h-full bg-[#257bf4]" />

          <div className="space-y-2">
            <h3 className="font-pixel text-sm sm:text-base text-white leading-relaxed">
              The #1 Real-Life Gamified Tracker.
            </h3>
            <p className="font-mono text-base sm:text-lg text-white/80 leading-relaxed">
              Loved by over <strong className="text-white font-bold">100,000+ bio-calibrated athletes</strong> globally.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 flex-shrink-0">
            <div className="flex items-center gap-1.5 text-amber-400 text-xl">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <span className="font-sans font-extrabold text-sm text-white/90">
              4.9 App Store &amp; 4.9 Google Play (50,000+ ratings)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
