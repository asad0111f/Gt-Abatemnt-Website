"use client";

import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";

type TrackedCtaButtonProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  location?: string;
};

export function TrackedCtaButton({
  href,
  className,
  children,
  location,
}: TrackedCtaButtonProps) {
  return (
    <Button
      href={href}
      className={className}
      onClick={() =>
        track("cta_request_site_visit_click", {
          location: location ?? "unknown",
        })
      }
    >
      {children}
    </Button>
  );
}
