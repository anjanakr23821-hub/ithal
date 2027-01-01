import React from 'react';
import { ArrowUpDown, RotateCcw } from 'lucide-react';
import {
  BAG_CATEGORIES,
  COLOR_FILTERS,
  MATERIAL_OPTIONS,
} from '../data/bags';
import {
  BagCategory,
  BagMaterial,
  ColorVariant,
  FilterState,
  SortOption,
} from '../types/bag';

interface FilterBarProps {
  filters: FilterState;
  sortBy: SortOption;
  resultCount: number;
  onSelectCategory: (category: BagCategory) => void;
  onToggleMaterial: (material: BagMaterial) => void;
  onSelectColor: (group: ColorVariant['filterGroup'] | null) => void;
  onSortChange: (sort: SortOption) => void;
  onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  sortBy,
  resultCount,
  onSelectCategory,
  onToggleMaterial,
  onSelectColor,
  onSortChange,
  onReset,
}) => {
  const hasFilters =
    filters.category !== 'All Bags' ||
    filters.materials.length > 0 ||
    filters.colorGroup !== null;

  return (
    <div className="border-y border-[#E4DDD2] py-5 space-y-5">
      {/* Row 1: Category Tabs + Result Count + Sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {BAG_CATEGORIES.map((category) => {
            const active = filters.category === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 py-2 text-[12px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-[#FAF8F5] font-medium'
                    : 'text-[#78716C] hover:text-[#1C1917] hover:bg-[#F2EFE9]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 self-start md:self-auto">
          <span className="text-[12px] text-[#78716C] tabular-nums whitespace-nowrap">
            {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
          </span>

          <div className="inline-flex items-center gap-2 border border-[#D8D0C4] bg-[#FAF8F5] px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#9A6B4C] shrink-0" />
            <label htmlFor="ithal-sort" className="sr-only">
              Sort handbags
            </label>
            <select
              id="ithal-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-[12px] font-medium text-[#1C1917] focus:outline-none cursor-pointer pr-1"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 2: Material Controls + Color Swatches + Reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#EFE9E0]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* Materials */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] mr-1">
              Material
            </span>
            {MATERIAL_OPTIONS.map((material) => {
              const active = filters.materials.includes(material);
              return (
                <button
                  key={material}
                  type="button"
                  onClick={() => onToggleMaterial(material)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-[12px] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#9A6B4C] bg-[#9A6B4C] text-[#FAF8F5] font-medium'
                      : 'border-[#DDD5C9] text-[#57514C] hover:border-[#1C1917] hover:text-[#1C1917]'
                  }`}
                >
                  {material}
                </button>
              );
            })}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#78716C]">
              Color
            </span>
            <div className="flex items-center gap-2">
              {COLOR_FILTERS.map((swatch) => {
                const active = filters.colorGroup === swatch.group;
                return (
                  <button
                    key={swatch.group}
                    type="button"
                    title={swatch.label}
                    aria-label={`Filter by ${swatch.label}`}
                    aria-pressed={active}
                    onClick={() => onSelectColor(active ? null : swatch.group)}
                    className={`w-6 h-6 rounded-full cursor-pointer transition-all ${
                      active
                        ? 'ring-2 ring-offset-2 ring-offset-[#FAF8F5] ring-[#9A6B4C] scale-105'
                        : 'ring-1 ring-[#CFC7BA] hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[12px] text-[#9A6B4C] hover:text-[#1C1917] font-medium self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
