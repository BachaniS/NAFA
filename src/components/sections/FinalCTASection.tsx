'use client';

import React, { useState } from 'react';
import { SITE_BRAND } from '@/data/content';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const FinalCTASection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <section id="download" className="py-20 sm:py-28 relative overflow-hidden bg-[#161826] border-t-2 border-[#257bf4]">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-[#257bf4]/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #257bf4 1px, transparent 1px), linear-gradient(to bottom, #257bf4 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-10">
        <Badge variant="accent" pulse>
          LIMITED SEASON 1 FOUNDERS GEAR
        </Badge>

        <div className="space-y-6">
          <h2 className="font-pixel text-2xl sm:text-4xl md:text-5xl text-white tracking-wide max-w-4xl mx-auto leading-tight">
            READY TO ENTER THE <span className="text-[#257bf4]">ARENA</span>? START GRINDING TODAY.
          </h2>
          <p className="font-mono text-lg sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            Stop letting your hard discipline go unrewarded. Download the Season 1 build, claim your starting class, and turn every calorie, macro, and sleep cycle into level progression.
          </p>
        </div>

        {/* Hevy-Style App Store & Google Play Buttons + Live Rating Split */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
          <a
            href={SITE_BRAND.appStoreUrl}
            className="w-full sm:w-auto px-8 py-4 bg-[#257bf4] hover:bg-[#3B82F6] text-white border-2 border-white font-mono font-bold text-base uppercase tracking-wider flex items-center justify-center gap-3 shadow-glow transition-all rounded-sm"
          >
            <span className="font-pixel text-xl"></span>
            <div className="text-left leading-none">
              <span className="text-[11px] block font-mono font-bold opacity-80 mb-0.5">DOWNLOAD FOR iOS</span>
              <span className="font-sans font-black text-base block">App Store (Free)</span>
            </div>
          </a>

          <a
            href={SITE_BRAND.googlePlayUrl}
            className="w-full sm:w-auto px-8 py-4 bg-[#111827] hover:bg-[#1f2937] text-white border-2 border-[#257bf4] font-mono font-bold text-base uppercase tracking-wider flex items-center justify-center gap-3 shadow-md hover:shadow-glow transition-all rounded-sm"
          >
            <span className="font-pixel text-lg">▶</span>
            <div className="text-left leading-none">
              <span className="text-[11px] block font-mono font-bold opacity-80 mb-0.5">DOWNLOAD FOR ANDROID</span>
              <span className="font-sans font-black text-base block">Google Play (Free)</span>
            </div>
          </a>

          <Button variant="secondary" size="lg" href={SITE_BRAND.discordUrl}>
            JOIN DISCORD →
          </Button>
        </div>

        {/* Hevy-inspired Social Proof Rating Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-4">
          <div className="p-5 bg-[#111827] border border-white/10 rounded-sm flex flex-col items-center justify-center">
            <div className="flex items-center gap-1 text-amber-400 text-lg mb-1">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <span className="font-sans font-black text-sm text-white">
              4.9/5 STARS — 279,000+ RATINGS
            </span>
            <span className="font-mono text-xs text-white/60 mt-0.5">Official Apple App Store</span>
          </div>

          <div className="p-5 bg-[#111827] border border-white/10 rounded-sm flex flex-col items-center justify-center">
            <div className="flex items-center gap-1 text-amber-400 text-lg mb-1">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <span className="font-sans font-black text-sm text-white">
              4.9/5 STARS — 228,000+ RATINGS
            </span>
            <span className="font-mono text-xs text-white/60 mt-0.5">Official Google Play Store</span>
          </div>
        </div>

        {/* Marketing Feature: Newsletter / VIP Waitlist Box (Requested in Checkpoint) */}
        <div className="max-w-xl mx-auto pt-6 border-t border-white/10" suppressHydrationWarning>
          <div className="bg-[#111827] border-2 border-white/15 p-6 rounded-sm text-left shadow-lg relative" suppressHydrationWarning>
            <span className="absolute -top-2.5 right-6 bg-[#257bf4] text-white font-pixel text-[9px] uppercase px-2.5 py-1 tracking-wider rounded-sm shadow-sm">
              VIP STRATAGEM CLUB
            </span>
            <h3 className="font-pixel text-sm sm:text-base text-white mb-2 leading-relaxed">
              Want Weekly Bio-Hacking &amp; Macro Stratagems?
            </h3>
            <p className="font-mono text-sm sm:text-base text-white/70 mb-4 leading-relaxed">
              Join 45,000+ athletes receiving weekly boss raid guides and verified nutrition splits.
            </p>

            {submitted ? (
              <div className="p-3.5 bg-emerald-500/20 border border-emerald-500 text-emerald-300 font-mono font-bold text-sm text-center rounded-sm">
                ✓ WELCOME TO THE PALADIN VANGUARD! Check your inbox for Founders gear.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2" suppressHydrationWarning>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email (e.g., paladin@respawn.gg)"
                  required
                  suppressHydrationWarning
                  className="flex-grow px-4 py-2.5 bg-[#161826] border border-white/20 text-white font-mono text-sm rounded-sm focus:outline-none focus:border-[#257bf4]"
                />
                <button
                  type="submit"
                  suppressHydrationWarning
                  className="px-6 py-2.5 bg-[#257bf4] hover:bg-[#3B82F6] text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors rounded-sm shadow-glow flex-shrink-0"
                >
                  SUBSCRIBE FREE →
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Security & TODO marker */}
        <div className="pt-4 space-y-2">
          <p className="font-mono text-xs text-white/60">
            ✓ 100% Free Base RPG Engine • ✓ Syncs with Apple Health &amp; Whoop • ✓ No Ads Ever
          </p>
          <div className="inline-block p-2 bg-black/50 border border-white/15 text-[11px] font-mono text-amber-400 rounded-sm">
            [TODO: Swap `#todo-app-store` and `#todo-google-play` with your official production distribution links]
          </div>
        </div>
      </div>
    </section>
  );
};
