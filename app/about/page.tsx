import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export const metadata = {
  title: "About Us — Beauty Pick Hub",
  description: "Our story, mission, and the values behind every Beauty Pick Hub product.",
};

const stats = [
  { value: "2018", label: "Founded" },
  { value: "500+", label: "Products" },
  { value: "50k+", label: "Customers" },
  { value: "98%", label: "Natural Ingredients" },
];

const values = [
  {
    icon: "🌿",
    title: "Clean Formulas",
    desc: "Every product is free from parabens, sulphates, synthetic fragrances, and harsh chemicals. We believe skin thrives on what nature provides.",
    bg: "bg-violet-50 border-violet-100",
    iconBg: "bg-violet-100",
  },
  {
    icon: "🐰",
    title: "Cruelty-Free",
    desc: "We never test on animals — full stop. All our formulations are certified cruelty-free and developed using ethical, modern testing methods.",
    bg: "bg-pink-50 border-pink-100",
    iconBg: "bg-pink-100",
  },
  {
    icon: "♻️",
    title: "Sustainable Packaging",
    desc: "Our packaging is made from recycled or biodegradable materials. We're committed to reducing our footprint with every product we launch.",
    bg: "bg-sky-50 border-sky-100",
    iconBg: "bg-sky-100",
  },
  {
    icon: "🔬",
    title: "Science-Backed",
    desc: "Beauty and science together. Each formula is developed with dermatologists and tested for efficacy so you see real, visible results.",
    bg: "bg-indigo-50 border-indigo-100",
    iconBg: "bg-indigo-100",
  },
];

const team = [
  {
    name: "Isabelle Moreau",
    role: "Founder & CEO",
    bio: "Former cosmetic chemist turned entrepreneur. Isabelle built Beauty Pick Hub from her Paris apartment with a dream to make luxury skincare accessible to everyone.",
    gradient: "from-violet-100 to-pink-100",
    dot: "from-violet-300 to-pink-300",
    initials: "IM",
  },
  {
    name: "Mia Chen",
    role: "Head of Formulation",
    bio: "With 12 years in cosmetic science, Mia crafts every Beauty Pick Hub formula with precision and passion — balancing cutting-edge actives with botanical purity.",
    gradient: "from-pink-100 to-fuchsia-100",
    dot: "from-pink-300 to-fuchsia-300",
    initials: "MC",
  },
  {
    name: "Sophia Laurent",
    role: "Creative Director",
    bio: "Sophia brings the visual soul of Beauty Pick Hub to life. Her background in fine art and fashion ensures every touchpoint feels as beautiful as it performs.",
    gradient: "from-sky-100 to-indigo-100",
    dot: "from-sky-300 to-indigo-300",
    initials: "SL",
  },
  {
    name: "Aria Patel",
    role: "Head of Sustainability",
    bio: "Aria leads our environmental mission — from sourcing ethical ingredients to designing packaging that leaves a gentler mark on the planet.",
    gradient: "from-indigo-100 to-violet-100",
    dot: "from-indigo-300 to-violet-300",
    initials: "AP",
  },
];

