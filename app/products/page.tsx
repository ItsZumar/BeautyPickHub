import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductsClient from "./ProductsClient";

export const metadata = {
  title: "Shop All — Beauty Pick Hub",
  description: "Browse our full collection of luxury skincare, makeup, haircare and self-care.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/40 to-white">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Page header */}
          <div className="mb-10">
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-2">Our Collection</p>
            <h1 className="text-4xl font-light text-slate-700 tracking-tight">
              Shop <span className="font-semibold text-violet-500">All Products</span>
            </h1>
          </div>
          <ProductsClient />
        </div>
      </main>
      <Footer />
    </div>
  );
}
