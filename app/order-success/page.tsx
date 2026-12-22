import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function OrderSuccessPage() {
  return (
    <Section spacing="xl">
      <Container size="sm" className="text-center">
        <h1 className="heading-1 mb-6">Thank you.</h1>
        <p className="body-lg mb-8">This was a demo order, so nothing was charged and nothing will ship.</p>
        <Link href="/shop" className="underline underline-offset-4">Continue shopping</Link>
      </Container>
    </Section>
  );
}