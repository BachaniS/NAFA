import React from 'react';
import { HOW_IT_WORKS } from '@/data/content';
import { Badge } from '@/components/ui/Badge';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-[#161826]/60 border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <Badge variant="primary">HOW THE GRIND WORKS</Badge>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
            TURN DAILY DISCIPLINE INTO <span className="text-[#257bf4] font-pixel text-2xl sm:text-3xl lg:text-4xl align-middle">GAME PROGRESSION</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
            No faking. No shortcuts. Your level only rises when you put in real biological sweat, precision nutrition, and deep rest.
          </p>
        </div>

        {/* 3-Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {HOW_IT_WORKS.map((item, idx) => (
            <div
              key={item.step}
              className="bg-[#111827] border-2 border-white/15 hover:border-[#257bf4] p-8 sm:p-9 transition-all duration-300 relative flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-glow rounded-sm"
            >
              {/* Top step number with pixel style accent */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-pixel text-2xl sm:text-3xl text-[#257bf4] border-2 border-[#257bf4] px-4 py-2 bg-[#161826] shadow-sm rounded-sm">
                    {item.step}
                  </span>
                  <Badge variant="retro" size="sm">
                    {item.badge}
                  </Badge>
                </div>

                <h3 className="font-sans font-black text-xl sm:text-2xl text-white mb-4 group-hover:text-[#257bf4] transition-colors leading-snug tracking-wide">
                  {item.title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed mb-8">
                  {item.description}
                </p>
              </div>

              {/* Examples box */}
              <div className="pt-5 border-t border-white/10 bg-[#161826]/70 -mx-8 -mb-8 p-6 sm:p-7 rounded-b-sm">
                <span className="font-sans font-bold text-xs uppercase tracking-wider text-[#257bf4] block mb-3">
                  ⚡ TYPICAL REWARDS:
                </span>
                <ul className="space-y-2">
                  {item.examples.map((example, i) => (
                    <li key={i} className="flex items-center gap-2 font-sans font-semibold text-xs sm:text-sm text-white/90">
                      <span className="w-1.5 h-1.5 bg-[#257bf4] flex-shrink-0" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connector Arrow on Desktop between cards */}
              {idx < HOW_IT_WORKS.length - 1 && (
                <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 z-20 font-pixel text-xl text-[#257bf4]">
                  ►
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
