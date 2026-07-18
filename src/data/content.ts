export interface Quest {
  id: string;
  title: string;
  category: 'workout' | 'nutrition' | 'study' | 'wellness';
  xp: number;
  completed: boolean;
}

export interface StatItem {
  id: string;
  code: string;
  name: string;
  level: number;
  progress: number;
  habits: string[];
  benefit: string;
  colorClass: string;
  bgClass: string;
  calibration?: string;
  specialMetrics?: string[];
}

export interface FeatureItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlight: string;
  gridSpan?: string;
}

export interface ScreenshotItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  todoAssetMarker: string;
  screenType: 'dashboard' | 'quests' | 'radar' | 'oracle' | 'loot';
}

export interface TestimonialItem {
  id: string;
  name: string;
  avatarText: string;
  levelAndClass: string;
  quote: string;
  statsGain: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_BRAND = {
  name: 'RESPAWN',
  tagline: 'Your real life is the RPG. Time to grind.',
  version: 'v1.0.4-BETA',
  discordUrl: 'https://discord.gg/placeholder',
  appStoreUrl: '#todo-app-store', // [TODO: Insert official Apple App Store link]
  googlePlayUrl: '#todo-google-play', // [TODO: Insert official Google Play Store link]
};

export const HERO_DATA = {
  badge: 'SEASON 1: AWAKENING IS LIVE',
  headline: 'YOUR REAL LIFE IS THE RPG. TIME TO GRIND.',
  subheadline:
    'Level up by logging workouts, healthy food consumption, deep focus, and age-calibrated sleep. Turn daily discipline into real character progression.',
  ctaPrimary: 'Download App Free',
  ctaSecondary: 'Join Beta Discord',
  mockupCharacter: {
    name: 'PlayerOne',
    title: 'Level 42 Cyber-Paladin',
    hp: 2150,
    maxHp: 2400,
    hpLabel: '2,150 / 2,400 kcal (Target: Lean Recomp • BMI 22.4)',
    hpMacros: 'PRO: 165g/180g • CARB: 200g/220g • FAT: 55g/65g',
    mp: 7.8,
    maxMp: 8.0,
    mpLabel: '7.8 / 8.0 Hours (Age 24 Calibrated Target)',
    mpCycles: 'Deep Sleep: 2.2h • REM: 1.9h • Quality: 95%',
    xp: 8450,
    maxXp: 10000,
    streak: 14,
    multiplier: '1.5x XP',
  },
  initialQuests: [
    {
      id: 'q1',
      title: 'Log Nutrition: Hit Daily Macro Target (180g Protein)',
      category: 'nutrition',
      xp: 350,
      completed: false,
    },
    {
      id: 'q2',
      title: 'Rest & Recovery: Log Age-Calibrated Sleep (8.0 hrs)',
      category: 'wellness',
      xp: 400,
      completed: true,
    },
    {
      id: 'q3',
      title: 'Complete 30-Min High-Intensity Resistance Workout',
      category: 'workout',
      xp: 300,
      completed: false,
    },
    {
      id: 'q4',
      title: 'Deep Focus: 45m Uninterrupted Work/Study Sprint',
      category: 'study',
      xp: 250,
      completed: false,
    },
  ] as Quest[],
};

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'LOG REAL ACTIONS',
    badge: 'DAILY GRIND',
    description:
      'Track your food intake (calories & macros calibrated by your BMI), sleep hours (calibrated by your Age), workouts, and deep work sprints. Or auto-sync with Apple Health, MyFitnessPal, Whoop, and Oura.',
    examples: ['+350 XP for Macro Goal', '+400 XP for Age-Sleep Target', '+300 XP for 5km Run'],
  },
  {
    step: '02',
    title: 'EARN XP & RECHARGE HP/MP',
    badge: 'REWARDS SYSTEM',
    description:
      'Consuming clean calories and balanced macros refills your HP (Health Points). Logging quality sleep refills your MP (Mana Points). Every achievement grants attribute points and rare loot.',
    examples: ['HP Bar Full: +2,400 kcal logged', 'MP Bar Full: +8h Sleep logged', 'Earn +2 STR & +2 INT'],
  },
  {
    step: '03',
    title: 'LEVEL UP & EVOLVE',
    badge: 'TRANSFORMATION',
    description:
      'Watch your avatar evolve alongside your real biological fitness. Maintain balanced HP and MP pools to unlock high-tier class specializations and conquer weekly guild raids.',
    examples: ['Promote to Class Tier II', 'Conquer Weekly Boss Raid', 'Top 1% Global Leaderboard'],
  },
];

