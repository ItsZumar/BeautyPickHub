const testimonials = [
  {
    id: 1,
    name: "Sophia Laurent",
    role: "Skincare Enthusiast",
    quote:
      "The Radiance Serum has completely transformed my skin. I wake up every morning with a natural glow I've never had before. Absolutely worth every penny.",
    rating: 5,
    avatar: "SL",
    avatarBg: "bg-violet-100 text-violet-500",
    border: "border-violet-100",
  },
  {
    id: 2,
    name: "Mia Chen",
    role: "Beauty Blogger",
    quote:
      "I've tried hundreds of skincare brands and Beauty Pick Hub stands out for its purity and results. The Hydra Boost Cream is my forever holy grail product.",
    rating: 5,
    avatar: "MC",
    avatarBg: "bg-pink-100 text-pink-500",
    border: "border-pink-100",
  },
  {
    id: 3,
    name: "Isabelle Moreau",
    role: "Wellness Coach",
    quote:
      "Finally, a brand that aligns with my values. Clean ingredients, sustainable packaging, and results that speak for themselves. I recommend Beauty Pick Hub to everyone.",
    rating: 5,
    avatar: "IM",
    avatarBg: "bg-sky-100 text-sky-500",
    border: "border-sky-100",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-pink-50 via-violet-50 to-sky-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase text-violet-400 mb-3">Kind Words</p>
          <h2 className="text-4xl font-light text-slate-600 tracking-tight">
            Loved by <span className="font-semibold text-slate-700">Thousands</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className={`bg-white/80 backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border ${t.border}`}
            >
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm text-slate-500 leading-relaxed italic">"{t.quote}"</p>

              <div className={`flex items-center gap-3 mt-auto pt-4 border-t ${t.border}`}>
                <div className={`w-9 h-9 rounded-full ${t.avatarBg} flex items-center justify-center text-xs font-semibold`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-600">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
