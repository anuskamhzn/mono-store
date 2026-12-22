import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

interface ProductSectionProps {
  title: string;
  href: string;
  products: Product[];
}

export function ProductSection({ title, href, products }: ProductSectionProps) {
  return (
    <Section spacing="md">
      <Container>
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 className="heading-2">{title}</h2>
          <Link href={href} className="text-sm underline underline-offset-4">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              image={p.images[0]}
              href={`/product/${p.slug}`}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}