"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TrackedPhoneLink } from "@/components/tracked-phone-link";
import { navLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 shadow-sm"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-4 top-[68px] z-50 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm font-medium text-slate-700",
                  pathname === link.href ? "bg-slate-100 text-slate-900" : "hover:bg-slate-50",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 space-y-2">
            <Button href="/contact#form" className="w-full" onClick={() => setOpen(false)}>
              Request a Site Visit
            </Button>
            <TrackedPhoneLink
              href={siteConfig.phoneHref}
              location="mobile_nav"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {siteConfig.phone}
            </TrackedPhoneLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
