import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_HANDBAG_IMAGE } from '../data/bags';

interface HeroProps {
  onExplore: () => void;
  onSelectTotes: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onSelectTotes }) => {
  return (
    <section
      aria-label="ithal Signature Collection"
      className="relative w-full overflow-hidden bg-[#181411]"
    >
      <div className="relative h-[540px] sm:h-[600px] lg:h-[650px] w-full">
        <img
          src={HERO_HANDBAG_IMAGE}
          alt="Structured cognac full-grain leather tote handbag on a warm travertine plinth in late afternoon light"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[76%_center] animate-hero-settle"
        />

        {/* Seamless editorial gradient scrim blending the dark left margin smoothly into the gallery */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(92deg, rgba(22,19,17,0.96) 0%, rgba(22,19,17,0.92) 29%, rgba(24,20,17,0.72) 44%, rgba(24,20,17,0.22) 62%, rgba(24,20,17,0.08) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(22,19,17,0.5) 0%, transparent 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end sm:justify-center pb-14 sm:pb-0">
          <div className="max-w-lg animate-fade-in-up">
            <p className="text-[12px] tracking-[0.2em] uppercase text-[#DEC5A0] font-medium mb-4">
              Autumn / Winter Archive
            </p>
            <h1 className="font-serif text-[46px] sm:text-[60px] lg:text-[68px] font-normal leading-[1.03] tracking-[-0.015em] text-[#FAF8F5] text-balance">
              Crafted for quiet confidence.
            </h1>
            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-[#ECE6DC]/90 max-w-md">
              Architectural full-grain leather totes, velvet-nap suede clutches, and hand-woven raffia silhouettes shaped to outlast passing seasons.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="btn-cognac inline-flex items-center gap-2.5 px-7 py-3.5 text-[12px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.7} />
              </button>

              <button
                type="button"
                onClick={onSelectTotes}
                className="inline-flex items-center px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] font-medium text-[#FAF8F5] border border-[#FAF8F5]/40 hover:border-[#DEC5A0] hover:text-[#DEC5A0] transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#1C1917]/20 backdrop-blur-[2px]"
              >
                Shop Totes
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-5 absolute bottom-8 right-8 text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/80">
            <span>Vegetable-Tanned Leather</span>
            <span className="text-[#C8A17A]">·</span>
            <span>Brushed Brass Hardware</span>
            <span className="text-[#C8A17A]">·</span>
            <span>Complimentary Shipping $300+</span>
          </div>
        </div>
      </div>
    </section>
  );
};
