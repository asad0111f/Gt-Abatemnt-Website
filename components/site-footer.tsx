import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { TrackedPhoneLink } from "@/components/tracked-phone-link";
import { navLinks, siteConfig } from "@/lib/site";
import { services } from "@/lib/services";

export function SiteFooter() {
  const topServiceLinks = services.slice(0, 5);

  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-[#0F172A] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-blue-500/60"
      />
      <Container className="relative grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Link href="/" className="inline-block" aria-label="GT Abatement INC. - Home">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className="mt-3 text-sm text-slate-200">{siteConfig.address.full}</p>
          <p className="mt-1 text-sm text-slate-200">Area of Operation - GTA</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-100">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="text-slate-200 hover:text-white hover:underline" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-100">Top Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {topServiceLinks.map((service) => (
              <li key={service.slug}>
                <Link
                  className="text-slate-200 hover:text-white hover:underline"
                  href={`/services#${service.slug}`}
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-100">Contact</p>
          <p className="mt-3 text-sm text-slate-200">
            Phone:{" "}
            <TrackedPhoneLink
              href={siteConfig.phoneHref}
              location="footer"
              className="font-medium text-slate-100 hover:text-white hover:underline"
            >
              {siteConfig.phone}
            </TrackedPhoneLink>
          </p>
          <p className="mt-2 text-sm text-slate-200">
            Email:{" "}
            <Link href={siteConfig.emailHref} className="font-medium text-slate-100 hover:text-white hover:underline">
              {siteConfig.email}
            </Link>
          </p>
          <p className="mt-2 text-sm text-slate-200">{siteConfig.website}</p>
        </div>
        <div className="md:col-span-4">
          <p className="border-t border-slate-700 pt-5 text-xs text-slate-300">
            Information on this website is for general service inquiries. Contact us to discuss
            your project.
          </p>
        </div>
      </Container>
    </footer>
  );
}
