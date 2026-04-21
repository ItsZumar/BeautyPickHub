import { notFound } from "next/navigation";
import { products } from "../../lib/products";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductDetailClient from "./ProductDetailClient";

export async function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) return {};
  return {
    title: `${product.name} — Beauty Pick Hub`,
    description: product.description.slice(0, 155),
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/30 to-white">
      <Navbar />
      <main className="pt-24 pb-16">
        <ProductDetailClient product={product} related={related} />
      </main>
      <Footer />
    </div>
  );
}
