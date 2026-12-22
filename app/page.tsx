import { Hero } from "@/components/home/hero";
import { ProductSection } from "@/components/home/product-section";
import { CategorySection } from "@/components/home/category-section";
import { products } from "@/data/products";
import { Reveal } from "@/components/ui/reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductSection
        title="Featured"
        href="/shop"
        products={products.filter((p) => p.isFeatured)}
      />
      <Reveal><CategorySection /></Reveal>
      <ProductSection
        title="New arrivals"
        href="/shop?sort=new"
        products={products.filter((p) => p.isNew)}
      />
    </>
  );
}