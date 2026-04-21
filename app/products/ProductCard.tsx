"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "../lib/products";
import { useCart } from "../lib/cartContext";

const categoryColors: Record<string, string> = {
  Skincare:  "text-violet-500 bg-violet-50",
  Makeup:    "text-pink-500 bg-pink-50",
  Haircare:  "text-sky-500 bg-sky-50",
  "Self-care": "text-indigo-500 bg-indigo-50",
};

export default function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 border border-slate-100">
      {/* Product image area */}
      <Link href={`/products/${product.id}`} className={`relative h-56 bg-linear-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <>
            {/* Decorative ring */}
            <div className={`absolute w-40 h-40 rounded-full bg-linear-to-br ${product.dotGradient} opacity-20 blur-xl`} />
            {/* Product visual */}
            <div className="relative flex flex-col items-center gap-3">
              <div className={`w-24 h-24 rounded-full bg-linear-to-br ${product.dotGradient} shadow-lg group-hover:scale-105 transition-transform duration-300`} />
              <div className={`w-12 h-3 rounded-full bg-linear-to-br ${product.dotGradient} opacity-30 blur-sm`} />
            </div>
          </>
        )}

        {/* Tag badge */}
        {product.tag && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/80 text-[10px] tracking-widest uppercase font-medium text-slate-500 backdrop-blur-sm shadow-sm">
            {product.tag}
          </span>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
        >
          <svg
            className={`w-4 h-4 transition-colors ${wishlisted ? "text-pink-500 fill-pink-500" : "text-slate-400"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </button>

        {/* Category pill */}
        <span className={`absolute bottom-4 right-4 px-2.5 py-1 rounded-full text-[10px] tracking-wide font-medium ${categoryColors[product.category]}`}>
          {product.category}
        </span>
      </Link>

      {/* Card body */}
      <div className="p-5">
        <Link href={`/products/${product.id}`} className="text-sm font-semibold text-slate-700 leading-snug hover:text-violet-500 transition-colors">
          {product.name}
        </Link>
        <p className="text-xs text-slate-400 mt-1">{product.subtitle}</p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-violet-500">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 text-xs px-4 py-2 rounded-full font-medium transition-all duration-300 ${
              added
                ? "bg-green-100 text-green-600 border border-green-200"
                : "border border-violet-200 text-violet-500 hover:bg-violet-400 hover:text-white hover:border-violet-400 hover:-translate-y-0.5"
            }`}
          >
            {added ? (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Added
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
