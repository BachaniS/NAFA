import type { Metadata } from 'next';
import { Press_Start_2P, VT323, Inter } from 'next/font/google';
import './globals.css';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Respawn | Your Real Life is the RPG. Time to Grind.',
  description:
    'Gamified fitness and wellness RPG. Level up your real-world attributes (Strength, Dexterity, Stamina, Intelligence, Energy) by logging daily workouts, nutrition, deep focus, and sleep.',
  keywords: [
    'gamified fitness app',
    'wellness RPG',
    'real life RPG',
    'habit tracker game',
    'fitness RPG',
    'level up workout',
    'Respawn app',
  ],
  authors: [{ name: 'Respawn Studios Inc.' }],
  openGraph: {
    title: 'Respawn | Your Real Life is the RPG. Time to Grind.',
    description:
      'Turn daily discipline into character progression. Connect wearables, complete AI quests, and level up your avatar with your real physical fitness.',
    url: 'https://respawn-rpg.app',
    siteName: 'Respawn RPG',
    images: [
      {
        url: 'https://respawn-rpg.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Respawn RPG App Dashboard & Character Sheet',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Respawn | Your Real Life is the RPG. Time to Grind.',
    description: 'Turn daily discipline into character progression. Join the Season 1 Beta.',
    creator: '@RespawnRPG',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${vt323.variable} ${inter.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#1A1B26] text-white font-sans scanlines">
        {children}
      </body>
    </html>
  );
}
