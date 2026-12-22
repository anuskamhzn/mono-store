import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="border-b border-neutral-200">
      <Container>
        <div className="grid items-end gap-10 py-12 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-serif text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              Fewer things, made to stay.
            </h1>
            <p className="body-lg mt-6 max-w-md">
              Everyday clothing and objects in black, white and natural textures.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex h-11 items-center bg-neutral-950 px-8 text-sm text-white hover:bg-neutral-800"
            >
              Shop the collection
            </Link>
          </div>

          {/* Framed like an old photo print */}
          <figure className="border border-neutral-300 p-3">
            <img src="/hero.jpeg" alt="Model in a long black wool coat" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="pt-3 font-serif text-sm italic text-neutral-500">
              The wool coat, winter edit
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}