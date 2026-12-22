import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const button =
  "inline-flex h-12 items-center justify-center px-8 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";

export default function OrderSuccessPage() {
  return (
    <Section spacing="xl">
      <Container size="sm" className="text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-950 text-white">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>

        <h1 className="heading-1">Thank you.</h1>
        <p className="body-lg mx-auto mt-4 max-w-md text-neutral-500">
          This was a demo order, so nothing was charged and nothing will ship.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-3 border-t border-neutral-200 pt-10 sm:flex-row">
          <Link href="/shop" className={`${button} bg-neutral-950 text-white hover:bg-neutral-700`}>
            Continue shopping
          </Link>
          <Link href="/" className={`${button} border border-neutral-300 hover:border-neutral-950`}>
            Go to homepage
          </Link>
        </div>
      </Container>
    </Section>
  );
}