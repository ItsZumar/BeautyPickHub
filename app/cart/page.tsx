import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartClient from "./CartClient";

export const metadata = {
  title: "Your Cart — Beauty Pick Hub",
};

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/30 to-white">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10">
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-2">Your Bag</p>
            <h1 className="text-4xl font-light text-slate-700 tracking-tight">
              Shopping <span className="font-semibold text-violet-500">Cart</span>
            </h1>
          </div>
          <CartClient />
        </div>
      </main>
      <Footer />
    </div>
  );
}
