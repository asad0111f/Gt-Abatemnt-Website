import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
};

const baseClass =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold tracking-[0.01em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "btn-primary-grad",
  secondary: "btn-outline-grad",
  ghost: "btn-ghost-grad",
};

export function Button({
  children,
  className,
  href,
  variant = "primary",
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = cn(baseClass, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
