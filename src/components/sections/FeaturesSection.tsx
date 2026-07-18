'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const FeaturesSection: React.FC = () => {
  // Interactive demo states inside feature cards for maximum WOW factor
  const [selectedBmiGoal, setSelectedBmiGoal] = useState<'recomp' | 'cut' | 'bulk'>('recomp');
  const [selectedAgeBracket, setSelectedAgeBracket] = useState<'18-35' | '13-17' | '36-60'>('18-35');
  const [selectedCoachTab, setSelectedCoachTab] = useState<'workout' | 'meal'>('workout');
  const [selectedDietaryLimit, setSelectedDietaryLimit] = useState<'standard' | 'keto' | 'vegan' | 'halal'>('standard');
  const [selectedWorkoutFocus, setSelectedWorkoutFocus] = useState<'push' | 'pull' | 'legs'>('push');

  const workoutCoachConfigs = {
    push: {
      title: 'Heavy Hypertrophy Push (Chest & Triceps)',
      reason: 'Scan: High REM recovery (95%) + Lagging STR on your 30-Day Radar. Safe to push close to failure without overtraining debuff.',
      exercises: [
        { name: 'Incline Dumbbell Press', sets: '4 Sets × 8-10 Reps', rpe: 'RPE 8.5' },
        { name: 'Weighted Dip (Titanium Chain)', sets: '3 Sets × 10-12 Reps', rpe: 'RPE 8.0' },
        { name: 'Overhead Cable Tricep Extension', sets: '3 Sets × 15 Reps (Pump)', rpe: 'RPE 9.0' },
      ],
      xpBonus: '+450 STR XP • +15% Chest Hypertrophy Multiplier',
    },
    pull: {
      title: 'Back Thickness & Bicep Peak Pull',
      reason: 'Scan: Posture debuff detected from desk sitting. Prioritizing thoracic extension & bicep mechanical tension.',
      exercises: [
        { name: 'Chest-Supported T-Bar Row', sets: '4 Sets × 8 Reps (Heavy)', rpe: 'RPE 9.0' },
        { name: 'Neutral-Grip Lat Pulldown', sets: '3 Sets × 10-12 Reps', rpe: 'RPE 8.0' },
        { name: 'Incline Dumbbell Curl (Deep Stretch)', sets: '3 Sets × 12-15 Reps', rpe: 'RPE 9.0' },
      ],
      xpBonus: '+420 STR XP • +10 DEX XP (Posture Correction)',
    },
    legs: {
      title: 'Power Paladin Lower Body Quad Sweep',
      reason: 'Scan: STM endurance high (Level 45). Prescribing compound lower-body loading to trigger systemic testosterone response.',
      exercises: [
        { name: 'Safety Bar Squat OR Hack Squat', sets: '4 Sets × 6-8 Reps', rpe: 'RPE 8.5' },
        { name: 'Romanian Deadlift (Hamstring Focus)', sets: '3 Sets × 8-10 Reps', rpe: 'RPE 8.0' },
        { name: 'Leg Extension & Curl Superset', sets: '3 Sets × 15 Reps', rpe: 'RPE 9.5' },
      ],
      xpBonus: '+550 STR XP • Unlocks Heavy Leg Armor Tier',
    },
  };

  const mealCoachConfigs = {
    standard: {
      label: 'Standard / High-Pro',
      title: 'Paladin Prime Beast Feast',
      calories: '2,400 kcal (Matches BMI Goal)',
      macros: 'PRO: 180g • CARB: 220g • FAT: 65g',
      meal: 'Grass-Fed Sirloin Steak (250g) + Sweet Potato Mash (300g) + Grilled Asparagus & Garlic Butter',
      notes: 'Optimal insulin sensitivity window post-workout. Restores 100% muscle glycogen.',
    },
    keto: {
      label: '🥑 Keto / Low-Carb',
      title: 'Ketogenic Cyber-Fuel Protocol',
      calories: '2,400 kcal (Matches BMI Goal)',
      macros: 'PRO: 175g • CARB: 18g (Net) • FAT: 180g',
      meal: 'Wild-Caught Atlantic Salmon (280g) + Macadamia Nut Butter Sauce + Avocado & Pecan Crunch Salad',
      notes: 'Maintains deep nutritional ketosis while guaranteeing exact amino acid requirements for muscle repair.',
    },
    vegan: {
      label: '🌱 100% Vegan',
      title: 'Botanical Paladin Power Bowl',
      calories: '2,400 kcal (Matches BMI Goal)',
      macros: 'PRO: 165g • CARB: 260g • FAT: 55g',
      meal: 'Organic Fermented Tempeh & Edamame Stir-Fry + Black Forbidden Rice + Hemp Seed Tahini Drizzle',
      notes: 'Complete essential amino acid profile (PDCAAS 1.0) with anti-inflammatory phytonutrient recovery boost.',
    },
    halal: {
      label: '🌙 Certified Halal',
      title: 'Halal Warrior Recovery Platter',
      calories: '2,400 kcal (Matches BMI Goal)',
      macros: 'PRO: 185g • CARB: 210g • FAT: 60g',
      meal: 'Charcoal-Grilled Halal Chicken Thigh Skewers (300g) + Turmeric Saffron Quinoa + Garlic Labneh Sauce',
      notes: '100% certified Halal sourcing guardrail locked. Maximizes protein absorption rate post-training.',
    },
  };


  const bmiConfigs = {
    cut: {
      label: 'Fat Loss Cut (BMI 24.8)',
      calories: '1,950 kcal',
      macros: 'PRO: 185g • CARB: 140g • FAT: 50g',
      hpRefillRate: '100% HP Target achieved at calorie limit without muscle loss debuff.',
    },
    recomp: {
      label: 'Lean Recomp (BMI 22.4)',
      calories: '2,400 kcal',
      macros: 'PRO: 180g • CARB: 220g • FAT: 65g',
      hpRefillRate: 'Balanced HP regeneration. +15% passive Strength XP multiplier.',
    },
    bulk: {
      label: 'Hypertrophy Bulk (BMI 21.1)',
      calories: '3,100 kcal',
      macros: 'PRO: 210g • CARB: 340g • FAT: 85g',
      hpRefillRate: 'Maximum HP pool expansion. Unlocks Heavy Armor strength tier.',
    },
  };

  const ageSleepConfigs = {
    '13-17': {
      label: 'Youth Athlete (Age 13-17)',
      targetHours: '9.0 - 10.0 Hours',
      remTarget: '2.5 Hours REM',
      mpBenefit: 'Maximum Mana capacity. 100% growth hormone recovery boost.',
    },
    '18-35': {
      label: 'Prime Grinder (Age 18-35)',
      targetHours: '7.5 - 8.5 Hours',
      remTarget: '2.0 Hours REM',
      mpBenefit: 'Optimal cognitive spellcasting. Recharges 100% MP for deep focus work.',
    },
    '36-60': {
      label: 'Veteran Paladin (Age 36-60)',
      targetHours: '7.0 - 8.0 Hours',
      remTarget: '1.8 Hours REM',
      mpBenefit: 'Precision circadian calibration to prevent brain fog debuffs.',
    },
  };

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#1A1B26] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#257bf4]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28">
          <Badge variant="primary" className="mb-4">
            HEVY-INSPIRED Z-SPLIT ARCHITECTURE
          </Badge>
          <h2 className="font-pixel text-2xl sm:text-3xl lg:text-4xl text-white tracking-wide mb-6 leading-tight">
            A FITNESS RPG THAT <span className="text-[#257bf4]">JUST WORKS</span>.
          </h2>
          <p className="font-mono text-lg sm:text-xl text-white/80 leading-relaxed">
            Everything you need to log your biological fueling, conquer your sleep targets, and turn daily real-life discipline into tangible character attributes.
          </p>
        </div>

        {/* Feature Split 1: Bio-Calibrated HP (Nutrition & Macros by BMI) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Visual: Interactive Macro & BMI HUD */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-[#111827] border-2 border-red-500/60 p-6 sm:p-8 rounded-sm shadow-glow relative">
              <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-red-500" />
              <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-red-500" />
              <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-red-500 animate-pulse" />
                  <span className="font-sans font-black text-base sm:text-lg text-white">
                    HP FUEL &amp; MACRO CALIBRATOR
                  </span>
                </div>
                <Badge variant="accent" size="sm">BMI CALIBRATED</Badge>
              </div>

              {/* Goal Selector Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {(['cut', 'recomp', 'bulk'] as const).map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setSelectedBmiGoal(goal)}
                    className={`p-2.5 rounded-sm font-sans font-bold text-xs sm:text-sm uppercase transition-all ${
                      selectedBmiGoal === goal
                        ? 'bg-red-500 text-black shadow-glow'
                        : 'bg-[#161826] text-white/70 hover:text-white border border-white/15'
                    }`}
                  >
                    {goal === 'cut' ? '🔥 Fat Cut' : goal === 'recomp' ? '⚖️ Recomp' : '💪 Hyper Bulk'}
                  </button>
                ))}
              </div>

              {/* Live Calibrated Target Display */}
              <div className="bg-[#161826] p-5 border border-red-500/40 rounded-sm space-y-4 mb-6">
                <div className="flex justify-between items-center font-sans">
                  <span className="font-extrabold text-sm text-red-400">TARGET CALORIES:</span>
                  <span className="font-mono font-black text-xl text-white">{bmiConfigs[selectedBmiGoal].calories}</span>
                </div>
                <div className="w-full h-3 bg-black rounded-sm overflow-hidden border border-white/20">
                  <div className="h-full bg-gradient-to-r from-red-600 to-red-400 w-[92%]" />
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm font-sans pt-2 border-t border-white/10">
                  <span className="text-white/80 font-bold">EXACT MACRO TARGET:</span>
                  <span className="text-red-300 font-mono font-bold">{bmiConfigs[selectedBmiGoal].macros}</span>
                </div>
              </div>

              <p className="font-sans text-xs sm:text-sm text-white/90 bg-black/60 p-3.5 border-l-4 border-red-500 rounded-r-sm leading-relaxed">
                <strong>SYSTEM MESSAGE:</strong> {bmiConfigs[selectedBmiGoal].hpRefillRate}
              </p>
            </div>
          </div>

          {/* Right Copy: Hevy Checklist Style */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <div className="space-y-2">
              <Badge variant="secondary" className="text-red-400 border-red-500/40">
                HP • HEALTH POINTS ENGINE
              </Badge>
              <h3 className="font-pixel text-lg sm:text-2xl text-white tracking-wide leading-relaxed">
                Log Your Biological Fueling
              </h3>
              <p className="font-mono text-base sm:text-lg text-white/80 leading-relaxed pt-1">
                Your HP bar isn&apos;t just arbitrary numbers. It tracks exact daily calories and macro splits (Protein, Carbohydrates, and FAT) calibrated dynamically to your BMI and physique goals.
              </p>
            </div>

            {/* Checklist */}
            <ul className="space-y-3.5 pt-2">
              {[
                'BMI-Calibrated Daily Calorie Target (Cut, Maintenance, Bulk)',
                'Instant Barcode Scanner & Verified Whole Foods Database',
                'Exact Protein, Carbohydrate, & FAT Macro Split Tracking',
                'Automatic HP Pool Recovery & Starvation Prevention Alerts',
                'Complete Caloric & Nutritional History Charting',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 font-sans font-bold text-sm sm:text-base text-white/90">
                  <span className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center text-red-400 flex-shrink-0 mt-0.5 text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feature Split 2: Recharge MP with Chrono-Sleep (Age-Calibrated Rest) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Copy: Hevy Checklist Style */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <Badge variant="secondary" className="text-purple-400 border-purple-500/40">
                MP • MANA POINTS ENGINE
              </Badge>
              <h3 className="font-pixel text-lg sm:text-2xl text-white tracking-wide leading-relaxed">
                Recharge MP with Chrono-Sleep
              </h3>
              <p className="font-mono text-base sm:text-lg text-white/80 leading-relaxed pt-1">
                Sleep is your mana. Calibrated directly to your biological age bracket, Respawn tracks deep physical recovery and REM cognitive cycles so you wake up at 100% MP every morning.
              </p>
            </div>

            <ul className="space-y-3.5 pt-2">
              {[
                'Age-Calibrated Sleep Duration Requirements (Youth, Prime, Veteran)',
                'REM & Deep Sleep Efficiency Scoring (Recovery Multipliers)',
                'Seamless Wearable Sync (Apple Health, Whoop, Oura Ring)',
                'Morning MP Recharge Notification & Brain Fog Prevention',
                'Bedtime Routine Stratagems & Circadian Alignment Alerts',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 font-sans font-bold text-sm sm:text-base text-white/90">
                  <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500 flex items-center justify-center text-purple-400 flex-shrink-0 mt-0.5 text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Visual: Interactive Chrono-Sleep Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#111827] border-2 border-purple-500/60 p-6 sm:p-8 rounded-sm shadow-glow relative">
              <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-purple-500" />
              <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-purple-500" />
              <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-purple-500 animate-pulse" />
                  <span className="font-sans font-black text-base sm:text-lg text-white">
                    CHRONO-SLEEP &amp; MANA RECOVERY
                  </span>
                </div>
                <Badge variant="accent" size="sm" className="bg-purple-500 text-white">AGE CALIBRATED</Badge>
              </div>

              {/* Age Selector Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {(['13-17', '18-35', '36-60'] as const).map((age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => setSelectedAgeBracket(age)}
                    className={`p-2.5 rounded-sm font-sans font-bold text-xs sm:text-sm transition-all ${
                      selectedAgeBracket === age
                        ? 'bg-purple-500 text-white shadow-glow'
                        : 'bg-[#161826] text-white/70 hover:text-white border border-white/15'
                    }`}
                  >
                    Age {age}
                  </button>
                ))}
              </div>

              {/* Sleep Target Display */}
              <div className="bg-[#161826] p-5 border border-purple-500/40 rounded-sm space-y-4 mb-6">
                <div className="flex justify-between items-center font-sans">
                  <span className="font-extrabold text-sm text-purple-400">TARGET DURATION:</span>
                  <span className="font-mono font-black text-xl text-white">{ageSleepConfigs[selectedAgeBracket].targetHours}</span>
                </div>
                <div className="w-full h-3 bg-black rounded-sm overflow-hidden border border-white/20">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-purple-400 w-[95%]" />
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm font-sans pt-2 border-t border-white/10">
                  <span className="text-white/80 font-bold">COGNITIVE REM TARGET:</span>
                  <span className="text-purple-300 font-mono font-bold">{ageSleepConfigs[selectedAgeBracket].remTarget}</span>
                </div>
              </div>

              <p className="font-sans text-xs sm:text-sm text-white/90 bg-black/60 p-3.5 border-l-4 border-purple-500 rounded-r-sm leading-relaxed">
                <strong>BIOLOGICAL FEEDBACK:</strong> {ageSleepConfigs[selectedAgeBracket].mpBenefit}
              </p>
            </div>
          </div>
        </div>

        {/* Feature Split 3: Measure Progress & Attribute Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Visual: RPG Attribute Chart Mockup */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-[#111827] border-2 border-[#257bf4]/60 p-6 sm:p-8 rounded-sm shadow-glow relative">
              <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-[#257bf4]" />
              <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-[#257bf4]" />
              <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
                <span className="font-sans font-black text-base sm:text-lg text-white">
                  ⚡ 30-DAY BIOLOGICAL RADAR
                </span>
                <Badge variant="primary" size="sm">LIVE PROGRESS</Badge>
              </div>

              {/* Stat progress bars */}
              <div className="space-y-4 font-sans">
                {[
                  { name: 'STRENGTH (STR)', level: 'Level 28', progress: 75, color: 'bg-orange-500', text: 'text-orange-400' },
                  { name: 'DEXTERITY (DEX)', level: 'Level 34', progress: 60, color: 'bg-emerald-500', text: 'text-emerald-400' },
                  { name: 'SPEED (SPD)', level: 'Level 31', progress: 82, color: 'bg-cyan-500', text: 'text-cyan-400' },
                  { name: 'STAMINA (STM)', level: 'Level 45', progress: 88, color: 'bg-amber-500', text: 'text-amber-400' },
                  { name: 'INTELLIGENCE (INT)', level: 'Level 39', progress: 45, color: 'bg-blue-500', text: 'text-blue-400' },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-[#161826] p-3.5 border border-white/10 rounded-sm">
                    <div className="flex justify-between items-center text-xs sm:text-sm font-bold mb-1.5">
                      <span className={stat.text}>{stat.name}</span>
                      <span className="text-white font-mono">{stat.level} ({stat.progress}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-black rounded-sm overflow-hidden">
                      <div className={`h-full ${stat.color} transition-all`} style={{ width: `${stat.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Copy: Hevy Checklist Style */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <div className="space-y-2">
              <Badge variant="primary">
                STAT RADAR &amp; ANALYTICS
              </Badge>
              <h3 className="font-pixel text-lg sm:text-2xl text-white tracking-wide leading-relaxed">
                Measure Biological Progress
              </h3>
              <p className="font-mono text-base sm:text-lg text-white/80 leading-relaxed pt-1">
                Staying motivated is effortless when your real-world gains are visualized right in front of you. Watch your physical workouts and nutrition directly inflate your character attributes.
              </p>
            </div>

            <ul className="space-y-3.5 pt-2">
              {[
                'Advanced 30-Day Attribute & Radar Progress Charts',
                'Personal Records & 1-Rep Max Calculation Engine',
                'Correlation Analysis: Sleep Quality vs Workout Strength',
                'Create Your Own Custom Habits & Stratagem Checklists',
                'Complete Exercise & Biological Input History',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 font-sans font-bold text-sm sm:text-base text-white/90">
                  <span className="w-6 h-6 rounded-full bg-[#257bf4]/20 border border-[#257bf4] flex items-center justify-center text-[#257bf4] flex-shrink-0 mt-0.5 text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feature Split 4: Autonomous AI Bio-Coach & Stratagem Oracle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Copy: AI Coach Explainer */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <Badge variant="success" className="border-emerald-500/50 text-emerald-300">
                ORACLE • AI STRATAGEM ENGINE
              </Badge>
              <h3 className="font-pixel text-lg sm:text-2xl text-white tracking-wide leading-relaxed">
                Autonomous AI Bio-Coach
              </h3>
              <p className="font-mono text-base sm:text-lg text-white/80 leading-relaxed pt-1">
                No static, generic PDF programs. The Respawn AI Oracle constantly scans your attribute progression, sleep efficiency, and muscle recovery, acting as your 24/7 personal trainer and nutritionist.
              </p>
            </div>

            <ul className="space-y-3.5 pt-2">
              {[
                'Real-Time Attribute Scan: Reads lagging STR/DEX levels against overnight sleep recovery',
                'Prescriptive Workout Stratagems: Recommends precise exercises, sets, and RPE progressive overload',
                'Macro-Calibrated Meal Plans: Calculates portion weights to exactly fulfill your daily HP budget',
                'Strict Dietary Limit Guardrails: Supports Keto, Vegan, Halal, Gluten-Free, and custom allergies',
                'Zero Decision Fatigue: Wake up, inspect your personalized mission briefing, and execute',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 font-sans font-bold text-sm sm:text-base text-white/90">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5 text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Visual: Interactive AI Oracle HUD */}
          <div className="lg:col-span-6">
            <div className="bg-[#111827] border-2 border-emerald-500/60 p-6 sm:p-8 rounded-sm shadow-glow relative">
              <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-emerald-500" />
              <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-emerald-500" />
              
              <div className="flex flex-wrap items-center justify-between pb-4 border-b border-white/15 mb-6 gap-2">
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-sans font-black text-base sm:text-lg text-white">
                    ORACLE AI COACHING HUB
                  </span>
                </div>
                <Badge variant="success" size="sm" pulse>BIOMETRIC SYNCED</Badge>
              </div>

              {/* Mode Switch Tabs: Workout vs Meal Planner */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setSelectedCoachTab('workout')}
                  className={`py-3 px-4 rounded-sm font-sans font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
                    selectedCoachTab === 'workout'
                      ? 'bg-emerald-500 text-black border-emerald-400 shadow-glow'
                      : 'bg-[#161826] text-white/70 hover:text-white border-white/15'
                  }`}
                >
                  <span>🏋️ NEXT WORKOUT</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCoachTab('meal')}
                  className={`py-3 px-4 rounded-sm font-sans font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
                    selectedCoachTab === 'meal'
                      ? 'bg-cyan-500 text-black border-cyan-400 shadow-glow'
                      : 'bg-[#161826] text-white/70 hover:text-white border-white/15'
                  }`}
                >
                  <span>🥗 DIETARY LIMIT MEALS</span>
                </button>
              </div>

              {/* Workout Recommendation Tab Content */}
              {selectedCoachTab === 'workout' && (
                <div className="space-y-5 animate-float-up">
                  <div className="bg-[#161826] p-4 border border-emerald-500/40 rounded-sm">
                    <span className="text-xs font-mono font-bold text-emerald-400 block mb-1">
                      ● BIO-SCAN LOG: READINESS LEVEL PRIME
                    </span>
                    <p className="text-xs text-white/80 font-mono leading-relaxed">
                      {workoutCoachConfigs[selectedWorkoutFocus].reason}
                    </p>
                  </div>

                  {/* Focus Sub-selector */}
                  <div className="grid grid-cols-3 gap-2">
                    {(['push', 'pull', 'legs'] as const).map((focus) => (
                      <button
                        key={focus}
                        type="button"
                        onClick={() => setSelectedWorkoutFocus(focus)}
                        className={`p-2 rounded-sm font-sans font-bold text-xs uppercase transition-all ${
                          selectedWorkoutFocus === focus
                            ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500'
                            : 'bg-black/40 text-white/60 hover:text-white border border-white/10'
                        }`}
                      >
                        {focus === 'push' ? '💪 Push Day' : focus === 'pull' ? '🔙 Pull Day' : '🦵 Leg Sweep'}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#161826] p-5 border border-white/15 rounded-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-white/10 pb-3">
                      <span className="font-sans font-black text-sm text-white">
                        {workoutCoachConfigs[selectedWorkoutFocus].title}
                      </span>
                      <span className="font-mono text-xs text-emerald-400 font-bold">RECOMMENDED</span>
                    </div>

                    <div className="space-y-3 font-sans">
                      {workoutCoachConfigs[selectedWorkoutFocus].exercises.map((ex, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-black/50 p-3 rounded-sm border border-white/10 text-xs sm:text-sm">
                          <div>
                            <span className="font-bold text-white block">{ex.name}</span>
                            <span className="font-mono text-xs text-white/60">{ex.sets}</span>
                          </div>
                          <span className="font-mono font-bold text-emerald-400 bg-emerald-500/20 px-2 py-1 rounded-sm border border-emerald-500/40">
                            {ex.rpe}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 text-center text-xs font-sans font-black text-amber-300 bg-amber-500/10 p-2.5 rounded-sm border border-amber-500/30">
                      🎯 REWARD: {workoutCoachConfigs[selectedWorkoutFocus].xpBonus}
                    </div>
                  </div>
                </div>
              )}

              {/* Meal Plan & Dietary Limit Tab Content */}
              {selectedCoachTab === 'meal' && (
                <div className="space-y-5 animate-float-up">
                  <div className="bg-[#161826] p-4 border border-cyan-500/40 rounded-sm">
                    <span className="text-xs font-mono font-bold text-cyan-400 block mb-1">
                      ● DIETARY GUARDRAILS: ACTIVE &amp; VERIFIED
                    </span>
                    <p className="text-xs text-white/80 font-mono leading-relaxed">
                      Meal recommendations dynamically scale portions to hit your exact <strong>2,400 kcal HP goal</strong> without violating your strict personal or religious dietary limits.
                    </p>
                  </div>

                  {/* Dietary Limit Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['standard', 'keto', 'vegan', 'halal'] as const).map((diet) => (
                      <button
                        key={diet}
                        type="button"
                        onClick={() => setSelectedDietaryLimit(diet)}
                        className={`p-2 rounded-sm font-sans font-bold text-[11px] uppercase transition-all ${
                          selectedDietaryLimit === diet
                            ? 'bg-cyan-500 text-black shadow-glow font-black'
                            : 'bg-black/40 text-white/60 hover:text-white border border-white/10'
                        }`}
                      >
                        {mealCoachConfigs[diet].label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#161826] p-5 border border-white/15 rounded-sm space-y-4">
                    <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-3 gap-2">
                      <span className="font-sans font-black text-sm text-white">
                        {mealCoachConfigs[selectedDietaryLimit].title}
                      </span>
                      <span className="font-mono text-xs font-bold text-red-400 bg-red-500/20 px-2 py-0.5 rounded-sm border border-red-500/40">
                        {mealCoachConfigs[selectedDietaryLimit].calories}
                      </span>
                    </div>

                    <div className="bg-black/60 p-4 rounded-sm border border-cyan-500/30 text-xs sm:text-sm font-sans text-white/90 leading-relaxed font-bold">
                      🍽️ {mealCoachConfigs[selectedDietaryLimit].meal}
                    </div>

                    <div className="flex justify-between items-center bg-[#111827] p-3 rounded-sm border border-white/10 font-mono text-xs">
                      <span className="text-white/70 font-bold">CALIBRATED MACRO SPLIT:</span>
                      <span className="text-cyan-300 font-bold">{mealCoachConfigs[selectedDietaryLimit].macros}</span>
                    </div>

                    <div className="pt-2 text-xs font-sans text-white/80 bg-cyan-500/10 p-2.5 rounded-sm border border-cyan-500/30 leading-relaxed">
                      <strong>AI ORACLE RATIONALE:</strong> {mealCoachConfigs[selectedDietaryLimit].notes}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature Split 5: Join the Community Arena & Guild Raids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <Badge variant="accent">
                GUILDS &amp; COMMUNITY ARENA
              </Badge>
              <h3 className="font-pixel text-lg sm:text-2xl text-white tracking-wide leading-relaxed">
                Join the Community Arena
              </h3>
              <p className="font-mono text-base sm:text-lg text-white/80 leading-relaxed pt-1">
                Follow, party up, and compete with other athletes globally. Form a 20-person guild and pool your collective workout minutes and sleep streaks to defeat weekly bosses.
              </p>
            </div>

            <ul className="space-y-3.5 pt-2">
              {[
                'Follow & Party Up with Friends and Fellow Grinders',
                'Cheer On Daily Streaks with High-Five & Mana Boosts',
                'Share Custom Stratagem Checklists & Macro Routines',
                'Compete on Weekly Guild & Individual Attribute Leaderboards',
                'Weekly Co-Op Raids: "The Sedentary Behemoth (500m Required)"',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 font-sans font-bold text-sm sm:text-base text-white/90">
                  <span className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5 text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Visual: Guild Raid Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#111827] border-2 border-cyan-500/60 p-6 sm:p-8 rounded-sm shadow-glow relative">
              <span className="absolute -top-[5px] -left-[5px] w-3 h-3 bg-cyan-500" />
              <span className="absolute -top-[5px] -right-[5px] w-3 h-3 bg-cyan-500" />
              <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
                <span className="font-sans font-black text-base sm:text-lg text-white flex items-center gap-2">
                  <span>🛡️ ACTIVE GUILD RAID</span>
                </span>
                <Badge variant="accent" size="sm">20/20 MEMBERS ONLINE</Badge>
              </div>

              <div className="bg-[#161826] p-5 border border-cyan-500/40 rounded-sm mb-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-sans font-black text-base text-white">THE SEDENTARY BEHEMOTH</span>
                  <span className="font-mono text-sm font-bold text-red-400">BOSS HP: 14,200 / 50,000</span>
                </div>
                <div className="w-full h-4 bg-black rounded-sm overflow-hidden border border-white/20 relative">
                  <div className="h-full bg-gradient-to-r from-red-600 to-amber-500 w-[28%]" />
                </div>
                <p className="font-sans text-xs sm:text-sm text-white/80">
                  Your Guild has pooled <strong>420 active workout minutes</strong> and <strong>160 hours of age-calibrated sleep</strong> today!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#161826] border border-white/10 rounded-sm text-center">
                  <span className="block font-sans font-bold text-xs text-cyan-400">TOP CONTRIBUTOR</span>
                  <span className="block font-sans font-black text-sm text-white mt-0.5">SwolePaladin (+85m)</span>
                </div>
                <div className="p-3 bg-[#161826] border border-white/10 rounded-sm text-center">
                  <span className="block font-sans font-bold text-xs text-emerald-400">RAID LOOT REWARD</span>
                  <span className="block font-sans font-black text-sm text-white mt-0.5">+500 XP &amp; Titanium Helm</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Split 6: Apple Watch, WearOS & Desktop Web Arena (Hevy Ecosystem Section) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 pt-10 border-t border-white/15">
          {/* Watch Card */}
          <div className="bg-[#111827] border-2 border-white/15 p-8 rounded-sm relative hover:border-[#257bf4] transition-colors">
            <Badge variant="secondary" className="mb-4">
              WEARABLE ECOSYSTEM
            </Badge>
            <h4 className="font-pixel text-base sm:text-lg text-white mb-3 leading-relaxed">
              Apple Watch &amp; WearOS
            </h4>
            <p className="font-mono text-base text-white/80 mb-6 leading-relaxed">
              Leave your phone in the locker room. Track sets, heart rate zones, and sleep cycles completely offline from your wrist.
            </p>
            <ul className="space-y-2.5 font-sans font-bold text-sm text-white/90">
              <li className="flex items-center gap-2.5"><span className="text-[#257bf4]">✓</span> Glancable HP &amp; MP Wrist Complications</li>
              <li className="flex items-center gap-2.5"><span className="text-[#257bf4]">✓</span> Automatic Rest Timers &amp; Haptic Alerts</li>
              <li className="flex items-center gap-2.5"><span className="text-[#257bf4]">✓</span> Custom Cyberpunk Watch Faces</li>
            </ul>
          </div>

          {/* Desktop Web Card */}
          <div className="bg-[#111827] border-2 border-white/15 p-8 rounded-sm relative hover:border-[#257bf4] transition-colors">
            <Badge variant="primary" className="mb-4">
              DESKTOP COMMAND CENTER
            </Badge>
            <h4 className="font-pixel text-base sm:text-lg text-white mb-3 leading-relaxed">
              Also on Desktop Web
            </h4>
            <p className="font-mono text-base text-white/80 mb-6 leading-relaxed">
              Use Respawn on your desktop for a big-screen view of your multi-week attribute radar, guild raids, and habit progression.
            </p>
            <ul className="space-y-2.5 font-sans font-bold text-sm text-white/90">
              <li className="flex items-center gap-2.5"><span className="text-emerald-400">✓</span> Full Web Command Center → <code className="text-[#257bf4]">respawn.gg</code></li>
              <li className="flex items-center gap-2.5"><span className="text-emerald-400">✓</span> Create &amp; Plan Multi-Week Stratagem Programs</li>
              <li className="flex items-center gap-2.5"><span className="text-emerald-400">✓</span> Export Raw CSV Health &amp; Macro Analytics</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