const milestones = [
  { year: "2018", event: "Beauty Pick Hub founded in a small Paris studio with just 4 products." },
  { year: "2019", event: "First 10,000 customers and launch of the Radiance Serum." },
  { year: "2020", event: "Expanded to Haircare & Self-care categories." },
  { year: "2021", event: "Received Leaping Bunny cruelty-free certification." },
  { year: "2022", event: "Launched sustainable refill programme across all bestsellers." },
  { year: "2023", event: "Reached 50,000+ customers across 30 countries." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-violet-50 via-pink-50 to-sky-50">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-500 text-xs tracking-widest uppercase font-medium mb-6">
            Our Story
          </span>
          <h1 className="text-5xl sm:text-6xl font-light text-slate-700 tracking-tight leading-tight mb-6">
            Beauty born from{" "}
            <span className="font-semibold text-violet-400">nature</span>
          </h1>
          <p className="text-base text-slate-400 leading-relaxed max-w-xl mx-auto">
            Beauty Pick Hub was created with a single belief — that what you put on your skin should be as pure and nourishing as what you put in your body. We combine the best of botanical science with luxurious textures to create rituals you'll love every day.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-1">
              <span className="text-3xl font-semibold text-violet-500">{value}</span>
              <span className="text-xs text-slate-400 tracking-wide">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Our story */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative h-[420px]">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-100 to-pink-50 overflow-hidden">
              <div className="absolute top-8 left-8 w-32 h-32 rounded-full bg-gradient-to-br from-violet-200 to-pink-200 opacity-60 blur-2xl" />
              <div className="absolute bottom-8 right-8 w-40 h-40 rounded-full bg-gradient-to-br from-sky-200 to-indigo-200 opacity-50 blur-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-300 to-pink-300 shadow-2xl" />
                  <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br from-pink-200 to-fuchsia-300 shadow-lg opacity-80" />
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-gradient-to-br from-sky-200 to-blue-300 shadow-lg opacity-80" />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-5 py-4 border border-violet-100">
              <p className="text-xs text-slate-400 mb-1">Customer satisfaction</p>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} className="w-3.5 h-3.5 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-700">4.9 / 5.0</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-3">How it started</p>
            <h2 className="text-4xl font-light text-slate-700 tracking-tight mb-6">
              A small studio,<br />
              <span className="font-semibold text-violet-500">a big dream</span>
            </h2>
            <div className="space-y-4 text-sm text-slate-500 leading-relaxed">
              <p>
                Beauty Pick Hub began in 2018 when our founder Isabelle Moreau — a cosmetic chemist frustrated with the gap between luxury price tags and ingredient quality — decided to create something different from her Paris studio.
              </p>
              <p>
                The idea was simple: formulate with the highest-quality natural actives, keep the process transparent, and price it fairly. No misleading claims, no filler ingredients, no greenwashing.
              </p>
              <p>
                Today, Beauty Pick Hub is loved by over 50,000 customers across 30 countries. But our philosophy hasn't changed — every product we make must be something we'd give to the people we love most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-b from-violet-50/40 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-3">What we stand for</p>
            <h2 className="text-4xl font-light text-slate-700 tracking-tight">
              Our <span className="font-semibold text-slate-700">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className={`rounded-3xl border p-7 flex flex-col gap-4 ${v.bg}`}>
                <div className={`w-11 h-11 rounded-2xl ${v.iconBg} flex items-center justify-center text-xl`}>
                  {v.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-2">{v.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-3">Since 2018</p>
            <h2 className="text-4xl font-light text-slate-700 tracking-tight">
              Our <span className="font-semibold text-slate-700">Journey</span>
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-violet-100 -translate-x-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex gap-6 sm:gap-0 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`pl-12 sm:pl-0 sm:w-1/2 ${i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                    <div className={`bg-white border border-violet-100 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-shadow inline-block text-left`}>
                      <span className="text-xs font-semibold text-violet-400 tracking-widest">{m.year}</span>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{m.event}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-violet-400 ring-4 ring-violet-100 top-4" />

                  {/* Spacer for opposite side */}
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-gradient-to-br from-pink-50 via-violet-50 to-sky-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-3">The People</p>
            <h2 className="text-4xl font-light text-slate-700 tracking-tight">
              Meet the <span className="font-semibold text-slate-700">Team</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white/80 rounded-3xl border border-white overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                {/* Avatar */}
                <div className={`h-44 bg-gradient-to-br ${member.gradient} flex items-center justify-center relative`}>
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.dot} shadow-lg flex items-center justify-center`}>
                    <span className="text-white font-semibold text-sm tracking-wide">{member.initials}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-slate-700">{member.name}</h3>
                  <p className="text-xs text-violet-400 font-medium mt-0.5 mb-3">{member.role}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-violet-100 via-pink-50 to-sky-100 px-8 py-16 text-center overflow-hidden">
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-violet-200 rounded-full opacity-30 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-pink-200 rounded-full opacity-30 blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-md mx-auto">
              <p className="text-xs tracking-widest uppercase text-violet-400 mb-3">Ready to glow?</p>
              <h2 className="text-3xl font-light text-slate-700 mb-4">
                Experience Beauty Pick Hub{" "}
                <span className="font-semibold text-violet-500">for yourself</span>
              </h2>
              <p className="text-sm text-slate-400 mb-8">
                Browse our full collection and find the ritual that's right for your skin.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-violet-400 text-white text-sm font-medium hover:bg-violet-500 transition-all duration-300 hover:-translate-y-0.5 shadow-md shadow-violet-100 group"
              >
                Shop the Collection
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
