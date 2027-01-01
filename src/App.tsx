import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { FilterBar } from './components/FilterPanel';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import {
  BAGS,
  BAG_CATEGORIES,
  bagMatchesCategory,
} from './data/bags';
import {
  Bag,
  BagCategory,
  BagMaterial,
  CartItem,
  ColorVariant,
  FilterState,
  OrderReceipt,
  SortOption,
} from './types/bag';

const STORAGE_KEYS = {
  cart: 'ithal_bags_cart_v1',
  wishlist: 'ithal_bags_wishlist_v1',
  promo: 'ithal_bags_promo_v1',
};

function slugifyCategory(cat: BagCategory): string {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const collectionRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.promo, null),
  );

  const [filters, setFilters] = useState<FilterState>({
    category: 'All Bags',
    materials: [],
    colorGroup: null,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [activeBag, setActiveBag] = useState<{ bag: Bag; color?: string } | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const bagMap = useMemo(() => {
    const map: Record<string, Bag> = {};
    for (const b of BAGS) map[b.id] = b;
    return map;
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(appliedPromo));
    } catch {
      // Ignore storage quota errors
    }
  }, [appliedPromo]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const applyHashRoute = useCallback(() => {
    const hash = window.location.hash;
    if (!hash || hash === '#' || hash === '#/') {
      setActiveBag(null);
      return;
    }
    if (hash.startsWith('#/bag/')) {
      const slug = hash.replace('#/bag/', '').trim();
      const found = BAGS.find((b) => b.slug === slug);
      if (found) setActiveBag({ bag: found });
      return;
    }
    if (hash.startsWith('#/category/')) {
      const slug = hash.replace('#/category/', '').trim();
      const matched = BAG_CATEGORIES.find((c) => slugifyCategory(c) === slug);
      if (matched) {
        setFilters((prev) => ({ ...prev, category: matched }));
        setActiveBag(null);
      }
    }
  }, []);

  useEffect(() => {
    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);
    return () => window.removeEventListener('hashchange', applyHashRoute);
  }, [applyHashRoute]);

  const scrollToCollection = useCallback(() => {
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectCategory = useCallback(
    (category: BagCategory, shouldScroll = true) => {
      setFilters((prev) => ({ ...prev, category }));
      const nextHash =
        category === 'All Bags' ? '#/' : `#/category/${slugifyCategory(category)}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      if (shouldScroll) {
        window.requestAnimationFrame(() => scrollToCollection());
      }
    },
    [scrollToCollection],
  );

  const handleOpenDetail = useCallback((bag: Bag, color?: string) => {
    setActiveBag({ bag, color });
    window.history.replaceState(null, '', `#/bag/${bag.slug}`);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setActiveBag(null);
    const nextHash =
      filters.category === 'All Bags'
        ? '#/'
        : `#/category/${slugifyCategory(filters.category)}`;
    window.history.replaceState(null, '', nextHash);
  }, [filters.category]);

  const handleToggleWishlist = useCallback(
    (bagId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(bagId);
        const name = bagMap[bagId]?.name || 'Item';
        showToast(exists ? `Removed ${name}` : `Saved ${name} to wishlist`);
        return exists ? prev.filter((id) => id !== bagId) : [...prev, bagId];
      });
    },
    [bagMap, showToast],
  );

  const handleAddToBag = useCallback(
    (bag: Bag, selectedColor: string, quantity = 1) => {
      const key = `${bag.id}__${selectedColor}`;
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: Math.min(8, next[idx].quantity + quantity),
          };
          return next;
        }
        return [
          ...prev,
          { key, bagId: bag.id, selectedColor, quantity },
        ];
      });
      showToast(`Added ${bag.name} to bag`);
    },
    [showToast],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(8, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleOrderComplete = useCallback(
    (receipt: OrderReceipt) => {
      setCart([]);
      setAppliedPromo(null);
      showToast(`Order ${receipt.orderId} confirmed`);
    },
    [showToast],
  );

  const toggleMaterial = (material: BagMaterial) =>
    setFilters((prev) => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter((m) => m !== material)
        : [...prev.materials, material],
    }));

  const selectColor = (colorGroup: ColorVariant['filterGroup'] | null) =>
    setFilters((prev) => ({ ...prev, colorGroup }));

  const resetFilters = () => {
    setFilters({ category: 'All Bags', materials: [], colorGroup: null });
    setSearchQuery('');
  };

  const filteredBags = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = BAGS.filter((bag) => {
      if (!bagMatchesCategory(bag, filters.category)) return false;
      if (
        filters.materials.length > 0 &&
        !filters.materials.includes(bag.material)
      )
        return false;
      if (
        filters.colorGroup &&
        !bag.colors.some((c) => c.filterGroup === filters.colorGroup)
      )
        return false;
      if (q) {
        const hay = `${bag.name} ${bag.subtitle} ${bag.category} ${bag.material} ${bag.colors
          .map((c) => c.name)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'featured':
        default:
          return a.featuredRank - b.featuredRank;
      }
    });
  }, [filters, searchQuery, sortBy]);

  const wishlistBags = useMemo(
    () => wishlist.map((id) => bagMap[id]).filter(Boolean),
    [wishlist, bagMap],
  );

  const totalCartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Header
        activeCategory={filters.category}
        onSelectCategory={(cat) => handleSelectCategory(cat, true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        bags={BAGS}
        onSelectBag={(bag) => handleOpenDetail(bag)}
        wishlistCount={wishlist.length}
        cartCount={totalCartCount}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <main className="flex-1">
        {/* 1. Editorial Hero */}
        <Hero
          onExplore={scrollToCollection}
          onSelectTotes={() => handleSelectCategory('Totes', true)}
        />

        {/* 2. Featured Collection & Productive Filter Bar */}
        <section
          id="collection"
          ref={collectionRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6B4C] font-medium">
                The Collection
              </p>
              <h2 className="font-serif text-[36px] sm:text-[44px] leading-[1.05] text-[#1C1917] mt-1.5">
                {filters.category}
              </h2>
            </div>
            <p className="text-[14px] text-[#78716C] max-w-sm leading-relaxed">
              Every piece ships worldwide with complimentary express delivery on orders above $300.
            </p>
          </div>

          <FilterBar
            filters={filters}
            sortBy={sortBy}
            resultCount={filteredBags.length}
            onSelectCategory={(cat) => handleSelectCategory(cat, false)}
            onToggleMaterial={toggleMaterial}
            onSelectColor={selectColor}
            onSortChange={setSortBy}
            onReset={resetFilters}
          />

          {filteredBags.length === 0 ? (
            <div className="mt-12 py-20 px-6 text-center bg-[#F2EFE9] border border-[#E5DFD5]">
              <p className="font-serif text-[30px] text-[#1C1917]">
                No silhouettes match those filters
              </p>
              <p className="text-[14px] text-[#78716C] mt-2">
                Clear your material or color selection to view all 8 bags.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-espresso mt-6 px-7 py-3 text-[12px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
              >
                Show All Bags
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-7 gap-y-10 sm:gap-y-12">
              {filteredBags.map((bag, idx) => (
                <ProductCard
                  key={bag.id}
                  bag={bag}
                  index={idx}
                  isWishlisted={wishlist.includes(bag.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickAdd={(item, color) => handleAddToBag(item, color, 1)}
                  onOpenDetail={(item, color) => handleOpenDetail(item, color)}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. Material & Craftsmanship Story */}
        <section
          id="craftsmanship"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24"
        >
          <div className="border-t border-[#E4DDD2] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6B4C] font-medium">
                Atelier Ethos
              </p>
              <h2 className="font-serif text-[34px] sm:text-[40px] leading-[1.08] text-[#1C1917] mt-2 text-balance">
                Three enduring materials, shaped by hand.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-serif text-[22px] text-[#1C1917]">
                  01. Full-Grain Leather
                </h3>
                <p className="text-[13px] leading-[1.7] text-[#78716C] mt-2">
                  Vegetable-tanned Italian hides with hand-burnished raw edges that develop a deeper, warmer patina over years of daily use.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[22px] text-[#1C1917]">
                  02. Velvety Suede
                </h3>
                <p className="text-[13px] leading-[1.7] text-[#78716C] mt-2">
                  Soft calf suede brushed to a fine matte nap and structured over wooden lasts to hold effortless evening drape.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[22px] text-[#1C1917]">
                  03. Woven Raffia
                </h3>
                <p className="text-[13px] leading-[1.7] text-[#78716C] mt-2">
                  Single-hook natural palm raffia braided by artisan cooperatives and framed in crisp espresso and cognac leather piping.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Footer */}
      <Footer onSelectCategory={(cat) => handleSelectCategory(cat, true)} />

      {/* Modals & Slide-Over Drawers */}
      <ProductDetailModal
        bag={activeBag?.bag || null}
        initialColor={activeBag?.color}
        isWishlisted={activeBag ? wishlist.includes(activeBag.bag.id) : false}
        onClose={handleCloseDetail}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <WishlistDrawer
        open={wishlistOpen}
        bags={wishlistBags}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(bag) => {
          handleAddToBag(bag, bag.colors[0].name, 1);
          setWishlist((prev) => prev.filter((id) => id !== bag.id));
          setWishlistOpen(false);
          setCartOpen(true);
        }}
        onOpenDetail={(bag) => handleOpenDetail(bag)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        bagMap={bagMap}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        bagMap={bagMap}
        appliedPromo={appliedPromo}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 bg-[#1C1917] text-[#FAF8F5] text-[12px] tracking-[0.06em] shadow-xl border border-[#9A6B4C]/40 animate-fade-in-up whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
