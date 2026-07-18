import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { SocialProofSection } from '@/components/sections/SocialProofSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { CoreStatsSection } from '@/components/sections/CoreStatsSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { ScreenshotsSection } from '@/components/sections/ScreenshotsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#1A1B26] selection:bg-[#257bf4] selection:text-white relative">
      {/* Sticky Arcade Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <HeroSection />
        <SocialProofSection />
        <HowItWorksSection />
        <CoreStatsSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
