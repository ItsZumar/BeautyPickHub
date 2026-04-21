"use client";

import { categories, priceRanges } from "../lib/products";

type Props = {
  selectedCategories: string[];
  selectedPriceRange: string | null;
  onToggleCategory: (cat: string) => void;
  onSelectPriceRange: (range: string | null) => void;
  onClear: () => void;
};

export default function FilterSidebar({
  selectedCategories,
  selectedPriceRange,
  onToggleCategory,
  onSelectPriceRange,
  onClear,
}: Props) {
  const hasFilters = selectedCategories.length > 0 || selectedPriceRange !== null;

  return (
    <div className="space-y-8">
      {/* Category filter */}
      <div>
        <h3 className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-4">
          Category
        </h3>
        <ul className="space-y-2.5">
          {categories.map((cat) => {
            const active = selectedCategories.includes(cat);
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => onToggleCategory(cat)}
                  className={`w-full flex items-center gap-3 text-sm transition-colors group ${
                    active ? "text-violet-600" : "text-slate-400 hover:text-violet-500"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                      active
                        ? "bg-violet-400 border-violet-400"
                        : "border-slate-300 group-hover:border-violet-300"
                    }`}
                  >
                    {active && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    )}
                  </span>
                  {cat}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Divider */}
      <div className="h-px bg-violet-100" />

      {/* Price filter */}
      <div>
        <h3 className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-4">
          Price
        </h3>
        <ul className="space-y-2.5">
          {priceRanges.map((range) => {
            const active = selectedPriceRange === range.label;
            return (
              <li key={range.label}>
                <button
                  type="button"
                  onClick={() => onSelectPriceRange(active ? null : range.label)}
                  className={`w-full flex items-center gap-3 text-sm transition-colors group ${
                    active ? "text-pink-500" : "text-slate-400 hover:text-pink-400"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                      active
                        ? "bg-pink-400 border-pink-400"
                        : "border-slate-300 group-hover:border-pink-300"
                    }`}
                  >
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </span>
                  {range.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Clear */}
      {hasFilters && (
        <>
          <div className="h-px bg-violet-100" />
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-pink-400 hover:text-pink-600 underline underline-offset-2 transition-colors"
          >
            Clear all filters
          </button>
        </>
      )}
    </div>
  );
}
