'use client';

import React, { useState } from 'react';
import { HERO_DATA, Quest } from '@/data/content';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const HeroSection: React.FC = () => {
  const [quests, setQuests] = useState<Quest[]>(HERO_DATA.initialQuests);
  const [xp, setXp] = useState<number>(HERO_DATA.mockupCharacter.xp);
  const [level, setLevel] = useState<number>(42);
  const [floatingNotification, setFloatingNotification] = useState<{ id: string; text: string } | null>(
    null
  );
  const [levelUpFlash, setLevelUpFlash] = useState<boolean>(false);

  const toggleQuest = (id: string) => {
    const targetQuest = quests.find((q) => q.id === id);
    if (!targetQuest) return;

    const newCompleted = !targetQuest.completed;
    const xpChange = newCompleted ? targetQuest.xp : -targetQuest.xp;

    const nextXp = xp + xpChange;
    if (newCompleted) {
      setFloatingNotification({ id: targetQuest.id + Date.now(), text: `+${targetQuest.xp} XP!` });
      setTimeout(() => setFloatingNotification(null), 1500);

      if (nextXp >= HERO_DATA.mockupCharacter.maxXp && !levelUpFlash) {
        setLevel((prev) => prev + 1);
        setLevelUpFlash(true);
        setTimeout(() => setLevelUpFlash(false), 3000);
      }
    }

    setXp(Math.min(nextXp, HERO_DATA.mockupCharacter.maxXp));
    setQuests(quests.map((q) => (q.id === id ? { ...q, completed: newCompleted } : q)));
  };

  const xpPercent = Math.min(100, Math.round((xp / HERO_DATA.mockupCharacter.maxXp) * 100));

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-32 overflow-hidden">
      {/* Ambient lighting & scanline/grid overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-[#257bf4]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Grid accent */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #257bf4 1px, transparent 1px), linear-gradient(to bottom, #257bf4 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Hevy-Inspired Punchy Stacked Headlines & App Store CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            <div className="inline-block">
              <Badge variant="primary" pulse>
                {HERO_DATA.badge}
              </Badge>
            </div>

            {/* Hevy-Style Punchy 3-Part Stacked Headline Pattern */}
            <div className="space-y-4">
              <h1 className="font-pixel text-xl sm:text-3xl lg:text-4xl tracking-wide text-white leading-tight">
                LOG YOUR DISCIPLINE.
              </h1>
              <h1 className="font-pixel text-xl sm:text-3xl lg:text-4xl tracking-wide text-[#257bf4] leading-tight drop-shadow-lg">
                LEVEL UP HP &amp; MP.
              </h1>
              <h1 className="font-pixel text-xl sm:text-3xl lg:text-4xl tracking-wide text-white leading-tight">
                GRIND IN REAL LIFE.
              </h1>
            </div>

            {/* Subheadline (Hevy h2 style) */}
            <p className="font-mono text-lg sm:text-xl text-white/85 max-w-2xl mx-auto lg:mx-0 leading-relaxed pt-1">
              {HERO_DATA.subheadline} A free gamified tracker for iOS &amp; Android that turns bio-calibrated nutrition and sleep into character attributes.
            </p>

            {/* App Store & Google Play Download Buttons + Live Rating (Hevy Layout) */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button variant="primary" size="lg" href="#download" glow>
                {HERO_DATA.ctaPrimary} →
              </Button>
              <Button variant="secondary" size="lg" href="#features">
                {HERO_DATA.ctaSecondary}
              </Button>
            </div>

            {/* Hevy-style 4.9 Stars & Social Proof Rating Bar right under buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-left border-t border-white/10 pt-6">
              <div className="flex items-center gap-1.5 text-amber-400 font-sans text-lg">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <div className="text-xs sm:text-sm font-sans text-white/80">
                <span className="font-extrabold text-white">4.9/5 Stars</span> on App Store &amp; Google Play • <span className="text-[#257bf4] font-bold">100,000+ Grinders</span>
              </div>
            </div>

            {/* Micro stats banner */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="p-3 bg-[#111827]/90 border border-white/10 rounded-sm">
                <span className="font-sans font-black text-xs sm:text-sm text-red-400 block tracking-wide">
                  🥩 HP NUTRITION
                </span>
                <span className="font-sans font-medium text-xs text-white/70 block mt-0.5">
                  Calibrated by BMI
                </span>
              </div>
              <div className="p-3 bg-[#111827]/90 border border-white/10 rounded-sm">
                <span className="font-sans font-black text-xs sm:text-sm text-purple-400 block tracking-wide">
                  🌙 MP RECOVERY
                </span>
                <span className="font-sans font-medium text-xs text-white/70 block mt-0.5">
                  Calibrated by Age
                </span>
              </div>
              <div className="p-3 bg-[#111827]/90 border border-white/10 rounded-sm">
                <span className="font-sans font-black text-xs sm:text-sm text-emerald-400 block tracking-wide">
                  ⚡ 100% FREE
                </span>
                <span className="font-sans font-medium text-xs text-white/70 block mt-0.5">
                  iOS &amp; Android
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live Character HUD Mockup (Hevy Device Showcase Style) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Level Up Flash overlay */}
              {levelUpFlash && (
                <div className="absolute inset-0 z-30 bg-[#257bf4]/95 flex flex-col items-center justify-center text-center p-6 animate-pulse border-4 border-white rounded-sm shadow-2xl">
                  <span className="font-pixel text-xl sm:text-2xl text-white block mb-3 drop-shadow-md">
                    ★ LEVEL UP! ★
                  </span>
                  <p className="font-sans font-black text-lg sm:text-xl text-white">
                    PROMOTED TO LEVEL {level} CYBER-PALADIN!
                  </p>
                  <span className="text-xs sm:text-sm font-sans font-medium text-white/90 mt-2">
                    HP Nutrition &amp; MP Sleep pools fully recharged.
                  </span>
                </div>
              )}

              {/* HUD Frame */}
              <div className="bg-[#111827] border-2 border-[#257bf4] p-5 sm:p-7 shadow-glow-strong relative rounded-sm">
                {/* Corner Accents */}
                <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-[#257bf4]" />
                <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-[#257bf4]" />
                <span className="absolute -bottom-[5px] -left-[5px] w-3 h-3 bg-[#257bf4]" />
                <span className="absolute -bottom-[5px] -right-[5px] w-3 h-3 bg-[#257bf4]" />

                {/* Top status header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-5 gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-13 h-13 bg-[#161826] border-2 border-[#257bf4] flex items-center justify-center font-pixel text-base text-white shadow-glow rounded-sm flex-shrink-0">
                      P1
                    </div>
                    <div>
                      <span className="font-sans font-black text-base sm:text-lg text-white block tracking-wide">
                        Level {level} Cyber-Paladin
                      </span>
                      <span className="text-xs sm:text-sm font-sans font-bold text-emerald-400 flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                        STREAK: {HERO_DATA.mockupCharacter.streak} DAYS ({HERO_DATA.mockupCharacter.multiplier})
                      </span>
                    </div>
                  </div>
                  <Badge variant="accent" size="sm" className="flex-shrink-0">
                    ONLINE
                  </Badge>
                </div>

                {/* Bio-Calibrated HP & MP Bars */}
                <div className="space-y-4 mb-6">
                  {/* HP Bar (Food & Macros by BMI) */}
                  <div className="bg-[#161826] p-3.5 border border-red-500/50 rounded-sm relative">
                    <div className="flex flex-wrap justify-between items-center text-xs sm:text-sm font-sans font-bold mb-2 gap-2">
                      <span className="text-red-400 flex items-center gap-1.5">
                        <span>🥩 HP (FOOD &amp; MACROS)</span>
                      </span>
                      <span className="text-white font-mono text-xs sm:text-sm">{HERO_DATA.mockupCharacter.hpLabel}</span>
                    </div>
                    <div className="w-full h-3.5 bg-black border border-white/15 mb-2 overflow-hidden rounded-sm relative">
                      <div className="h-full bg-gradient-to-r from-red-600 to-red-400 w-[90%] transition-all" />
                    </div>
                    <div className="flex flex-wrap justify-between items-center text-xs font-sans text-white/80 bg-black/50 px-2.5 py-1.5 border border-white/10 rounded-sm gap-1">
                      <span className="font-bold">MACROS:</span>
                      <span className="text-red-300 font-mono font-bold text-xs">{HERO_DATA.mockupCharacter.hpMacros}</span>
                    </div>
                  </div>

                  {/* MP Bar (Sleep by Age) */}
                  <div className="bg-[#161826] p-3.5 border border-purple-500/50 rounded-sm relative">
                    <div className="flex flex-wrap justify-between items-center text-xs sm:text-sm font-sans font-bold mb-2 gap-2">
                      <span className="text-purple-400 flex items-center gap-1.5">
                        <span>🌙 MP (SLEEP &amp; RECOVERY)</span>
                      </span>
                      <span className="text-white font-mono text-xs sm:text-sm">{HERO_DATA.mockupCharacter.mpLabel}</span>
                    </div>
                    <div className="w-full h-3.5 bg-black border border-white/15 mb-2 overflow-hidden rounded-sm relative">
                      <div className="h-full bg-gradient-to-r from-purple-600 to-purple-400 w-[98%] transition-all" />
                    </div>
                    <div className="flex flex-wrap justify-between items-center text-xs font-sans text-white/80 bg-black/50 px-2.5 py-1.5 border border-white/10 rounded-sm gap-1">
                      <span className="font-bold">CYCLES:</span>
                      <span className="text-purple-300 font-mono font-bold text-xs">{HERO_DATA.mockupCharacter.mpCycles}</span>
                    </div>
                  </div>
                </div>

                {/* Main XP Bar */}
                <div className="bg-[#161826] p-4 border-2 border-[#257bf4]/60 mb-6 rounded-sm relative shadow-sm">
                  <div className="flex flex-wrap justify-between items-center text-xs sm:text-sm font-sans font-bold mb-2 gap-2">
                    <span className="text-[#257bf4] tracking-wider uppercase">
                      ⚡ XP PROGRESS (CLICK TO LEVEL UP!)
                    </span>
                    <span className="text-white font-mono text-xs sm:text-sm font-bold">
                      {xp.toLocaleString()} / {HERO_DATA.mockupCharacter.maxXp.toLocaleString()} ({xpPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-4 bg-black border border-white/20 p-0.5 rounded-sm relative overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#257bf4] via-[#3B82F6] to-cyan-400 transition-all duration-500 relative rounded-sm"
                      style={{ width: `${xpPercent}%` }}
                    >
                      <div className="absolute inset-0 bg-white/25 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Daily Quest Checklists (Interactive!) */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-sans font-black text-xs sm:text-sm uppercase tracking-wider text-[#257bf4]">
                      ⚡ ACTIVE DAILY STRATAGEM
                    </span>
                    <span className="text-xs font-sans font-bold text-white/60">
                      CLICK TO TEST
                    </span>
                  </div>

                  <div className="space-y-3 relative">
                    {floatingNotification && (
                      <div className="absolute -top-7 right-4 z-20 font-sans font-black text-sm text-emerald-400 bg-black/95 px-3.5 py-1.5 border-2 border-emerald-400 shadow-glow animate-float-up pointer-events-none rounded-sm">
                        {floatingNotification.text}
                      </div>
                    )}

                    {quests.map((quest) => (
                      <button
                        key={quest.id}
                        type="button"
                        onClick={() => toggleQuest(quest.id)}
                        className={`w-full text-left p-3.5 sm:p-4 border-2 rounded-sm transition-all flex items-center justify-between gap-3 group ${
                          quest.completed
                            ? 'bg-emerald-500/15 border-emerald-500/60 text-white/65'
                            : 'bg-[#161826] border-white/15 hover:border-[#257bf4] text-white shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 border-2 rounded-sm flex items-center justify-center transition-colors flex-shrink-0 ${
                              quest.completed
                                ? 'bg-emerald-500 border-emerald-400 text-black font-extrabold text-sm'
                                : 'bg-black border-white/40 group-hover:border-[#257bf4]'
                            }`}
                          >
                            {quest.completed && <span>✓</span>}
                          </div>
                          <span
                            className={`font-sans text-xs sm:text-sm leading-snug ${
                              quest.completed ? 'line-through text-white/60 font-medium' : 'text-white/95 font-bold'
                            }`}
                          >
                            {quest.title}
                          </span>
                        </div>
                        <span
                          className={`font-sans font-extrabold text-xs px-2.5 py-1 border rounded-sm flex-shrink-0 ${
                            quest.completed
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-[#257bf4]/20 text-[#257bf4] border-[#257bf4]/40'
                          }`}
                        >
                          +{quest.xp} XP
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Footer instructions inside mockup */}
                <div className="mt-6 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-sans font-bold text-white/60 gap-2">
                  <span>SYNCED: APPLE HEALTH • MYFITNESSPAL • WHOOP</span>
                  <span className="text-[#257bf4]">TRY IT ABOVE ↑</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
