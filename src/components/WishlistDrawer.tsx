import React, { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatUSD } from '../data/bags';
import { Bag } from '../types/bag';
import { LeatherPlate } from './LeatherPlate';

interface WishlistDrawerProps {
  open: boolean;
  bags: Bag[];
  onClose: () => void;
  onRemove: (bagId: string) => void;
  onMoveToBag: (bag: Bag) => void;
  onOpenDetail: (bag: Bag) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  bags,
  onClose,
  onRemove,
  onMoveToBag,
  onOpenDetail,
}) => {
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

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/48 backdrop-blur-[1px] animate-backdrop-in"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E0D8CC] shadow-2xl animate-drawer-in">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E6E0D5]">
          <div>
            <h2 className="font-serif text-[28px] leading-none text-[#1C1917]">
              Saved Pieces
            </h2>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mt-1 tabular-nums">
              {bags.length} {bags.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-2 text-[#1C1917] hover:text-[#9A6B4C] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto ithal-scroll px-6 py-4">
          {bags.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <Heart className="w-8 h-8 text-[#CEC6B9] mb-4" strokeWidth={1.3} />
              <p className="font-serif text-[24px] text-[#1C1917]">
                Your wishlist is empty
              </p>
              <p className="text-[13px] text-[#78716C] mt-2 max-w-[240px] leading-relaxed">
                Keep your preferred silhouettes here to revisit or add to your bag anytime.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE4DA]">
              {bags.map((bag) => (
                <li key={bag.id} className="py-5 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetail(bag);
                    }}
                    className="w-20 h-24 shrink-0 overflow-hidden bg-[#F2EFE9] border border-[#E5DFD5] cursor-pointer"
                  >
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
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                      {bag.category} · {bag.material}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDetail(bag);
                      }}
                      className="text-left font-serif text-[20px] leading-snug text-[#1C1917] hover:text-[#9A6B4C] cursor-pointer"
                    >
                      {bag.name}
                    </button>
                    <p className="text-[13px] font-semibold text-[#1C1917] tabular-nums mt-1">
                      {formatUSD(bag.price)}
                    </p>

                    <div className="flex items-center gap-2 mt-auto pt-3">
                      <button
                        type="button"
                        onClick={() => onMoveToBag(bag)}
                        className="btn-espresso flex-1 py-2 px-3 inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(bag.id)}
                        aria-label={`Remove ${bag.name}`}
                        className="p-2 border border-[#D8D0C4] text-[#78716C] hover:border-[#1C1917] hover:text-[#1C1917] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
