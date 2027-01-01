import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { formatUSD } from '../data/bags';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Bag } from '../types/bag';
import { LeatherPlate } from './LeatherPlate';

interface ProductCardProps {
  bag: Bag;
  index: number;
  isWishlisted: boolean;
  onToggleWishlist: (bagId: string) => void;
  onQuickAdd: (bag: Bag, selectedColor: string) => void;
  onOpenDetail: (bag: Bag, selectedColor: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  bag,
  index,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenDetail,
}) => {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.05);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeColor = bag.colors[selectedIdx] || bag.colors[0];
  const showStudioPhoto = Boolean(bag.image && activeColor.isPhotoMatch && !imgFailed);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(bag, activeColor.name);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${Math.min((index % 3) * 55, 180)}ms` }}
      className={`group flex flex-col reveal-item ${visible ? 'is-visible' : ''}`}
    >
      {/* 3:4 Editorial Soft Ivory Media Frame */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenDetail(bag, activeColor.name)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(bag, activeColor.name);
          }
        }}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EFE9] border border-[#E7E1D7] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6B4C] transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
      >
        {/* Primary Preview */}
        <div className="absolute inset-0 transition-opacity duration-500 ease-out group-hover:opacity-0">
          {showStudioPhoto ? (
            <img
              src={bag.image}
              alt={`${bag.name} in ${activeColor.name}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
              style={{ objectPosition: bag.imagePosition || '50% 50%' }}
            />
          ) : (
            <LeatherPlate
              silhouette={bag.silhouette}
              material={bag.material}
              colorHex={activeColor.hex}
              colorName={activeColor.name}
              angle="front"
            />
          )}
        </div>

        {/* Hover Alternate-Angle Preview */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
        >
          {showStudioPhoto ? (
            <img
              src={bag.image}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.28] transition-transform duration-700 ease-out group-hover:scale-[1.34]"
              style={{ objectPosition: '50% 62%' }}
            />
          ) : (
            <LeatherPlate
              silhouette={bag.silhouette}
              material={bag.material}
              colorHex={activeColor.hex}
              colorName={activeColor.name}
              angle="back"
            />
          )}
        </div>

        {/* Quiet Single Editorial Tag (max 1) */}
        {bag.editionNote && (
          <span className="absolute top-3 left-3 z-10 text-[10px] uppercase tracking-[0.18em] font-medium text-[#1C1917] bg-[#FAF8F5]/92 px-2.5 py-1">
            {bag.editionNote}
          </span>
        )}

        {/* Wishlist Heart Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(bag.id);
          }}
          aria-label={
            isWishlisted
              ? `Remove ${bag.name} from wishlist`
              : `Add ${bag.name} to wishlist`
          }
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[#9A6B4C] text-[#FAF8F5]'
              : 'bg-[#FAF8F5]/90 text-[#1C1917] hover:bg-[#FAF8F5] hover:text-[#9A6B4C]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.6}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

        {/* Bottom Quick Add Trigger */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="btn-espresso w-full py-2.5 inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{justAdded ? 'Added to Bag' : 'Quick Add'}</span>
          </button>
        </div>
      </div>

      {/* Clean Unboxed Card Metadata */}
      <div className="pt-3.5 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C]">
          {bag.category} <span aria-hidden="true" className="mx-1">·</span> {bag.material}
        </p>

        <button
          type="button"
          onClick={() => onOpenDetail(bag, activeColor.name)}
          className="text-left mt-1 font-serif text-[21px] leading-[1.2] text-[#1C1917] group-hover:text-[#9A6B4C] transition-colors cursor-pointer"
        >
          {bag.name}
        </button>

        <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
          <span className="text-[14px] font-semibold text-[#1C1917] tabular-nums">
            {formatUSD(bag.price)}
          </span>

          {/* Dynamic Color Swatch Selector */}
          <div className="flex items-center gap-1.5" aria-label={`Color options for ${bag.name}`}>
            {bag.colors.map((color, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                  aria-pressed={active}
                  className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-all ${
                    active
                      ? 'ring-1 ring-offset-2 ring-offset-[#FAF8F5] ring-[#1C1917]'
                      : 'ring-1 ring-[#CFC7BA] hover:ring-[#9A6B4C]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
};
