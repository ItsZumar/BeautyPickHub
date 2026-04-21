"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "../../lib/products";
import { useCart } from "../../lib/cartContext";

const categoryColors: Record<string, string> = {
  Skincare:    "text-violet-500 bg-violet-50 border-violet-100",
  Makeup:      "text-pink-500 bg-pink-50 border-pink-100",
  Haircare:    "text-sky-500 bg-sky-50 border-sky-100",
  "Self-care": "text-indigo-500 bg-indigo-50 border-indigo-100",
};

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= Math.round(rating) ? "text-pink-400" : "text-slate-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-slate-500 font-medium">{rating}</span>
      <span className="text-xs text-slate-400">({reviews.toLocaleString()} reviews)</span>
    </div>
  );
}

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className={`relative h-36 bg-linear-to-br ${product.gradient} flex items-center justify-center`}>
        {product.image ? (
          <Image src={product.image} alt={product.name} fill sizes="25vw" className="object-cover" />
        ) : (
          <div className={`w-14 h-14 rounded-full bg-linear-to-br ${product.dotGradient} shadow-md group-hover:scale-110 transition-transform duration-300`} />
        )}
      </div>
      <div className="p-4">
        <p className="text-sm font-semibold text-slate-700 leading-snug">{product.name}</p>
        <p className="text-xs text-slate-400 mt-0.5">{product.subtitle}</p>
        <p className="text-sm font-semibold text-violet-500 mt-2">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "ingredients">("description");
  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400 mb-10">
        <Link href="/" className="hover:text-violet-500 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-violet-500 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-slate-500">{product.name}</span>
      </nav>

      {/* Main detail grid */}
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

        {/* Left — Product image */}
        <div className="sticky top-24 space-y-4">
          <div className={`relative rounded-3xl bg-linear-to-br ${product.gradient} h-115 flex items-center justify-center overflow-hidden`}>
            {product.image ? (
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover rounded-3xl" />
            ) : (
              <>
                <div className={`absolute w-64 h-64 rounded-full bg-linear-to-br ${product.dotGradient} opacity-20 blur-3xl`} />
                <div className="relative flex flex-col items-center gap-4">
                  <div className={`w-40 h-40 rounded-full bg-linear-to-br ${product.dotGradient} shadow-2xl`} />
                  <div className={`w-24 h-4 rounded-full bg-linear-to-br ${product.dotGradient} opacity-20 blur-sm`} />
                </div>
              </>
            )}

            {product.tag && (
              <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-[10px] tracking-widest uppercase font-medium text-slate-500 shadow-sm">
                {product.tag}
              </span>
            )}

            <button
              type="button"
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => setWishlisted((w) => !w)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-sm flex items-center justify-center hover:bg-white transition-colors"
            >
              <svg
                className={`w-5 h-5 transition-colors ${wishlisted ? "text-pink-500 fill-pink-500" : "text-slate-400"}`}
                fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </button>
          </div>

          {/* Thumbnail swatches */}
          <div className="flex gap-3">
            {[product.gradient, "from-pink-100 to-fuchsia-50", "from-sky-100 to-blue-50"].map((g, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View shade ${i + 1}`}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${g} border-2 transition-all ${i === 0 ? "border-violet-400 shadow-md" : "border-transparent hover:border-violet-200"}`}
              />
            ))}
          </div>
        </div>

        {/* Right — Product info */}
        <div className="space-y-6">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[product.category]}`}>
            {product.category}
          </span>

          <div>
            <h1 className="text-3xl sm:text-4xl font-light text-slate-700 tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-slate-400 mt-1.5 tracking-wide">{product.subtitle}</p>
          </div>

          <StarRating rating={product.rating} reviews={product.reviews} />

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-violet-500">${product.price.toFixed(2)}</span>
            <span className="text-sm text-slate-400 line-through">${(product.price * 1.2).toFixed(2)}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-pink-100 text-pink-500 font-medium">Save 20%</span>
          </div>

          <p className="text-xs text-slate-400 tracking-wide">
            Size: <span className="text-slate-500 font-medium">{product.size}</span>
          </p>

          {/* Tabs */}
          <div>
            <div className="flex gap-1 p-1 bg-slate-100 rounded-full w-fit">
              {(["description", "ingredients"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-1.5 rounded-full text-xs font-medium capitalize transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-white text-violet-600 shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-4 text-sm text-slate-500 leading-relaxed">
              {activeTab === "description" ? (
                <>
                  <p>{product.description}</p>
                  <ul className="mt-4 space-y-2">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <svg className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        {b}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="leading-7">{product.ingredients}</p>
              )}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center rounded-full border border-slate-200 bg-white overflow-hidden">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                </svg>
              </button>
              <span className="w-10 text-center text-sm font-semibold text-slate-700 select-none">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-7-7h14" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                added
                  ? "bg-green-100 text-green-600 border border-green-200"
                  : "bg-violet-400 text-white hover:bg-violet-500 shadow-md shadow-violet-100 hover:shadow-violet-200 hover:-translate-y-0.5"
              }`}
            >
              {added ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  Added to Cart
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
                  </svg>
                  Add to Cart · ${(product.price * qty).toFixed(2)}
                </>
              )}
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: "🌿", label: "100% Natural" },
              { icon: "🐰", label: "Cruelty-Free" },
              { icon: "♻️",  label: "Sustainable" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-violet-50/60 border border-violet-100">
                <span className="text-lg">{icon}</span>
                <span className="text-[10px] text-slate-500 font-medium text-center leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-light text-slate-700">
              You may also <span className="font-semibold text-violet-500">like</span>
            </h2>
            <Link
              href="/products"
              className="text-sm text-slate-400 hover:text-violet-500 transition-colors inline-flex items-center gap-1 group"
            >
              View all
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => <RelatedCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
