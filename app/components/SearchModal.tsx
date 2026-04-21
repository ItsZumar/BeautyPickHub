"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { products } from "../lib/products";
import type { Product } from "../lib/products";

const categoryColors: Record<string, string> = {
  Skincare:    "text-violet-500 bg-violet-50",
  Makeup:      "text-pink-500 bg-pink-50",
  Haircare:    "text-sky-500 bg-sky-50",
  "Self-care": "text-indigo-500 bg-indigo-50",
};

function highlight(text: string, query: string) {
  if (!query.trim()) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-violet-100 text-violet-600 rounded px-0.5 not-italic font-medium">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results: Product[] = query.trim().length < 2
    ? []
    : products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6);

  const popular = products.filter((p) => p.tag === "Best Seller").slice(0, 4);

  const close = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  // Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={close}
      />

      {/* Panel */}
      <div className="relative z-10 bg-white shadow-2xl w-full max-h-[85vh] flex flex-col mt-16">
        {/* Search input row */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
          <svg className="w-5 h-5 text-violet-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, categories…"
            className="flex-1 text-sm text-slate-700 placeholder-slate-300 outline-none bg-transparent"
          />

          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="text-slate-300 hover:text-slate-500 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <button
            type="button"
            onClick={close}
            className="ml-1 text-xs text-slate-400 hover:text-slate-600 transition-colors px-2 py-1 rounded border border-slate-200"
          >
            Esc
          </button>
        </div>

        {/* Results area */}
        <div className="overflow-y-auto flex-1 px-6 py-4">

          {/* Active search results */}
          {query.trim().length >= 2 && (
            <>
              {results.length > 0 ? (
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-slate-400 font-medium mb-3">
                    {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
                  </p>
                  <ul className="space-y-1">
                    {results.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/products/${p.id}`}
                          onClick={close}
                          className="flex items-center gap-4 px-3 py-3 rounded-2xl hover:bg-violet-50 transition-colors group"
                        >
                          {/* Swatch */}
                          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center flex-shrink-0`}>
                            <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${p.dotGradient}`} />
                          </div>

                          {/* Text */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-700 group-hover:text-violet-600 transition-colors">
                              {highlight(p.name, query)}
                            </p>
                            <p className="text-xs text-slate-400 mt-0.5">{highlight(p.subtitle, query)}</p>
                          </div>

                          {/* Meta */}
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${categoryColors[p.category]}`}>
                              {highlight(p.category, query)}
                            </span>
                            <span className="text-sm font-semibold text-violet-500">${p.price.toFixed(2)}</span>
                          </div>

                          <svg className="w-4 h-4 text-slate-300 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* View all results link */}
                  <Link
                    href="/products"
                    onClick={close}
                    className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl border border-violet-100 text-xs text-violet-500 hover:bg-violet-50 transition-colors group"
                  >
                    View all products
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-violet-50 flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-violet-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-slate-500">No results for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-slate-400 mt-1">Try searching for a product name or category</p>
                </div>
              )}
            </>
          )}

          {/* Default state — popular picks */}
          {query.trim().length < 2 && (
            <div>
              <p className="text-[10px] tracking-widest uppercase text-slate-400 font-medium mb-3">Best Sellers</p>
              <ul className="space-y-1">
                {popular.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.id}`}
                      onClick={close}
                      className="flex items-center gap-4 px-3 py-3 rounded-2xl hover:bg-violet-50 transition-colors group"
                    >
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center flex-shrink-0`}>
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${p.dotGradient}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-700 group-hover:text-violet-600 transition-colors">{p.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{p.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${categoryColors[p.category]}`}>{p.category}</span>
                        <span className="text-sm font-semibold text-violet-500">${p.price.toFixed(2)}</span>
                      </div>
                      <svg className="w-4 h-4 text-slate-300 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Quick category links */}
              <div className="mt-6">
                <p className="text-[10px] tracking-widest uppercase text-slate-400 font-medium mb-3">Browse by Category</p>
                <div className="flex flex-wrap gap-2">
                  {["Skincare", "Makeup", "Haircare", "Self-care"].map((cat) => (
                    <Link
                      key={cat}
                      href="/products"
                      onClick={close}
                      className="px-4 py-1.5 rounded-full border border-violet-100 text-xs text-violet-500 hover:bg-violet-400 hover:text-white hover:border-violet-400 transition-all duration-200"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
