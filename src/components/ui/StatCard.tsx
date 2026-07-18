'use client';

import React, { useState } from 'react';
import { StatItem } from '@/data/content';

export interface StatCardProps {
  stat: StatItem;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ stat, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative bg-[#111827] border-2 border-white/15 hover:border-[#257bf4] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between rounded-sm ${
        isHovered ? 'shadow-glow' : ''
      } ${className}`}
    >
      {/* Corner Pixel accents */}
      <span className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#257bf4] opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#257bf4] opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-[#257bf4] opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#257bf4] opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Header code & level */}
        <div className="flex items-center justify-between mb-5 gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-14 h-14 flex items-center justify-center font-pixel text-base border-2 ${stat.bgClass} ${stat.colorClass} flex-shrink-0 shadow-sm`}
            >
              {stat.code}
            </div>
            <div>
              <h3 className="font-sans font-black text-base sm:text-lg tracking-wide text-white group-hover:text-[#257bf4] transition-colors leading-snug">
                {stat.name}
              </h3>
              <span className="font-sans font-semibold text-sm sm:text-base text-white/75 block mt-0.5">
                LEVEL {stat.level} <span className="text-[#257bf4] font-bold">({stat.progress}%)</span>
              </span>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <span className="inline-block px-2.5 py-1 bg-white/5 text-xs font-sans font-bold tracking-wider text-white/60 border border-white/10 rounded-sm">
              XP BAR
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3.5 bg-[#161826] border border-white/15 mb-5 relative overflow-hidden rounded-sm">
          <div
            className={`h-full transition-all duration-700 relative ${
              stat.code === 'HP'
                ? 'bg-gradient-to-r from-red-600 to-red-400'
                : stat.code === 'MP'
                ? 'bg-gradient-to-r from-purple-600 to-purple-400'
                : 'bg-gradient-to-r from-[#257bf4] to-[#3B82F6]'
            }`}
            style={{ width: `${stat.progress}%` }}
          >
            <div className="absolute top-0 right-0 bottom-0 w-2.5 bg-white/50 animate-pulse" />
          </div>
        </div>

        {/* Calibration Banner (For HP / MP or special bio metrics) */}
        {stat.calibration && (
          <div className="mb-5 p-3.5 bg-[#161826] border border-white/20 text-xs sm:text-sm font-sans rounded-sm">
            <span className="font-bold block mb-1.5 text-[#257bf4] text-sm sm:text-base">{stat.calibration}</span>
            {stat.specialMetrics && (
              <ul className="space-y-1.5 text-white/90 text-xs sm:text-sm mt-2 pt-2 border-t border-white/10">
                {stat.specialMetrics.map((metric, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-[#257bf4] font-bold mt-0.5">•</span>
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Habits that level it up */}
        <div className="mb-5">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-wider text-white/60 block mb-2.5">
            Real-Life Grind (Habits):
          </span>
          <div className="flex flex-wrap gap-2">
            {stat.habits.map((habit, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-[#161826] border border-white/15 text-xs sm:text-sm font-sans font-medium text-white/90 rounded-sm group-hover:border-[#257bf4]/50 transition-colors"
              >
                + {habit}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* In-game benefit summary */}
      <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 mt-2">
        <span className="text-[#257bf4] font-bold text-base mt-0.5 flex-shrink-0">★</span>
        <p className="text-xs sm:text-sm font-sans text-white/85 leading-relaxed">
          <span className="text-white font-bold">RPG Reward:</span> {stat.benefit}
        </p>
      </div>
    </div>
  );
};
