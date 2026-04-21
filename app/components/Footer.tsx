import Link from "next/link";

const shopLinks = ["Skincare", "Makeup", "Haircare", "Self-care", "New Arrivals", "Best Sellers"];
const companyLinks = [
  { label: "About Us",      href: "/about" },
  { label: "Journal",       href: "#" },
  { label: "Sustainability", href: "#" },
  { label: "Careers",       href: "#" },
  { label: "Press",         href: "#" },
];
const supportLinks = ["FAQ", "Shipping & Returns", "Track Order", "Contact Us"];

const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.88a8.16 8.16 0 0 0 4.77 1.52V7.01a4.85 4.85 0 0 1-1-.32z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-violet-50 border-t border-violet-100">
      {/* Main grid */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-1">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2.5 group mb-4">
            <span className="relative flex items-center justify-center w-7 h-7">
              <span className="absolute w-4 h-4 rounded-full bg-violet-200 opacity-70" />
              <span className="absolute w-3 h-3 rounded-full bg-pink-300 opacity-80 translate-x-1 -translate-y-0.5" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-violet-500" />
            </span>
            <span className="text-base font-semibold tracking-[0.2em] text-violet-500 uppercase">Beauty Pick Hub</span>
          </Link>

          <p className="text-xs text-slate-400 leading-relaxed max-w-xs mb-6">
            Luxury skincare rooted in nature. Pure ingredients, visible results, and rituals crafted for skin that glows from within.
          </p>

          {/* Social links */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-slate-400 font-medium mb-3">Follow Us</p>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-white border border-violet-100 text-slate-400 flex items-center justify-center hover:bg-violet-400 hover:text-white hover:border-violet-400 transition-all duration-200 hover:-translate-y-0.5"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Shop links */}
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-4">Shop</h4>
          <ul className="space-y-2.5">
            {shopLinks.map((item) => (
              <li key={item}>
                <Link href="/products" className="text-sm text-slate-400 hover:text-violet-500 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company links */}
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-4">Company</h4>
          <ul className="space-y-2.5">
            {companyLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-sm text-slate-400 hover:text-violet-500 transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-4">Get in Touch</h4>
          <ul className="space-y-4">
            <li>
              <a href="mailto:hello@beautypickhub.com" className="flex items-start gap-3 group">
                <span className="w-7 h-7 rounded-full bg-pink-100 text-pink-400 flex items-center justify-center flex-shrink-0 group-hover:bg-pink-400 group-hover:text-white transition-all duration-200">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </span>
                <div>
                  <p className="text-[10px] text-slate-400 tracking-wide">Email</p>
                  <p className="text-xs text-slate-500 group-hover:text-violet-500 transition-colors">hello@beautypickhub.com</p>
                </div>
              </a>
            </li>
            <li>
              <a href="tel:+18005550199" className="flex items-start gap-3 group">
                <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-400 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-400 group-hover:text-white transition-all duration-200">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[10px] text-slate-400 tracking-wide">Phone</p>
                  <p className="text-xs text-slate-500 group-hover:text-violet-500 transition-colors">+1 (800) 555-0199</p>
                </div>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-sky-100 text-sky-400 flex items-center justify-center flex-shrink-0">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </span>
              <div>
                <p className="text-[10px] text-slate-400 tracking-wide">Address</p>
                <p className="text-xs text-slate-500 leading-relaxed">24 Bloom Street<br />New York, NY 10001</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-violet-100" />
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Beauty Pick Hub. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((item) => (
            <a key={item} href="#" className="text-xs text-slate-400 hover:text-violet-500 transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
