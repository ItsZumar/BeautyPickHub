"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { products, priceRanges } from "../lib/products";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";

const PAGE_SIZE = 9;

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get("category");
    return cat ? [cat] : [];
  });
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange);
      if (range) list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [selectedCategories, selectedPriceRange, sortBy]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setPage(1);
  }

  function clearFilters() {
    setSelectedCategories([]);
    setSelectedPriceRange(null);
    setSortBy("default");
    setPage(1);
  }

  const hasFilters = selectedCategories.length > 0 || selectedPriceRange !== null;

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-200 text-sm text-violet-500 hover:bg-violet-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
            </svg>
            Filters
            {hasFilters && (
              <span className="w-5 h-5 rounded-full bg-violet-400 text-white text-[10px] flex items-center justify-center">
                {selectedCategories.length + (selectedPriceRange ? 1 : 0)}
              </span>
            )}
          </button>

          <span className="text-sm text-slate-400">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </span>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-pink-400 hover:text-pink-600 underline underline-offset-2 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        <select
          value={sortBy}
          onChange={(e) => { setSortBy(e.target.value as typeof sortBy); setPage(1); }}
          className="text-sm border border-slate-200 rounded-full px-4 py-2 text-slate-500 outline-none focus:ring-2 focus:ring-violet-200 bg-white cursor-pointer"
        >
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <div className="flex gap-8">
        {/* Sidebar — desktop */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <FilterSidebar
            selectedCategories={selectedCategories}
            selectedPriceRange={selectedPriceRange}
            onToggleCategory={toggleCategory}
            onSelectPriceRange={setSelectedPriceRange}
            onClear={clearFilters}
          />
        </aside>

        {/* Mobile filter drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <aside className="relative ml-auto w-72 h-full bg-white shadow-2xl p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-semibold text-slate-700 tracking-wide">Filters</span>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-slate-400 hover:text-violet-500 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <FilterSidebar
                selectedCategories={selectedCategories}
                selectedPriceRange={selectedPriceRange}
                onToggleCategory={toggleCategory}
                onSelectPriceRange={setSelectedPriceRange}
                onClear={clearFilters}
              />
            </aside>
          </div>
        )}

        {/* Product grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-violet-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
              </div>
              <p className="text-slate-500 font-medium">No products found</p>
              <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 px-6 py-2 rounded-full bg-violet-400 text-white text-sm hover:bg-violet-500 transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    type="button"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page === 1}
                    aria-label="Previous page"
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-violet-300 hover:text-violet-500 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
                        n === page
                          ? "bg-violet-400 text-white shadow-sm shadow-violet-100"
                          : "border border-slate-200 text-slate-500 hover:border-violet-300 hover:text-violet-500"
                      }`}
                    >
                      {n}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page === totalPages}
                    aria-label="Next page"
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-violet-300 hover:text-violet-500 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
