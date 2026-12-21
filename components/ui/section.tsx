import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  spacing?: "sm" | "md" | "lg" | "xl";
}

export function Section({
  children,
  className,
  spacing = "lg",
}: SectionProps) {
  return (
    <section
      className={cn(
        {
          "py-10 md:py-14": spacing === "sm",
          "py-14 md:py-20": spacing === "md",
          "py-16 md:py-24": spacing === "lg",
          "py-20 md:py-32": spacing === "xl",
        },
        className
      )}
    >
      {children}
    </section>
  );
}