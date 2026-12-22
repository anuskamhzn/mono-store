import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const categories = [
  { name: "Clothing", slug: "clothing" },
  { name: "Bags", slug: "bags" },
  { name: "Accessories", slug: "accessories" },
];

export function CategorySection() {
  return (
    <Section spacing="md">
      <Container>
        <h2 className="heading-2 mb-6">Shop by category</h2>
        <ul className="border-t border-neutral-950">
          {categories.map((c) => (
            <li key={c.slug} className="border-b border-neutral-200">
              <Link
                href={`/category/${c.slug}`}
                className="block py-6 font-serif text-4xl transition-colors hover:bg-neutral-950 hover:px-4 hover:text-white md:text-6xl"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}