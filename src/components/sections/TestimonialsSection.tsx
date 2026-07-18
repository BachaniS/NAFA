import React from 'react';
import { TESTIMONIALS } from '@/data/content';
import { Badge } from '@/components/ui/Badge';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#161826]/40 border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <Badge variant="primary">BETA PLAYER LOGS</Badge>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
            FIELD REPORT FROM THE <span className="text-[#257bf4] font-pixel text-2xl sm:text-3xl lg:text-4xl align-middle">VANGUARD</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
            Real feedback from Season 1 beta testers who leveled up their actual physical health, bio-calibrated nutrition, and sleep discipline.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testi) => (
            <div
              key={testi.id}
              className="bg-[#111827] border-2 border-white/15 hover:border-[#257bf4] p-8 sm:p-9 transition-all duration-300 relative flex flex-col justify-between group rounded-sm"
            >
              {/* Top Quote Icon and Level Badge */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-pixel text-3xl text-[#257bf4]/40 group-hover:text-[#257bf4] transition-colors leading-none">
                    &quot;
                  </span>
                  <Badge variant="retro" size="sm">
                    {testi.levelAndClass}
                  </Badge>
                </div>

                <p className="font-sans text-base sm:text-lg text-white/90 leading-relaxed italic mb-8">
                  &quot;{testi.quote}&quot;
                </p>
              </div>

              {/* Player Bio & Stat Gain Footer */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 bg-[#257bf4] border-2 border-white flex items-center justify-center font-pixel text-sm text-white shadow-sm rounded-sm flex-shrink-0">
                    {testi.avatarText}
                  </div>
                  <div>
                    <span className="font-sans font-black text-base text-white block">
                      {testi.name}
                    </span>
                    <span className="text-xs font-sans font-bold text-emerald-400 block mt-0.5">
                      VERIFIED BETA PLAYER
                    </span>
                  </div>
                </div>
              </div>

              {/* Stat badge floating at bottom */}
              <div className="mt-4 p-3 bg-[#161826] border border-emerald-500/50 text-xs font-sans font-bold text-emerald-300 text-center rounded-sm">
                <span>★ {testi.statsGain}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
