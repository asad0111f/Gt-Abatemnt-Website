import { cn } from "@/lib/utils";

type AspectRatioBoxProps = {
  ratio: `${number} / ${number}`;
  className?: string;
  children: React.ReactNode;
};

export function AspectRatioBox({ ratio, className, children }: AspectRatioBoxProps) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: ratio }}>
      {children}
    </div>
  );
}
