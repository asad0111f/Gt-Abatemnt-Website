"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

type TrackedPhoneLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  location?: string;
};

export function TrackedPhoneLink({
  href,
  className,
  children,
  location,
}: TrackedPhoneLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => track("phone_click", { location: location ?? "unknown" })}
    >
      {children}
    </Link>
  );
}
