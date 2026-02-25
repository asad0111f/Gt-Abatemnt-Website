import { ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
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
        align="center"
      />

      <div className="space-y-8">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            data-service-item
            data-service-slug={service.slug}
            className="grid scroll-mt-24 gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[1.1fr_1.3fr]"
          >
            <Photo
              slot={service.imageSlot}
              className="h-64 w-full rounded-xl"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div>
              <h3 className="text-xl font-semibold text-slate-900">{service.name}</h3>
              <p className="mt-3 max-w-prose text-base text-slate-700">{service.summary}</p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-prose">
                    {paragraph}
                  </p>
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
                <Button href="/contact#form">
                  Request a Site Visit
                </Button>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
