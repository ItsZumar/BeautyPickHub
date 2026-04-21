"use client";

import { useState } from "react";
import Link from "next/link";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("loading");
    setErrorMsg("");

    // Simulate API call
    await new Promise((r) => setTimeout(r, 900));

    if (!trimmed.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("success");
  }

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative rounded-3xl bg-gradient-to-br from-violet-100 via-pink-50 to-sky-100 px-8 py-16 text-center overflow-hidden">
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-violet-200 rounded-full opacity-30 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-pink-200 rounded-full opacity-30 blur-2xl pointer-events-none" />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-sky-200 rounded-full opacity-20 blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-lg mx-auto">
            <p className="text-xs tracking-widest uppercase text-violet-400 mb-3">Stay in the loop</p>
            <h2 className="text-4xl font-light text-slate-700 tracking-tight mb-4">
              Your skin deserves{" "}
              <span className="font-semibold text-violet-500">the best</span>
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-10">
              Subscribe to receive exclusive offers, skincare rituals, and new arrivals — delivered softly to your inbox.
            </p>

            {status === "success" ? (
              <div className="flex flex-col items-center gap-4">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-violet-400 text-white text-sm font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  You&apos;re on the list — welcome!
                </div>
                <Link
                  href="/products"
                  className="text-sm text-violet-500 hover:text-violet-600 underline underline-offset-4 transition-colors"
                >
                  Shop the collection →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
                  placeholder="your@email.com"
                  disabled={status === "loading"}
                  className="flex-1 px-5 py-3 rounded-full bg-white/80 border border-violet-100 text-sm text-slate-600 placeholder-slate-300 outline-none focus:ring-2 focus:ring-violet-200 transition disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="px-7 py-3 rounded-full bg-violet-400 text-white text-sm font-medium tracking-wide hover:bg-violet-500 transition-all duration-300 shadow-md shadow-violet-100 hover:-translate-y-0.5 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 flex items-center justify-center gap-2 min-w-27.5"
                >
                  {status === "loading" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3V4a10 10 0 100 10h-2a8 8 0 01-8-8z" />
                      </svg>
                      Sending…
                    </>
                  ) : "Subscribe"}
                </button>
              </form>
            )}

            {status === "error" && (
              <p className="mt-3 text-xs text-pink-500">{errorMsg}</p>
            )}

            {status !== "success" && (
              <p className="mt-5 text-xs text-slate-400">No spam, ever. Unsubscribe anytime.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
