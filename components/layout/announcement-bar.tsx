import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-neutral-950 text-white">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-center px-4 text-center text-xs tracking-widest uppercase">
        <p>
          Free shipping on orders over $150 —{" "}
          <Link href="/shop" className="underline underline-offset-4 hover:text-neutral-300 transition-colors">
            Shop now
          </Link>
        </p>
      </div>
    </div>
  );
}