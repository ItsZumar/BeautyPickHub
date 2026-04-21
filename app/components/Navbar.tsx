"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../lib/cartContext";
import { usePathname } from "next/navigation";
import SearchModal from "./SearchModal";

const links = [
  { label: "Home",  href: "/" },
  { label: "Shop",  href: "/products" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-violet-100/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          {/* Petal icon mark */}
          <span className="relative flex items-center justify-center w-8 h-8">
            <span className="absolute w-5 h-5 rounded-full bg-violet-200 opacity-70 group-hover:scale-110 transition-transform duration-300" />
            <span className="absolute w-3.5 h-3.5 rounded-full bg-pink-300 opacity-80 translate-x-1 -translate-y-1 group-hover:translate-x-1.5 transition-transform duration-300" />
            <span className="relative w-2 h-2 rounded-full bg-violet-500" />
          </span>
          <span className="text-lg font-semibold tracking-[0.2em] text-violet-500 uppercase">
            Beauty Pick Hub
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`relative px-4 py-1.5 text-sm rounded-full transition-colors duration-200 ${
                    active
                      ? "text-violet-600 bg-violet-50"
                      : "text-slate-400 hover:text-violet-500 hover:bg-violet-50/60"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-400" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-all duration-200"
          >
            <svg className="w-4.5 h-4.5 w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label={`Cart, ${totalItems} items`}
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-all duration-200"
          >
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-pink-400 text-white text-[9px] font-semibold rounded-full flex items-center justify-center leading-none">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </Link>

          {/* CTA */}
          <Link
            href="/products"
            className="ml-1 px-5 py-2 rounded-full bg-violet-400 text-white text-xs font-medium tracking-wide hover:bg-violet-500 transition-all duration-200 hover:-translate-y-px shadow-sm shadow-violet-200"
          >
            Shop Now
          </Link>
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            href="/cart"
            aria-label={`Cart, ${totalItems} items`}
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-400"
          >
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-pink-400 text-white text-[9px] font-semibold rounded-full flex items-center justify-center leading-none">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-violet-100/60 px-6 py-5 flex flex-col gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  active
                    ? "text-violet-600 bg-violet-50 font-medium"
                    : "text-slate-400 hover:text-violet-500 hover:bg-violet-50/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="h-px bg-violet-100 my-2" />
          <Link
            href="/products"
            onClick={() => setOpen(false)}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-center bg-violet-400 text-white hover:bg-violet-500 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </nav>
  );
}
