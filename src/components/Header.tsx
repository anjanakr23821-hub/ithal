import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BAG_CATEGORIES, formatUSD } from '../data/bags';
import { Bag, BagCategory } from '../types/bag';
import { LeatherPlate } from './LeatherPlate';

interface HeaderProps {
  activeCategory: BagCategory;
  onSelectCategory: (category: BagCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bags: Bag[];
  onSelectBag: (bag: Bag) => void;
  wishlistCount: number;
  cartCount: number;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onScrollTop: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  bags,
  onSelectBag,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
  onScrollTop,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const predictions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return bags
      .filter((b) => {
        const hay = `${b.name} ${b.subtitle} ${b.category} ${b.material} ${b.colors
          .map((c) => c.name)
          .join(' ')}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 5);
  }, [bags, searchQuery]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-[#E4DDD2] shadow-[0_8px_28px_-24px_rgba(28,25,23,0.45)]'
            : 'bg-[#FAF8F5] border-[#EAE4DA]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 lg:gap-8 h-[68px]">
            {/* Zone 1: Mobile Menu + Lowercase Wordmark */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 -ml-2 text-[#1C1917] hover:text-[#9A6B4C] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All Bags');
                  onSearchChange('');
                  onScrollTop();
                }}
                aria-label="ithal Home"
                className="font-serif text-[32px] sm:text-[34px] font-medium leading-none tracking-[0.04em] lowercase text-[#1C1917] hover:text-[#9A6B4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A6B4C]"
              >
                ithal
              </button>
            </div>

            {/* Zone 2: Clean Single-Line Category Links */}
            <nav
              aria-label="Handbag categories"
              className="hidden lg:flex items-center gap-7"
            >
              {BAG_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`relative text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors py-1 cursor-pointer ${
                      active
                        ? 'text-[#1C1917] font-semibold'
                        : 'text-[#78716C] hover:text-[#1C1917] font-normal'
                    }`}
                  >
                    {category}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9A6B4C] transition-transform duration-200 origin-left ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Search, Wishlist, Shopping Bag */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0" ref={searchWrapRef}>
              {/* Live Search Trigger / Inline Expand */}
              <div className="relative flex items-center">
                {searchOpen ? (
                  <div className="flex items-center border-b border-[#1C1917] pb-1 w-40 sm:w-56 transition-all">
                    <Search className="w-4 h-4 text-[#78716C] shrink-0 mr-2" strokeWidth={1.6} />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Search bags..."
                      aria-label="Search handbags"
                      className="w-full bg-transparent text-[13px] text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onSearchChange('');
                        setSearchOpen(false);
                      }}
                      aria-label="Close search"
                      className="text-[#78716C] hover:text-[#1C1917] ml-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    aria-label="Search collection"
                    className="p-2 text-[#1C1917] hover:text-[#9A6B4C] transition-colors cursor-pointer"
                  >
                    <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
                  </button>
                )}

                {searchOpen && searchQuery.trim().length > 0 && (
                  <div className="absolute right-0 top-full mt-3 w-72 sm:w-80 bg-[#FAF8F5] border border-[#E0D8CC] shadow-[0_24px_48px_-24px_rgba(28,25,23,0.45)] z-50">
                    {predictions.length > 0 ? (
                      <ul className="divide-y divide-[#ECE6DC]">
                        {predictions.map((bag) => (
                          <li key={bag.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectBag(bag);
                                setSearchOpen(false);
                              }}
                              className="w-full flex items-center gap-3 p-3 text-left hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                            >
                              <div className="w-11 h-14 shrink-0 overflow-hidden bg-[#F2EFE9]">
                                {bag.image ? (
                                  <img
                                    src={bag.image}
                                    alt={bag.name}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                    style={{ objectPosition: bag.imagePosition || '50% 50%' }}
                                  />
                                ) : (
                                  <LeatherPlate
                                    silhouette={bag.silhouette}
                                    material={bag.material}
                                    colorHex={bag.colors[0].hex}
                                  />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-serif text-[17px] leading-tight text-[#1C1917] truncate">
                                  {bag.name}
                                </p>
                                <p className="text-[11px] text-[#78716C] truncate mt-0.5">
                                  {bag.category} · {bag.material}
                                </p>
                                <p className="text-[12px] font-medium text-[#9A6B4C] tabular-nums mt-0.5">
                                  {formatUSD(bag.price)}
                                </p>
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="p-4 text-[13px] text-[#78716C]">
                        No pieces matched “{searchQuery}”.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Wishlist Trigger */}
              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Open wishlist (${wishlistCount} saved)`}
                className="relative p-2 text-[#1C1917] hover:text-[#9A6B4C] transition-colors cursor-pointer"
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
                {wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#9A6B4C] text-[#FAF8F5] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping Bag Trigger */}
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open shopping bag (${cartCount} items)`}
                className="inline-flex items-center gap-2 pl-2.5 pr-3 py-2 text-[#1C1917] border border-[#DDD5C9] hover:border-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                <span className="hidden sm:inline text-[12px] font-medium tracking-[0.06em]">
                  Bag
                </span>
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#1C1917] text-[#FAF8F5] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1C1917]/45 animate-backdrop-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[82%] max-w-xs bg-[#FAF8F5] h-full flex flex-col border-r border-[#E2DAD0] animate-drawer-left-in">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#EAE4DA]">
              <span className="font-serif text-[32px] leading-none tracking-[0.04em] lowercase text-[#1C1917]">
                ithal
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-[#1C1917] hover:text-[#9A6B4C]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] mb-3">
                Collections
              </p>
              <ul>
                {BAG_CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <li key={category}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory(category);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full text-left py-3.5 border-b border-[#EDE7DE] text-[15px] transition-colors flex items-center justify-between ${
                          active
                            ? 'text-[#9A6B4C] font-semibold'
                            : 'text-[#1C1917] hover:text-[#9A6B4C]'
                        }`}
                      >
                        <span>{category}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="p-6 bg-[#F2EFE9] border-t border-[#E6E0D5] text-[12px] text-[#78716C] space-y-1">
              <p className="font-medium text-[#1C1917]">Complimentary Shipping</p>
              <p>On orders over $300 · Use code ITHAL10 for 10% off.</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
