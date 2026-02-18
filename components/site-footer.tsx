import Link from "next/link";
import { Container } from "@/components/ui/container";
import { navLinks, siteConfig } from "@/lib/site";
import { services } from "@/lib/services";

export function SiteFooter() {
  const topServiceLinks = services.slice(0, 5);

  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="grid gap-8 py-10 md:grid-cols-4">
        <div>
          <p className="text-base font-semibold text-slate-900">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-slate-600">{siteConfig.address.full}</p>
          <p className="mt-1 text-sm text-slate-600">Area of Operation - GTA</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="text-slate-600 hover:text-slate-900" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">Top Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {topServiceLinks.map((service) => (
              <li key={service.slug}>
                <Link
                  className="text-slate-600 hover:text-slate-900"
                  href={`/services#${service.slug}`}
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">Contact</p>
          <p className="mt-3 text-sm text-slate-600">
            Phone:{" "}
            <Link href={siteConfig.phoneHref} className="hover:text-slate-900">
              {siteConfig.phone}
            </Link>
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Email:{" "}
            <Link href={siteConfig.emailHref} className="hover:text-slate-900">
              {siteConfig.email}
            </Link>
          </p>
          <p className="mt-2 text-sm text-slate-600">{siteConfig.website}</p>
        </div>
        <div className="md:col-span-4">
          <p className="border-t border-slate-200 pt-4 text-xs text-slate-500">
            Information on this website is for general service inquiries. Contact us to discuss
            your project.
          </p>
        </div>
      </Container>
    </footer>
  );
}