export const CORE_STATS: StatItem[] = [
  {
    id: 'hp',
    code: 'HP',
    name: 'HEALTH POINTS (FOOD & NUTRITION)',
    level: 42,
    progress: 90,
    habits: [
      'Calorie Tracking vs Target',
      'Macro Balance: Protein, Carbohydrates, & FAT',
      'Whole Foods & Micronutrient Density',
      'Hydration & Pre/Post-Workout Fueling',
    ],
    benefit:
      'Directly dictates physical vitality and workout recovery speed. Prevents starvation debuffs and optimizes muscle protein synthesis.',
    colorClass: 'text-red-400',
    bgClass: 'bg-red-500/20 border-red-500/40',
  },
  {
    id: 'mp',
    code: 'MP',
    name: 'MANA POINTS (SLEEP & RECOVERY)',
    level: 38,
    progress: 95,
    habits: [
      'Age-Calibrated Total Sleep Duration',
      'Deep Sleep (Physical Recovery) Cycles',
      'REM Sleep (Cognitive & Memory) Cycles',
      'Consistent Bedtime & Wake-up Schedule',
    ],
    benefit:
      'Recharges mental focus, willpower, and cognitive capacity. Required to cast focus spells and initiate high-efficiency study/work intervals.',
    colorClass: 'text-purple-400',
    bgClass: 'bg-purple-500/20 border-purple-500/40',
  },
  {
    id: 'str',
    code: 'STR',
    name: 'STRENGTH',
    level: 28,
    progress: 75,
    habits: ['Weightlifting', 'Calisthenics', 'Push-ups & Pull-ups', 'Heavy Resistance Training'],
    benefit: 'Increases physical resilience & unlocks Heavy Armor skins.',
    colorClass: 'text-orange-400',
    bgClass: 'bg-orange-500/20 border-orange-500/40',
  },
  {
    id: 'dex',
    code: 'DEX',
    name: 'DEXTERITY',
    level: 34,
    progress: 60,
    habits: ['Running & Sprints', 'Agility Drills', 'Yoga & Mobility', 'Martial Arts'],
    benefit: 'Boosts critical quest success rates & unlocks Dual-Wield weapons.',
    colorClass: 'text-emerald-400',
    bgClass: 'bg-emerald-500/20 border-emerald-500/40',
  },
  {
    id: 'spd',
    code: 'SPD',
    name: 'SPEED',
    level: 31,
    progress: 82,
    habits: ['HIIT Cardio', 'Sprint Intervals', 'Jump Rope', 'Reaction Speed Drills'],
    benefit: 'Reduces quest stamina costs & boosts daily action speed.',
    colorClass: 'text-cyan-400',
    bgClass: 'bg-cyan-500/20 border-cyan-500/40',
  },
  {
    id: 'stm',
    code: 'STM',
    name: 'STAMINA',
    level: 45,
    progress: 88,
    habits: ['Daily Step Counts (10k+)', 'Hydration Targets', 'Endurance Cycling / Swimming', 'Cold Plunge & Sauna'],
    benefit: 'Increases active stamina pool & prevents workout exhaustion debuffs.',
    colorClass: 'text-amber-400',
    bgClass: 'bg-amber-500/20 border-amber-500/40',
  },
  {
    id: 'int',
    code: 'INT',
    name: 'INTELLIGENCE',
    level: 39,
    progress: 45,
    habits: ['Reading Books', 'Deep Focus Study', 'Coding / Skill Acquisition', 'Language Learning'],
    benefit: 'Grants a +15% passive XP gain boost across all daily activities and unlocks spell cosmetics.',
    colorClass: 'text-blue-400',
    bgClass: 'bg-blue-500/20 border-blue-500/40',
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'f1',
    badge: 'BIO-CALIBRATED HP & MP',
    title: 'Precision Nutrition (HP) & Age-Based Sleep (MP)',
    description:
      'Your HP bar tracks calories, Carbohydrates, FAT, and Protein—dynamically calibrated from your exact BMI and fitness targets (Cut, Maintenance, or Bulking). Your MP bar measures biological recovery and sleep cycles calibrated precisely to your age bracket.',
    highlight: 'Example: Age 24 • BMI 22.4 → HP Target: 2,400 kcal (180g Pro) • MP Target: 8.0 hrs',
    gridSpan: 'md:col-span-2',
  },
  {
    id: 'f2',
    badge: 'STAT RADAR & PROGRESSION',
    title: 'Deep RPG Analytics & Attribute Radar',
    description:
      'Visualize your life balance on an interactive RPG attribute chart. Track how your nutrition and rest directly amplify Strength, Dexterity, Stamina, and Intelligence.',
    highlight: 'Real-time biological stat distribution synced across devices',
    gridSpan: 'md:col-span-1',
  },
  {
    id: 'f3',
    badge: 'STREAK ARMOR & TITLES',
    title: 'Multipliers That Make Consistency Addictive',
    description:
      'Keep your daily grind active to unlock up to 2.0x XP multipliers, rare glowing title banners (`Chrono-Master`, `Iron-Titan`), and exclusive character cosmetics.',
    highlight: 'Over 140+ unlockable armor sets & cyberpunk weapon skins',
    gridSpan: 'md:col-span-1',
  },
  {
    id: 'f4',
    badge: 'GUILDS & BOSS RAIDS',
    title: 'Team Up For Co-Op Wellness Raids',
    description:
      'Form or join a Guild of up to 20 friends. Pool your collective workout minutes, macro streaks, and sleep hours to defeat colossal weekly bosses and earn guild loot.',
    highlight: 'Weekly Raid: "The Sedentary Behemoth - Requires 500 Combined Workout Minutes"',
    gridSpan: 'md:col-span-2',
  },
];

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 's1',
    title: 'Character Sheet & Bio-HUD',
    subtitle: 'LIVE DASHBOARD',
    description:
      'Your central command center displaying active HP (calibrated calories & macros by BMI), MP (calibrated sleep hours by Age), level progression, and active multipliers.',
    todoAssetMarker: '[TODO: Replace with official Character Dashboard iOS/Android high-res screenshot]',
    screenType: 'dashboard',
  },
  {
    id: 's2',
    title: 'Daily Quest Log & Bosses',
    subtitle: 'ACTION STRATAGEM',
    description:
      'Check off nutrition targets, sleep milestones, and workouts to deal direct damage to daily bosses. Every habit completed triggers satisfying haptic and visual loot drops.',
    todoAssetMarker: '[TODO: Replace with official Quest Log and Boss Battle screenshot]',
    screenType: 'quests',
  },
  {
    id: 's3',
    title: 'Attribute Radar & Analytics',
    subtitle: 'BIOLOGICAL STAT GRID',
    description:
      'Track how balanced your biological inputs are. Identify correlations between your HP macro intake, MP sleep recovery, and your workout strength over 30 days.',
    todoAssetMarker: '[TODO: Replace with official Attribute Radar analytics screenshot]',
    screenType: 'radar',
  },
  {
    id: 's4_oracle',
    title: 'AI Coach & Meal Planner',
    subtitle: 'ORACLE STRATAGEM',
    description:
      'Real-time AI scan of your attribute progression prescribing dynamic workout stratagems alongside macro-calibrated meal plans adhering strictly to dietary limits (Keto, Vegan, Halal).',
    todoAssetMarker: '[TODO: Replace with official AI Coach and Meal Planner screenshot]',
    screenType: 'oracle',
  },
  {
    id: 's4',
    title: 'Loot Locker & Titles',
    subtitle: 'COSMETIC ARMORY',
    description:
      'Customize your pixel avatar with rare armor, neon cloaks, and legendary titles earned strictly through verified hard work, sleep discipline, and nutrition precision.',
    todoAssetMarker: '[TODO: Replace with official Armory and Cosmetic Locker screenshot]',
    screenType: 'loot',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Marcus K.',
    avatarText: 'MK',
    levelAndClass: 'Level 38 Berserker',
    quote:
      'Setting my HP bar based on my BMI bulking target and tracking macros (Pro/Carb/Fat) completely transformed my nutrition. And having the MP bar calibrated to my age made hitting 8 hours of sleep feel like casting a power-up spell!',
    statsGain: 'HP Target Met 60 Days | +14 STR',
  },
  {
    id: 't2',
    name: 'Elena R.',
    avatarText: 'ER',
    levelAndClass: 'Level 45 Chrono-Mage',
    quote:
      'As a med student, burnout was destroying my focus. The age-calibrated MP sleep tracker and macro monitoring turned self-care into my favorite RPG. Best gamified wellness app ever.',
    statsGain: 'MP Sleep Quality 94% | +22 INT',
  },
  {
    id: 't3',
    name: 'Devon T.',
    avatarText: 'DT',
    levelAndClass: 'Level 52 Shadow-Monk',
    quote:
      'The guild raids are insane! Me and four friends pooled our running miles and macro goals to beat the weekly Dragon Raid. We actually went for a 6am rain run just to get the final 200 XP needed.',
    statsGain: '+26 DEX | +19 SPD',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How are my HP (Nutrition) and MP (Sleep) bars calibrated?',
    answer:
      'During onboarding, Respawn calculates your basal metabolic rate and required daily calorie/macro breakdown (Carbohydrates, FAT, Protein) based on your height, weight, BMI, and specific goal (fat loss, muscle gain, or maintenance) to set your exact HP capacity. For your MP bar, we set biological sleep duration targets based on peer-reviewed guidelines for your age group (e.g., 8.5-10 hours for teens, 7.5-9 hours for young adults).',
  },
  {
    id: 'faq2',
    question: 'How do you track my food consumption and sleep cycles?',
    answer:
      'Respawn syncs effortlessly with Apple Health, Google Fit, MyFitnessPal, Whoop, Oura, and Garmin. When you log a meal or wake up with a wearable, Respawn automatically calculates your macro intake toward your HP bar and sleep quality/duration toward your MP bar.',
  },
  {
    id: 'faq3',
    question: 'What happens if I miss my daily macro target or get bad sleep?',
    answer:
      'If your HP or MP falls below critical thresholds, your character enters a temporary "Recovery Needed" state where physical workout stamina costs increase slightly. However, you never lose permanent levels or armor! Hitting your nutrition or sleep targets the next day restores full HP/MP and refreshes your 2.0x streak boost.',
  },
  {
    id: 'faq4',
    question: 'Is Respawn free to play and download?',
    answer:
      'Yes! Respawn is free to download and use. You get full access to the core RPG tracking, bio-calibrated HP/MP bars, character leveling, daily quests, and attribute system without spending a dime. We offer an optional Respawn PRO pass for advanced deep-dive macro analytics and custom guild banners.',
  },
  {
    id: 'faq5',
    question: 'Can I play with friends in guilds?',
    answer:
      'Absolutely. Guilds allow up to 20 players to join forces. You can see your guildmates on the leaderboard, share loot milestones, and participate in weekly Co-Op Boss Raids that require combined workout minutes, sleep targets, and macro accuracy to conquer.',
  },
];

export const FOOTER_DATA = {
  quote: '"No cheats. No shortcuts. Just the daily grind."',
  copyright: `© ${new Date().getFullYear()} Respawn Studios Inc. All rights reserved.`,
  links: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Attributes (HP/MP)', href: '#stats' },
    { label: 'Features', href: '#features' },
    { label: 'App Preview', href: '#preview' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
};
