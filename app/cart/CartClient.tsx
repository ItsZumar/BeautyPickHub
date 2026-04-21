"use client";

import Link from "next/link";
import { useCart } from "../lib/cartContext";
import type { CartItem } from "../lib/cartContext";

function CartRow({ item }: { item: CartItem }) {
  const { updateQty, removeFromCart } = useCart();
  const { product, qty } = item;

  return (
    <div className="flex items-center gap-5 py-5 border-b border-slate-100">
      {/* Product visual */}
      <Link href={`/products/${product.id}`} className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center hover:opacity-90 transition-opacity`}>
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${product.dotGradient} shadow-md`} />
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link href={`/products/${product.id}`} className="text-sm font-semibold text-slate-700 hover:text-violet-500 transition-colors line-clamp-1">
          {product.name}
        </Link>
        <p className="text-xs text-slate-400 mt-0.5">{product.subtitle}</p>
        <span className="inline-block mt-1.5 text-[10px] tracking-widest uppercase text-violet-400 bg-violet-50 px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center rounded-full border border-slate-200 bg-white overflow-hidden flex-shrink-0">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => updateQty(product.id, qty - 1)}
          className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
          </svg>
        </button>
        <span className="w-8 text-center text-sm font-semibold text-slate-700 select-none">{qty}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => updateQty(product.id, qty + 1)}
          className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-7-7h14" />
          </svg>
        </button>
      </div>

      {/* Line price */}
      <p className="w-20 text-right text-sm font-semibold text-violet-500 flex-shrink-0">
        ${(product.price * qty).toFixed(2)}
      </p>

      {/* Remove */}
      <button
        type="button"
        aria-label="Remove item"
        onClick={() => removeFromCart(product.id)}
        className="flex-shrink-0 w-8 h-8 rounded-full text-slate-300 hover:text-pink-400 hover:bg-pink-50 flex items-center justify-center transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
        </svg>
      </button>
    </div>
  );
}

export default function CartClient() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  const shipping = totalPrice >= 60 ? 0 : 5.99;
  const orderTotal = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        <div className="w-20 h-20 rounded-full bg-violet-100 flex items-center justify-center mb-5">
          <svg className="w-9 h-9 text-violet-300" fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-600 mb-2">Your bag is empty</h2>
        <p className="text-sm text-slate-400 mb-8">Discover our collection and add something you'll love.</p>
        <Link
          href="/products"
          className="px-8 py-3 rounded-full bg-violet-400 text-white text-sm font-medium hover:bg-violet-500 transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-violet-100"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-10 items-start">
      {/* Cart items */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm px-6">
          {/* Header row */}
          <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto] gap-5 py-4 border-b border-slate-100">
            <span className="text-xs tracking-widest uppercase text-slate-400">Product</span>
            <span className="text-xs tracking-widest uppercase text-slate-400 w-24 text-center">Quantity</span>
            <span className="text-xs tracking-widest uppercase text-slate-400 w-20 text-right">Price</span>
            <span className="w-8" />
          </div>

          {items.map((item) => (
            <CartRow key={item.product.id} item={item} />
          ))}

          {/* Footer actions */}
          <div className="flex items-center justify-between py-4">
            <Link href="/products" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-violet-500 transition-colors group">
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" />
              </svg>
              Continue shopping
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="text-xs text-pink-400 hover:text-pink-600 underline underline-offset-2 transition-colors"
            >
              Clear cart
            </button>
          </div>
        </div>
      </div>

      {/* Order summary */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-5 sticky top-24">
        <h2 className="text-base font-semibold text-slate-700 tracking-wide">Order Summary</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-slate-500">
            <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Shipping</span>
            {shipping === 0 ? (
              <span className="text-violet-500 font-medium">Free</span>
            ) : (
              <span>${shipping.toFixed(2)}</span>
            )}
          </div>
          {shipping > 0 && (
            <p className="text-xs text-slate-400 bg-violet-50 rounded-xl px-3 py-2">
              Add <span className="font-medium text-violet-500">${(60 - totalPrice).toFixed(2)}</span> more for free shipping
            </p>
          )}
        </div>

        <div className="h-px bg-slate-100" />

        <div className="flex justify-between text-base font-semibold text-slate-700">
          <span>Total</span>
          <span className="text-violet-500">${orderTotal.toFixed(2)}</span>
        </div>

        <button
          type="button"
          className="w-full py-3.5 rounded-full bg-violet-400 text-white text-sm font-medium tracking-wide hover:bg-violet-500 transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-violet-100 hover:shadow-violet-200"
        >
          Checkout
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
          </svg>
          Secure checkout
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[
            { icon: "🚚", label: "Free returns" },
            { icon: "✨", label: "Gift wrap" },
            { icon: "🔒", label: "Safe payment" },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-violet-50/60">
              <span className="text-base">{icon}</span>
              <span className="text-[9px] text-slate-400 text-center leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
