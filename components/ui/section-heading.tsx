import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export function SectionHeading({
  title,
  description,
  className,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div
      className={cn(
        "mb-10 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mb-3 block h-1 w-14 rounded-full bg-[image:var(--grad-primary)] shadow-[0_6px_16px_rgba(37,99,235,0.35)]",
          align === "center" ? "mx-auto" : "",
        )}
      />
      <HeadingTag className="text-balance text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
        {title}
      </HeadingTag>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-700 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
