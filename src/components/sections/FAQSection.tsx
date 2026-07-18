'use client';

import React, { useState } from 'react';
import { FAQS } from '@/data/content';
import { Badge } from '@/components/ui/Badge';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <Badge variant="primary">KNOWLEDGE BASE</Badge>
          <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
            FREQUENTLY ASKED <span className="text-[#257bf4] font-pixel text-2xl sm:text-3xl lg:text-4xl align-middle">QUESTIONS</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
            Everything you need to know about bio-calibrated HP/MP pools, wearable synchronization, and real-world character progression.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border-2 transition-all rounded-sm ${
                  isOpen
                    ? 'bg-[#111827] border-[#257bf4] shadow-glow'
                    : 'bg-[#111827]/80 border-white/15 hover:border-white/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-sans font-black text-base sm:text-xl text-white tracking-wide leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 border-2 flex items-center justify-center font-pixel text-sm flex-shrink-0 transition-transform rounded-sm ${
                      isOpen
                        ? 'bg-[#257bf4] border-white text-white rotate-180'
                        : 'bg-[#161826] border-white/20 text-white/70'
                    }`}
                  >
                    ▼
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-7 sm:px-7 pt-2 border-t border-white/10 text-base sm:text-lg font-sans text-white/85 leading-relaxed animate-float-up">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-14 p-8 bg-[#161826] border-2 border-[#257bf4]/60 text-center rounded-sm">
          <span className="font-sans font-black text-lg sm:text-xl text-white block mb-2">
            STILL HAVE QUESTIONS ABOUT SEASON 1?
          </span>
          <p className="font-sans text-sm sm:text-base text-white/80 max-w-xl mx-auto mb-6 leading-relaxed">
            Join our active Discord community. Ask the developers, share your HP macro splits and MP sleep cycles, and find a guild.
          </p>
          <a
            href="#discord"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#257bf4] hover:bg-[#3B82F6] font-sans font-bold text-sm text-white uppercase tracking-wider rounded-sm shadow-md hover:shadow-glow transition-all"
          >
            <span>💬 JOIN DISCORD COMMUNITY</span>
          </a>
        </div>
      </div>
    </section>
  );
};
