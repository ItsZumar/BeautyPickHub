"use client";

import Link from "next/link";
import Image from "next/image";
import { products } from "../lib/products";
import { useCart } from "../lib/cartContext";

const featured = products.slice(0, 4);

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase text-pink-400 mb-3">Curated for you</p>
          <h2 className="text-4xl font-light text-slate-600 tracking-tight">
            Featured <span className="font-semibold text-slate-700">Products</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <div
              key={p.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 border border-slate-100 flex flex-col"
            >
              <Link href={`/products/${p.id}`} className="block">
                <div className={`relative h-52 bg-linear-to-br ${p.gradient} flex items-center justify-center`}>
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className={`w-20 h-20 rounded-full bg-linear-to-br ${p.dotGradient} shadow-md group-hover:scale-110 transition-transform duration-300`} />
                  )}
                  {p.tag && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-medium bg-white/70 text-slate-600">
                      {p.tag}
                    </span>
                  )}
                </div>
              </Link>
              <div className="p-5 flex flex-col flex-1">
                <Link href={`/products/${p.id}`} className="block flex-1">
                  <h3 className="text-sm font-semibold text-slate-700 hover:text-violet-500 transition-colors">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{p.subtitle}</p>
                </Link>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-violet-500 font-semibold text-sm">${p.price.toFixed(2)}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(p)}
                    className="text-xs px-4 py-1.5 rounded-full border border-violet-200 text-violet-500 hover:bg-violet-400 hover:text-white hover:border-violet-400 transition-all duration-300"
                  >
                    Add to bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-violet-500 transition-colors tracking-wide group"
          >
            View all products
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
