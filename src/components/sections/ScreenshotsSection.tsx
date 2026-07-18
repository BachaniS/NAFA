'use client';

import React, { useState } from 'react';
import { SCREENSHOTS } from '@/data/content';
import { Badge } from '@/components/ui/Badge';

export const ScreenshotsSection: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<number>(0);
  const current = SCREENSHOTS[activeScreen];

  return (
    <section id="preview" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <Badge variant="primary">INTERFACE PREVIEW</Badge>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
            INSIDE THE <span className="text-[#257bf4] font-pixel text-2xl sm:text-3xl lg:text-4xl align-middle">ARENA</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
            A clean, dark-mode arcade interface designed to be viewed in seconds. Precision nutrition, biological sleep tracking, and instant habit XP.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {SCREENSHOTS.map((screen, idx) => (
            <button
              key={screen.id}
              type="button"
              onClick={() => setActiveScreen(idx)}
              className={`px-5 py-3 font-sans font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all border-2 rounded-sm flex items-center gap-2.5 ${activeScreen === idx
                ? 'bg-[#257bf4] text-white border-white shadow-glow'
                : 'bg-[#111827] text-white/75 border-white/15 hover:border-[#257bf4]/50'
                }`}
            >
              <span className="font-pixel text-xs text-[#257bf4] bg-black/40 px-2 py-0.5 rounded-sm">{idx + 1}.</span>
              {screen.title}
            </button>
          ))}
        </div>

        {/* Device & Screen Preview Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#111827] border-2 border-[#257bf4] p-8 sm:p-12 shadow-glow-strong relative rounded-sm">
          {/* Decorative Corner Brackets */}
          <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-[#257bf4]" />
          <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-[#257bf4]" />
          <span className="absolute -bottom-[5px] -left-[5px] w-3 h-3 bg-[#257bf4]" />
          <span className="absolute -bottom-[5px] -right-[5px] w-3 h-3 bg-[#257bf4]" />

          {/* Left info box */}
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="retro">{current.subtitle}</Badge>
            <h3 className="font-sans font-black text-2xl sm:text-3xl text-white leading-tight tracking-wide">
              {current.title}
            </h3>
            <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
              {current.description}
            </p>

            {/* TODO Marker notice */}
            <div className="p-4 bg-amber-500/15 border border-amber-500/50 text-amber-300 font-sans text-xs sm:text-sm rounded-sm">
              <span className="font-bold block mb-1 uppercase tracking-wider">⚡ ASSET NOTE (DEV TODO):</span>
              {current.todoAssetMarker}
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              {SCREENSHOTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveScreen(idx)}
                  className={`h-2.5 transition-all rounded-sm ${activeScreen === idx ? 'w-10 bg-[#257bf4] shadow-glow-sm' : 'w-2.5 bg-white/25'
                    }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right mockup view (High-fidelity CSS/SVG UI preview frame) */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-lg bg-[#161826] border-2 border-white/20 p-6 sm:p-8 shadow-2xl relative rounded-sm">
              {/* Phone Header bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6 text-xs font-sans font-bold text-white/60">
                <span>RESPAWN BIO-OS v1.0.4</span>
                <span className="text-emerald-400 font-bold">● BIO-METRIC SYNCED</span>
                <span>100% 🔋</span>
              </div>

              {/* Dynamic screen content based on screenType */}
              {current.screenType === 'dashboard' && (
                <div className="space-y-5 animate-float-up">
                  <div className="bg-[#111827] p-5 border-2 border-[#257bf4]/50 flex items-center gap-4 rounded-sm">
                    <div className="w-20 h-20 bg-[#257bf4] border-2 border-white flex items-center justify-center font-pixel text-sm text-white rounded-sm flex-shrink-0 shadow-glow-sm">
                      LV.42
                    </div>
                    <div className="flex-1">
                      <span className="font-sans font-black text-base text-white block">Cyber-Paladin</span>
                      <span className="font-sans font-bold text-xs text-emerald-400">Streak: 14 Days (1.5x Multiplier)</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5 font-sans font-bold text-xs">
                        <div className="bg-[#161826] p-2 border border-red-500/50 text-red-300 rounded-sm">
                          HP: 2150/2400 kcal (Target: BMI 22.4)
                        </div>
                        <div className="bg-[#161826] p-2 border border-purple-500/50 text-purple-300 rounded-sm">
                          MP: 7.8/8.0 hrs (Target: Age 24)
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center font-sans text-xs">
                    <div className="bg-[#111827] p-3 border border-white/15 rounded-sm">
                      <span className="text-red-400 block font-bold text-sm mb-0.5">PRO</span>
                      <span className="text-white font-mono font-bold text-xs">165g / 180g</span>
                    </div>
                    <div className="bg-[#111827] p-3 border border-white/15 rounded-sm">
                      <span className="text-cyan-400 block font-bold text-sm mb-0.5">CARB</span>
                      <span className="text-white font-mono font-bold text-xs">200g / 220g</span>
                    </div>
                    <div className="bg-[#111827] p-3 border border-white/15 rounded-sm">
                      <span className="text-amber-400 block font-bold text-sm mb-0.5">FAT</span>
                      <span className="text-white font-mono font-bold text-xs">55g / 65g</span>
                    </div>
                  </div>
                  <div className="bg-[#111827] p-4 border border-white/15 rounded-sm">
                    <span className="font-sans font-black text-xs text-[#257bf4] uppercase tracking-wider block mb-2">SLEEP QUALITY & RECOVERY</span>
                    <div className="flex justify-between items-center text-sm font-sans font-bold text-white">
                      <span>REM + Deep Sleep Cycles</span>
                      <span className="text-purple-400 font-bold">95% Efficiency ✓</span>
                    </div>
                  </div>
                </div>
              )}

              {current.screenType === 'quests' && (
                <div className="space-y-4 animate-float-up">
                  <div className="bg-[#111827] p-4 border-l-4 border-red-500 flex justify-between items-center rounded-sm border-y border-r border-white/10">
                    <div>
                      <span className="font-sans text-sm sm:text-base text-white block font-bold">Log Breakfast: Hit 45g Protein Target</span>
                      <span className="text-xs font-sans font-medium text-white/60">Category: HP (Nutrition & Macros)</span>
                    </div>
                    <span className="font-sans font-black text-xs sm:text-sm text-red-400">+350 XP ✓</span>
                  </div>
                  <div className="bg-[#111827] p-4 border-l-4 border-purple-500 flex justify-between items-center rounded-sm border-y border-r border-white/10">
                    <div>
                      <span className="font-sans text-sm sm:text-base text-white block font-bold">Age-Calibrated Sleep: 8.0 hrs Target</span>
                      <span className="text-xs font-sans font-medium text-white/60">Category: MP (Rest & Recovery)</span>
                    </div>
                    <span className="font-sans font-black text-xs sm:text-sm text-purple-400">+400 XP ✓</span>
                  </div>
                  <div className="bg-[#111827] p-4 border-l-4 border-emerald-500 flex justify-between items-center rounded-sm border-y border-r border-white/10">
                    <div>
                      <span className="font-sans text-sm sm:text-base text-white block font-bold">30m High-Intensity Resistance Training</span>
                      <span className="text-xs font-sans font-medium text-white/60">Category: STR & DEX</span>
                    </div>
                    <span className="font-sans font-black text-xs sm:text-sm text-emerald-400">+300 XP</span>
                  </div>
                </div>
              )}

              {current.screenType === 'radar' && (
                <div className="p-8 bg-[#111827] border border-white/15 flex flex-col items-center justify-center animate-float-up rounded-sm">
                  <div className="w-52 h-52 relative flex items-center justify-center my-4">
                    <div className="absolute inset-0 border-2 border-white/15 rotate-45 flex items-center justify-center">
                      <div className="w-36 h-36 border border-[#257bf4]/50 rotate-12 flex items-center justify-center">
                        <div className="w-24 h-24 bg-[#257bf4]/20 border-2 border-[#257bf4]" />
                      </div>
                    </div>
                    <span className="absolute top-1 font-sans font-extrabold text-xs text-red-400">HP (FOOD)</span>
                    <span className="absolute bottom-1 font-sans font-extrabold text-xs text-purple-400">MP (SLEEP)</span>
                    <span className="absolute left-1 font-sans font-extrabold text-xs text-emerald-400">DEX 34</span>
                    <span className="absolute right-1 font-sans font-extrabold text-xs text-blue-400">INT 39</span>
                  </div>
                  <span className="font-sans text-xs sm:text-sm text-white/75 mt-4 text-center leading-relaxed max-w-sm">
                    Biological Radar: Correlating HP Macro intake & MP Sleep with physical attribute performance
                  </span>
                </div>
              )}

              {current.screenType === 'oracle' && (
                <div className="space-y-4 animate-float-up font-sans">
                  <div className="bg-[#111827] p-4 border border-emerald-500/60 rounded-sm relative shadow-glow-sm">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-xs font-bold">
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        ORACLE STRATAGEM SCAN
                      </span>
                      <span className="text-white/60">RADAR: STR LV.28</span>
                    </div>
                    <span className="text-xs font-bold text-white block mb-1">RECOMMENDED WORKOUT: PUSH HYPERTROPHY</span>
                    <p className="text-[11px] text-white/80 leading-relaxed font-mono">
                      "High REM sleep efficiency detected (95%). Chest & Tricep volume lagging. Prescribing 4x8 Incline Dumbbell Press @ RPE 8.5."
                    </p>
                  </div>

                  <div className="bg-[#111827] p-4 border border-cyan-500/60 rounded-sm relative shadow-glow-sm">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-xs font-bold">
                      <span className="text-cyan-400">🥗 DIETARY LIMIT MEAL PLAN</span>
                      <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-sm text-[10px] font-black uppercase">🥑 KETO / LOW-CARB</span>
                    </div>
                    <div className="text-xs font-bold text-white mb-1">Post-Workout Mission Feast</div>
                    <p className="text-[11px] text-white/80 leading-relaxed font-mono mb-2">
                      Wild Salmon Fillet (220g) + Garlic Asparagus + Macadamia Crushed Butter
                    </p>
                    <div className="flex gap-2 text-[10px] font-mono font-bold">
                      <span className="bg-black/50 px-2 py-1 rounded-sm text-red-300">HP: 740 kcal</span>
                      <span className="bg-black/50 px-2 py-1 rounded-sm text-blue-300">PRO: 54g</span>
                      <span className="bg-black/50 px-2 py-1 rounded-sm text-amber-300">FAT: 56g</span>
                      <span className="bg-black/50 px-2 py-1 rounded-sm text-emerald-300">CARB: 6g</span>
                    </div>
                  </div>
                </div>
              )}

              {current.screenType === 'loot' && (
                <div className="grid grid-cols-2 gap-4 animate-float-up">
                  <div className="bg-[#111827] p-4 border-2 border-[#257bf4] text-center rounded-sm">
                    <div className="w-14 h-14 bg-[#257bf4]/20 mx-auto border border-[#257bf4] flex items-center justify-center font-pixel text-sm text-white mb-3 rounded-sm">
                      🥩
                    </div>
                    <span className="font-sans font-black text-sm sm:text-base text-white block">Macro Master</span>
                    <span className="text-xs font-sans font-bold text-[#257bf4] uppercase">30-DAY HP STREAK</span>
                  </div>
                  <div className="bg-[#111827] p-4 border border-white/15 text-center rounded-sm">
                    <div className="w-14 h-14 bg-purple-500/20 mx-auto border border-purple-500/40 flex items-center justify-center font-pixel text-sm text-white mb-3 rounded-sm">
                      🌙
                    </div>
                    <span className="font-sans font-black text-sm sm:text-base text-white block">Chrono-Sleeper</span>
                    <span className="text-xs font-sans font-bold text-purple-400 uppercase">AGE TARGET MET</span>
                  </div>
                  <div className="col-span-2 bg-[#111827] p-4 border border-white/15 flex justify-between items-center rounded-sm">
                    <span className="font-sans font-bold text-sm sm:text-base text-white">Title: &quot;Bio-Optimized Paladin&quot;</span>
                    <Badge variant="success" size="sm">ACTIVE</Badge>
                  </div>
                </div>
              )}

              {/* Bottom mockup bar */}
              <div className="mt-6 pt-4 border-t border-white/15 flex justify-between text-xs font-sans font-bold text-white/50">
                <span>[TODO: SWAP WITH ASSET]</span>
                <span>RESPAWN BIO-OS PREVIEW</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
