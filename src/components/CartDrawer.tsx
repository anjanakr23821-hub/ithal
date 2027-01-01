import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  formatUSD,
} from '../data/bags';
import { Bag, CartItem } from '../types/bag';
import { LeatherPlate } from './LeatherPlate';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  bagMap: Record<string, Bag>;
  appliedPromo: string | null;
  onApplyPromo: (code: string | null) => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  bagMap,
  appliedPromo,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const bag = bagMap[item.bagId];
    return sum + (bag ? bag.price * item.quantity : 0);
  }, 0);

  const promoDef = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const discount = promoDef ? Math.round(subtotal * promoDef.rate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + shipping;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const progress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      onApplyPromo(code);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Unrecognized code. Try ITHAL10 for 10% off.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/48 backdrop-blur-[1px] animate-backdrop-in"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E0D8CC] shadow-2xl animate-drawer-in">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E6E0D5]">
          <div>
            <h2 className="font-serif text-[28px] leading-none text-[#1C1917]">
              Shopping Bag
            </h2>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mt-1 tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-2 text-[#1C1917] hover:text-[#9A6B4C] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F2EFE9] border-b border-[#E6E0D5]">
            <div className="flex items-center gap-2 text-[12px] text-[#1C1917] mb-2">
              <Truck className="w-4 h-4 text-[#9A6B4C] shrink-0" strokeWidth={1.6} />
              {remaining === 0 ? (
                <span className="font-medium">
                  Complimentary express shipping unlocked
                </span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="font-semibold tabular-nums">
                    {formatUSD(remaining)}
                  </strong>{' '}
                  more for free express shipping
                </span>
              )}
            </div>
            <div className="h-[3px] w-full bg-[#DDD5C9] overflow-hidden">
              <div
                className="h-full bg-[#9A6B4C] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto ithal-scroll px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-8 h-8 text-[#CEC6B9] mb-4" strokeWidth={1.3} />
              <p className="font-serif text-[24px] text-[#1C1917]">
                Your bag is empty
              </p>
              <p className="text-[13px] text-[#78716C] mt-2 max-w-[240px] leading-relaxed">
                Explore architectural totes, crossbody bags, and evening clutches crafted by ithal.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE4DA]">
              {items.map((item) => {
                const bag = bagMap[item.bagId];
                if (!bag) return null;
                const variant =
                  bag.colors.find((c) => c.name === item.selectedColor) ||
                  bag.colors[0];
                const showPhoto = Boolean(bag.image && variant.isPhotoMatch);
                return (
                  <li key={item.key} className="py-5 flex gap-4">
                    <div className="w-20 h-24 shrink-0 overflow-hidden bg-[#F2EFE9] border border-[#E5DFD5]">
                      {showPhoto ? (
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
                          colorHex={variant.hex}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-serif text-[20px] leading-snug text-[#1C1917] truncate">
                            {bag.name}
                          </h3>
                          <p className="text-[11px] text-[#78716C] mt-0.5">
                            {variant.name} · {bag.material}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${bag.name}`}
                          className="text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center border border-[#D4CCC0]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 text-[14px] hover:bg-[#F2EFE9] cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-7 text-center text-[12px] font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 text-[14px] hover:bg-[#F2EFE9] cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-[14px] font-semibold text-[#1C1917] tabular-nums">
                          {formatUSD(bag.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Summary & Promo */}
        {items.length > 0 && (
          <div className="border-t border-[#E6E0D5] bg-[#F5F1EB] px-6 py-5 space-y-4">
            <div>
              {appliedPromo && promoDef ? (
                <div className="flex items-center justify-between bg-[#FAF8F5] border border-[#9A6B4C]/50 px-3 py-2 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-[#1C1917] font-medium">
                    <Tag className="w-3.5 h-3.5 text-[#9A6B4C]" />
                    {appliedPromo} · {promoDef.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => onApplyPromo(null)}
                    className="text-[11px] uppercase tracking-[0.12em] text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder="Promo code (ITHAL10)"
                    aria-label="Promo code"
                    className="flex-1 bg-[#FAF8F5] border border-[#D4CCC0] px-3 py-2 text-[12px] text-[#1C1917] uppercase placeholder:normal-case placeholder:text-[#78716C] focus:outline-none focus:border-[#9A6B4C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-[#1C1917] text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
              {promoError && (
                <p className="text-[11px] text-[#9A4336] mt-1">{promoError}</p>
              )}
            </div>

            <div className="space-y-1.5 text-[13px] tabular-nums">
              <div className="flex justify-between text-[#57514C]">
                <span>Subtotal</span>
                <span>{formatUSD(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#9A6B4C]">
                  <span>Discount ({appliedPromo})</span>
                  <span>−{formatUSD(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#57514C]">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : formatUSD(shipping)}</span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#E0D8CC] text-[16px] font-semibold text-[#1C1917]">
                <span>Total</span>
                <span>{formatUSD(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="btn-espresso w-full py-3.5 inline-flex items-center justify-center gap-2 text-[12px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
            >
              <span>Express Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
