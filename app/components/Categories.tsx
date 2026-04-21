import Link from "next/link";

const categories = [
  {
    name: "Skincare",
    desc: "Serums, moisturisers & more",
    bg: "from-violet-100 to-purple-50",
    hover: "hover:shadow-violet-100",
    icon: "✦",
    iconColor: "text-violet-400",
    count: "120+ items",
  },
  {
    name: "Makeup",
    desc: "Glow-first, clean formulas",
    bg: "from-pink-100 to-fuchsia-50",
    hover: "hover:shadow-pink-100",
    icon: "◈",
    iconColor: "text-pink-400",
    count: "80+ items",
  },
  {
    name: "Haircare",
    desc: "Nourish from root to tip",
    bg: "from-sky-100 to-blue-50",
    hover: "hover:shadow-sky-100",
    icon: "❋",
    iconColor: "text-sky-400",
    count: "60+ items",
  },
  {
    name: "Self-care",
    desc: "Rituals for mind & body",
    bg: "from-indigo-100 to-violet-50",
    hover: "hover:shadow-indigo-100",
    icon: "◎",
    iconColor: "text-indigo-400",
    count: "45+ items",
  },
];

export default function Categories() {
  return (
    <section className="py-24 bg-gradient-to-b from-violet-50/50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase text-pink-400 mb-3">Explore</p>
          <h2 className="text-4xl font-light text-slate-600 tracking-tight">
            Shop by <span className="font-semibold text-slate-700">Category</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/products?category=${cat.name}`}
              className={`group relative rounded-3xl bg-gradient-to-br ${cat.bg} p-8 flex flex-col gap-3 hover:shadow-xl ${cat.hover} transition-all duration-300 hover:-translate-y-1.5 overflow-hidden`}
            >
              <div className={`absolute -bottom-4 -right-4 text-8xl opacity-10 select-none group-hover:opacity-20 transition-opacity duration-300 ${cat.iconColor}`}>
                {cat.icon}
              </div>
              <span className={`text-2xl ${cat.iconColor}`}>{cat.icon}</span>
              <div>
                <h3 className="text-base font-semibold text-slate-700">{cat.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{cat.desc}</p>
              </div>
              <span className="text-[10px] tracking-widest uppercase text-slate-400">{cat.count}</span>
              <span className={`inline-flex items-center gap-1 text-xs font-medium mt-1 group-hover:gap-2 transition-all duration-300 ${cat.iconColor}`}>
                Shop now
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
