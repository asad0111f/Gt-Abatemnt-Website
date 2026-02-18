import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export function ServiceSections() {
  return (
    <Section>
      <SectionHeading
        title="Services Overview"
        description="Browse each service area below and contact us to discuss your project."
      />

      <div className="mb-10 flex flex-wrap gap-2">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`#${service.slug}`}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            {service.name}
          </Link>
        ))}
      </div>

      <div className="space-y-8">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="grid scroll-mt-24 gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[1.1fr_1.3fr]"
          >
            <Image
              src={service.image.src}
              alt={service.image.alt}
              width={service.image.width}
              height={service.image.height}
              className="h-64 w-full rounded-xl object-cover"
            />
            <div>
              <h2 className="text-xl font-semibold text-slate-900">{service.name}</h2>
              <p className="mt-3 text-base text-slate-700">{service.summary}</p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {service.bullets?.length ? (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                  {service.bullets.map((item) => (
                    <li key={item} className="flex gap-2">
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact#contact-form"
                  className="inline-flex rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  Request a Site Visit
                </Link>
                <Link
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.phone}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
