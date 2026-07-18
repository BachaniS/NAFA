'use client';

import React, { useState } from 'react';
import { CORE_STATS } from '@/data/content';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';

export const CoreStatsSection: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<string>('all');

  const filteredStats =
    selectedTab === 'all'
      ? CORE_STATS
      : CORE_STATS.filter((s) => s.code.toLowerCase() === selectedTab.toLowerCase());

  return (
    <section id="stats" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-4">
          <Badge variant="primary">BIO-METRIC RPG STATS</Badge>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
            BUILD YOUR REAL-WORLD <span className="text-[#257bf4] font-pixel text-2xl sm:text-3xl lg:text-4xl align-middle">ATTRIBUTES</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
            Every real-world action feeds directly into your avatar&apos;s attributes. Explore the bio-calibrated HP and MP vital pools below alongside core combat stats.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          <button
            type="button"
            onClick={() => setSelectedTab('all')}
            className={`px-5 py-3 font-sans font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all border-2 rounded-sm ${
              selectedTab === 'all'
                ? 'bg-[#257bf4] text-white border-white shadow-glow'
                : 'bg-[#111827] text-white/75 border-white/15 hover:border-[#257bf4]'
            }`}
          >
            ★ ALL STATS ({CORE_STATS.length})
          </button>
          {CORE_STATS.map((stat) => (
            <button
              key={stat.id}
              type="button"
              onClick={() => setSelectedTab(stat.code)}
              className={`px-4 py-3 font-sans font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all border-2 rounded-sm flex items-center gap-2 ${
                selectedTab === stat.code
                  ? 'bg-[#257bf4] text-white border-white shadow-glow'
                  : 'bg-[#111827] text-white/75 border-white/15 hover:border-[#257bf4]'
              }`}
            >
              <span className={`w-2 h-2 ${stat.code === 'HP' ? 'bg-red-400' : stat.code === 'MP' ? 'bg-purple-400' : 'bg-[#257bf4]'}`} />
              {stat.code}
            </button>
          ))}
        </div>

        {/* Grid of Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

        {/* Bottom summary note */}
        <div className="mt-14 p-6 bg-[#161826] border-2 border-white/15 text-center max-w-2xl mx-auto rounded-sm">
          <span className="font-sans font-extrabold text-sm sm:text-base text-white block mb-1">
            ⚡ WANT CUSTOM ATTRIBUTE PRESETS?
          </span>
          <p className="font-sans text-xs sm:text-sm text-white/75 leading-relaxed">
            In the app settings, you can calibrate custom habit triggers, macro splits (e.g. Ketogenic or High-Carb), and sleep reminders mapped directly to your character class.
          </p>
        </div>
      </div>
    </section>
  );
};
