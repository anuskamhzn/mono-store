import Link from "next/link";

const button =
  "inline-flex h-12 items-center justify-center px-8 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <p aria-hidden="true" className="text-[clamp(7rem,28vw,18rem)] font-extralight leading-none tracking-tighter text-neutral-200">
        404
      </p>
      <h1 className="heading-1 mt-6">Page not found.</h1>
      <p className="body mt-4 max-w-sm text-neutral-500">
        The link may be broken, or the page may have moved.
      </p>
      <div className="mt-10 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
        <Link href="/shop" className={`${button} bg-neutral-950 text-white hover:bg-neutral-700`}>
          Back to the shop
        </Link>
        <Link href="/" className={`${button} border border-neutral-300 hover:border-neutral-950`}>
          Go to homepage
        </Link>
      </div>
    </div>
  );
}