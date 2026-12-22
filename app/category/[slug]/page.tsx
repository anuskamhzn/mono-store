import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductBrowser } from "@/components/product/product-browser";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { categories } from "@/lib/constants";

type Params = Promise<{ slug: string }>;

async function CategoryProducts({ params }: { params: Params }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <h1 className="heading-1 mb-8">{category.name}</h1>
      <ProductBrowser key={slug} fixedCategory={slug} />
    </>
  );
}

export default function CategoryPage({ params }: { params: Params }) {
  return (
    <Section spacing="md">
      <Container>
        <Suspense fallback={<p className="body">Loading products…</p>}>
          <CategoryProducts params={params} />
        </Suspense>
      </Container>
    </Section>
  );
}