import Link from "next/link";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  price: number;
  image?: string;
  href?: string;
  className?: string;
}

export function ProductCard({
  name,
  price,
  image,
  href = "#",
  className,
}: ProductCardProps) {
  return (
    <Link
      href={href}
      className={cn("group block transition-transform duration-300 motion-safe:hover:-translate-y-1", className)}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-4">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-neutral-300">
            <span className="text-sm tracking-widest uppercase">No Image</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="text-sm font-medium tracking-wide text-neutral-900 group-hover:underline underline-offset-4">
          {name}
        </h3>
        <p className="text-sm text-neutral-500">
          ${price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}