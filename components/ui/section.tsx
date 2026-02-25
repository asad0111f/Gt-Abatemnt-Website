import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  variant?: "default" | "muted";
};

export function Section({
  children,
  className,
  containerClassName,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-14 lg:py-20",
        variant === "muted" ? "overflow-hidden bg-[var(--subtle-surface)]" : "bg-transparent",
        className,
      )}
    >
      {variant === "muted" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 surface-grad-corners opacity-70"
        />
      ) : null}
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
