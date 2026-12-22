import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/product-view";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { products } from "@/data/products";
import { productDetails } from "@/data/product-details";

type Params = Promise<{ slug: string }>;

async function ProductContent({ params }: { params: Params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return <ProductView key={slug} product={{ ...product, ...productDetails[slug] }} />;
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <Section spacing="md">
      <Container>
        <Suspense fallback={<p className="body">Loading product…</p>}>
          <ProductContent params={params} />
        </Suspense>
      </Container>
    </Section>
  );
}