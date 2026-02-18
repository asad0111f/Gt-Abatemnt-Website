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
        "mb-8 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
        className,
      )}
    >
      <HeadingTag className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </HeadingTag>
      {description ? (
        <p className="mt-3 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
