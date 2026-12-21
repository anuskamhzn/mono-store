import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function HomePage() {
  return (
    <Section spacing="xl">
      <Container>
        <div className="text-center">
          <h1 className="heading-1 mb-6">MONO.</h1>
          <p className="body-lg mx-auto max-w-lg text-neutral-500">
            Layout is ready. Next we build the real homepage.
          </p>
        </div>
      </Container>
    </Section>
  );
}