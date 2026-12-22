import { Hero } from "@/components/home/hero";
import { ProductSection } from "@/components/home/product-section";
import { CategorySection } from "@/components/home/category-section";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductSection
        title="Featured"
        href="/shop"
        products={products.filter((p) => p.isFeatured)}
      />
      <CategorySection />
      <ProductSection
        title="New arrivals"
        href="/shop?sort=new"
        products={products.filter((p) => p.isNew)}
      />
    </>
  );
}