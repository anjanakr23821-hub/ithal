import React, { useState } from 'react';
import { Check, Instagram, Mail, ArrowUpRight } from 'lucide-react';
import { BAG_CATEGORIES } from '../data/bags';
import { BagCategory } from '../types/bag';

interface FooterProps {
  onSelectCategory: (category: BagCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1C1917] text-[#FAF8F5] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand Story */}
        <div className="md:col-span-4 space-y-4">
          <p className="font-serif text-[38px] leading-none tracking-[0.04em] lowercase text-[#FAF8F5]">
            ithal
          </p>
          <p className="text-[14px] leading-[1.7] text-[#C8C0B6] max-w-xs">
            Architectural leather goods conceived for quiet permanence. Each silhouette is cut in small batches from vegetable-tanned hides, velvety suede, and hand-crocheted natural raffia.
          </p>
          <div className="pt-2 flex items-center gap-4 text-[#C8C0B6]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ithal on Instagram"
              className="inline-flex items-center gap-1.5 text-[12px] hover:text-[#DEC5A0] transition-colors"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.6} />
              <span>Instagram</span>
            </a>
            <a
              href="mailto:care@ithalatelier.com"
              className="inline-flex items-center gap-1.5 text-[12px] hover:text-[#DEC5A0] transition-colors"
            >
              <Mail className="w-4 h-4" strokeWidth={1.6} />
              <span>Atelier Care</span>
            </a>
          </div>
        </div>

        {/* Collections */}
        <div className="md:col-span-2">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#C8A17A] font-semibold mb-4">
            Collections
          </h3>
          <ul className="space-y-2.5 text-[13px]">
            {BAG_CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className="text-[#D2CBC1] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Care */}
        <div className="md:col-span-2">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#C8A17A] font-semibold mb-4">
            Client Care
          </h3>
          <ul className="space-y-2.5 text-[13px] text-[#D2CBC1]">
            <li>
              <a
                href="#collection"
                className="hover:text-[#FAF8F5] transition-colors inline-flex items-center gap-1"
              >
                Shipping &amp; Returns
              </a>
            </li>
            <li>
              <a
                href="#craftsmanship"
                className="hover:text-[#FAF8F5] transition-colors"
              >
                Leather Care Guide
              </a>
            </li>
            <li>
              <a
                href="mailto:care@ithalatelier.com?subject=Repair%20%26%20Warranty"
                className="hover:text-[#FAF8F5] transition-colors inline-flex items-center gap-1"
              >
                Lifetime Hardware Care
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a
                href="mailto:care@ithalatelier.com?subject=Private%20Client%20Inquiry"
                className="hover:text-[#FAF8F5] transition-colors"
              >
                Contact Atelier
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-4">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#C8A17A] font-semibold mb-4">
            Private Dispatches
          </h3>
          <p className="text-[13px] text-[#C8C0B6] leading-relaxed mb-4">
            Occasional notes on seasonal leather editions and studio releases. Receive 10% off your first bag with code <strong className="text-[#FAF8F5] font-medium">ITHAL10</strong>.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 text-[13px] text-[#DEC5A0] py-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>Subscribed. Welcome to ithal.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2" noValidate>
              <div className="flex border-b border-[#58514A] focus-within:border-[#C8A17A] transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 bg-transparent py-2.5 text-[13px] text-[#FAF8F5] placeholder:text-[#9C948A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="pl-4 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#DEC5A0] hover:text-[#FAF8F5] cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              {error && <p className="text-[12px] text-[#E6A69B]">{error}</p>}
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-[#2E2926] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] tracking-[0.08em] text-[#9A9188]">
          <span>© {new Date().getFullYear()} ithal. All rights reserved.</span>
          <span>Ubrique · Florence · Milan</span>
        </div>
      </div>
    </footer>
  );
};
