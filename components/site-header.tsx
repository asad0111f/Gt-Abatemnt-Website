import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { MobileNav } from "@/components/mobile-nav";
import { NavLink } from "@/components/nav-link";
import { Container } from "@/components/ui/container";
import { TrackedCtaButton } from "@/components/tracked-cta-button";
import { TrackedPhoneLink } from "@/components/tracked-phone-link";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <Container className="relative flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-2 py-1 transition hover:opacity-90"
          aria-label="GT Abatement INC. - Home"
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            className="h-12 w-auto object-contain sm:h-14"
            priority
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/75 px-2 py-1 shadow-sm md:flex"
        >
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:gap-3 md:flex">
          <TrackedPhoneLink
            href={siteConfig.phoneHref}
            location="header"
            className="hidden items-center gap-1 rounded-full border border-slate-300 bg-white/85 px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 lg:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {siteConfig.phone}
          </TrackedPhoneLink>
          <TrackedCtaButton href="/contact#form" location="header" className="px-5 py-2.5 premium-elevated">
            Request a Site Visit
          </TrackedCtaButton>
        </div>
        <MobileNav />
      </Container>
    </header>
  );
}
