import { Suspense } from "react";
import { ProductBrowser } from "@/components/product/product-browser";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Metadata } from "next";

type SearchParams = Promise<{ sort?: string }>;

async function ShopProducts({ searchParams }: { searchParams: SearchParams }) {
  const { sort } = await searchParams;
  const initialSort = !sort || sort === "bestsellers" ? "featured" : sort;

  return <ProductBrowser key={initialSort} initialSort={initialSort} />;
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Section spacing="md">
      <Container>
        <h1 className="heading-1 mb-8">Shop</h1>
        <Suspense fallback={<p className="body">Loading products…</p>}>
          <ShopProducts searchParams={searchParams} />
        </Suspense>
      </Container>
    </Section>
  );
}

export const metadata: Metadata = { title: "Shop" };