"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function NavLink({ href, children, className }: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "group relative rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
        active ? "text-slate-900" : "",
        className,
      )}
      aria-current={active ? "page" : undefined}
    >
      {children}
      <span
        className={cn(
          "absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-blue-600 transition-opacity",
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
        )}
      />
    </Link>
  );
}
