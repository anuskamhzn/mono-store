import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Section>
      <Container size="sm">
        <h1 className="heading-1 mb-6">About MONO.</h1>
        <p className="body-lg">A small collection of everyday pieces in quiet colours, chosen to be worn and used for years.</p>
      </Container>
    </Section>
  );
}