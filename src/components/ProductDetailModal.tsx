import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  Ruler,
  ShoppingBag,
  X,
} from 'lucide-react';
import { formatUSD } from '../data/bags';
import { Bag } from '../types/bag';
import { LeatherPlate } from './LeatherPlate';

interface ProductDetailModalProps {
  bag: Bag | null;
  initialColor?: string;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (bagId: string) => void;
  onAddToBag: (bag: Bag, selectedColor: string, quantity: number) => void;
}

type GalleryView = 'primary' | 'detail' | 'rear';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  bag,
  initialColor,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeView, setActiveView] = useState<GalleryView>('primary');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!bag) return;
    setSelectedColor(
      initialColor && bag.colors.some((c) => c.name === initialColor)
        ? initialColor
        : bag.colors[0].name,
    );
    setQuantity(1);
    setActiveView('primary');
    setAddedFeedback(false);
  }, [bag, initialColor]);

  useEffect(() => {
    if (!bag) return;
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
  }, [bag, onClose]);

  if (!bag) return null;

  const activeVariant =
    bag.colors.find((c) => c.name === selectedColor) || bag.colors[0];
  const hasPhotoForVariant = Boolean(bag.image && activeVariant.isPhotoMatch);

  const handleAdd = () => {
    onAddToBag(bag, activeVariant.name, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  const slides: Array<{ id: GalleryView; label: string }> = hasPhotoForVariant
    ? [
        { id: 'primary', label: 'Studio View' },
        { id: 'detail', label: 'Grain Detail' },
        { id: 'rear', label: 'Rear Study' },
      ]
    : [
        { id: 'primary', label: 'Front View' },
        { id: 'rear', label: 'Rear View' },
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-5 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/58 backdrop-blur-[2px] animate-backdrop-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full h-full sm:h-auto sm:max-h-[92vh] max-w-5xl bg-[#FAF8F5] border border-[#E0D8CC] shadow-[0_32px_80px_-24px_rgba(28,25,23,0.5)] overflow-hidden flex flex-col animate-modal-in">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-10 h-10 rounded-full bg-[#FAF8F5]/92 border border-[#DFD7CA] flex items-center justify-center text-[#1C1917] hover:text-[#9A6B4C] hover:border-[#9A6B4C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        <div className="flex-1 overflow-y-auto ithal-scroll grid grid-cols-1 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-6 bg-[#F2EFE9] p-4 sm:p-6 flex flex-col gap-3">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBE6DC] border border-[#E2DBD0]">
              {hasPhotoForVariant && activeView === 'primary' && (
                <img
                  src={bag.image}
                  alt={`${bag.name} in ${activeVariant.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: bag.imagePosition || '50% 50%' }}
                />
              )}
              {hasPhotoForVariant && activeView === 'detail' && (
                <img
                  src={bag.image}
                  alt={`${bag.name} leather grain and hardware detail`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.5]"
                  style={{ objectPosition: '50% 58%' }}
                />
              )}
              {(!hasPhotoForVariant || activeView === 'rear') && (
                <LeatherPlate
                  silhouette={bag.silhouette}
                  material={bag.material}
                  colorHex={activeVariant.hex}
                  colorName={activeVariant.name}
                  angle={activeView === 'rear' ? 'back' : 'front'}
                />
              )}
            </div>

            <div className="flex gap-2">
              {slides.map((slide) => {
                const active = activeView === slide.id;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveView(slide.id)}
                    className={`flex-1 py-2 text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#1C1917] bg-[#FAF8F5] text-[#1C1917] font-semibold'
                        : 'border-[#DBD3C6] text-[#78716C] hover:border-[#1C1917] hover:text-[#1C1917]'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col">
            <div className="pr-10">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
                {bag.category} <span aria-hidden="true" className="mx-1">·</span> {bag.material}
              </p>

              <h2
                id="bag-modal-title"
                className="font-serif text-[34px] sm:text-[38px] leading-[1.06] text-[#1C1917] mt-2"
              >
                {bag.name}
              </h2>

              <p className="text-[14px] text-[#78716C] mt-1.5">{bag.subtitle}</p>

              <div className="mt-4 pb-4 border-b border-[#E6E0D5] flex items-baseline gap-3 tabular-nums">
                <span className="text-[24px] font-semibold text-[#1C1917]">
                  {formatUSD(bag.price)}
                </span>
                <span className="text-[12px] text-[#78716C]">
                  {bag.inStock ? 'In stock · Ships in 1–2 business days' : 'Made to order'}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[14px] leading-[1.68] text-[#453F3A]">
              {bag.description}
            </p>

            {/* Color Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1C1917]">
                  Colorway
                </span>
                <span className="text-[12px] text-[#78716C]">
                  {activeVariant.name}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {bag.colors.map((color) => {
                  const active = color.name === activeVariant.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      title={color.name}
                      aria-label={`Choose ${color.name}`}
                      onClick={() => {
                        setSelectedColor(color.name);
                        setActiveView('primary');
                      }}
                      className={`w-7 h-7 rounded-full cursor-pointer transition-all ${
                        active
                          ? 'ring-2 ring-offset-2 ring-offset-[#FAF8F5] ring-[#1C1917] scale-105'
                          : 'ring-1 ring-[#CFC7BA] hover:ring-[#9A6B4C]'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper + Add to Bag */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-[#D4CCC0] bg-[#FAF8F5]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-12 text-[16px] text-[#1C1917] hover:bg-[#F2EFE9] cursor-pointer"
                >
                  −
                </button>
                <span className="w-10 text-center text-[14px] font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(8, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-12 text-[16px] text-[#1C1917] hover:bg-[#F2EFE9] cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-espresso flex-1 h-12 px-5 inline-flex items-center justify-center gap-2 text-[12px] uppercase tracking-[0.16em] font-semibold cursor-pointer whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                    <span className="tabular-nums">
                      Add to Bag · {formatUSD(bag.price * quantity)}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(bag.id)}
                aria-label={
                  isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                }
                className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#9A6B4C] bg-[#9A6B4C] text-[#FAF8F5]'
                    : 'border-[#D4CCC0] text-[#1C1917] hover:border-[#9A6B4C] hover:text-[#9A6B4C]'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Craftsmanship Notes & Specs */}
            <div className="mt-7 pt-5 border-t border-[#E6E0D5] space-y-5">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1C1917] mb-1.5">
                  Craftsmanship
                </h3>
                <p className="text-[13px] leading-[1.65] text-[#57514C]">
                  {bag.craftsmanshipNotes}
                </p>
              </div>

              <dl className="space-y-2.5 text-[13px] pt-3 border-t border-[#EFE9E0]">
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.12em] text-[#78716C] flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5 text-[#9A6B4C]" />
                    Dimensions
                  </dt>
                  <dd className="col-span-8 text-[#1C1917] tabular-nums">
                    {bag.dimensions}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.12em] text-[#78716C]">
                    Capacity
                  </dt>
                  <dd className="col-span-8 text-[#1C1917]">{bag.capacity}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.12em] text-[#78716C]">
                    Strap Drop
                  </dt>
                  <dd className="col-span-8 text-[#1C1917] tabular-nums">
                    {bag.strapDrop}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.12em] text-[#78716C]">
                    Weight
                  </dt>
                  <dd className="col-span-8 text-[#1C1917] tabular-nums">
                    {bag.weight}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.12em] text-[#78716C]">
                    Hardware
                  </dt>
                  <dd className="col-span-8 text-[#1C1917]">{bag.hardware}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.12em] text-[#78716C]">
                    Origin
                  </dt>
                  <dd className="col-span-8 text-[#1C1917]">{bag.origin}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
