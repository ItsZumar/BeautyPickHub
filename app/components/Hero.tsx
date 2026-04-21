import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-sky-50 pt-16">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="flex flex-col items-start">
          <span className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-500 text-xs tracking-widest uppercase font-medium">
            New Collection · Spring 2025
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-slate-700 leading-tight tracking-tight mb-6">
            Glow <br />
            <em className="not-italic font-semibold text-violet-400">Naturally.</em>
          </h1>
          <p className="text-base text-slate-400 leading-relaxed max-w-md mb-10">
            Discover skincare rituals rooted in nature. Pure ingredients, luxurious textures,
            and visible results — crafted for skin that glows from within.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="px-8 py-3.5 rounded-full bg-violet-400 text-white text-sm tracking-wide font-medium hover:bg-violet-500 transition-all duration-300 shadow-md shadow-violet-100 hover:shadow-violet-200 hover:-translate-y-0.5"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="px-8 py-3.5 rounded-full border border-slate-200 text-slate-500 text-sm tracking-wide font-medium bg-white/60 hover:bg-white transition-all duration-300 hover:-translate-y-0.5"
            >
              Our Story
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8">
            {[["500+", "Products"], ["98%", "Natural"], ["50k+", "Happy Customers"]].map(([val, label]) => (
              <div key={label} className="flex flex-col">
                <span className="text-xl font-semibold text-slate-600">{val}</span>
                <span className="text-xs text-slate-400 tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual card stack */}
        <div className="relative flex items-center justify-center h-[480px]">
          <div className="absolute w-64 h-80 rounded-3xl bg-gradient-to-br from-sky-100 to-blue-100 shadow-xl rotate-6 top-6 right-8" />
          <div className="absolute w-64 h-80 rounded-3xl bg-gradient-to-br from-pink-100 to-fuchsia-100 shadow-xl -rotate-3 top-10 right-12" />
          <div className="relative w-64 h-80 rounded-3xl bg-gradient-to-br from-violet-50 to-pink-50 shadow-2xl flex flex-col items-center justify-center gap-4 border border-violet-100">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-200 to-pink-200 shadow-inner" />
            <div className="text-center px-6">
              <p className="text-sm font-semibold text-slate-600 tracking-wide">Radiance Serum</p>
              <p className="text-xs text-slate-400 mt-1">Vitamin C · Niacinamide</p>
              <p className="mt-3 text-violet-400 font-semibold">$48.00</p>
            </div>
            <span className="px-4 py-1 rounded-full bg-pink-100 text-pink-500 text-[10px] tracking-widest uppercase">
              Best Seller
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
