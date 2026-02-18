import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
