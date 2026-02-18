import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { LeadForm } from "@/components/lead-form";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { imageSlots } from "@/lib/images";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Leaders in Quality Demolition and Abatement Services",
  description:
    "GT Abatement INC. offers practical demolition services, abatement solutions, and free on-site visitation in the Greater Toronto Area.",
  path: "/",
});

const aboutExcerpt =
  "GT Abatement Inc. offers a wide range of practical demolition services. From conventional renovation demolition to large scale commercial abatements, GT Abatement Inc. can do it all!";

const howItWorks = [
  {
    title: "1. Request a Site Visit",
    text: "Share your project details by phone or form to arrange a visit.",
  },
  {
    title: "2. Review Service Scope",
    text: "Discuss service options and required next steps for your site.",
  },
  {
    title: "3. Confirm Project Plan",
    text: "Proceed with the selected service plan and scheduling details.",
  },
];

export default function HomePage() {
  const featured = services.filter(
    (service) =>
      service.slug === "asbestos-abatement" ||
      service.slug === "mold-remediation-and-abatement",
  );

  return (
    <>
      <LocalBusinessJsonLd />

      <Section className="pt-10 sm:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky-700">
              GT Abatement INC.
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Leaders in Quality Demolition and Abatement Services
            </h1>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-slate-600">
              {aboutExcerpt}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact#contact-form">Request a Site Visit</Button>
              <Button href="/services" variant="secondary">
                View Services
              </Button>
              <Link
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {siteConfig.phone}
              </Link>
            </div>
          </div>
          <Image
            src={imageSlots.hero.src}
            alt={imageSlots.hero.alt}
            width={imageSlots.hero.width}
            height={imageSlots.hero.height}
            priority
            className="h-[380px] w-full rounded-2xl border border-slate-200 object-cover shadow-sm sm:h-[460px]"
          />
        </div>
      </Section>

      <Section className="py-8">
        <Container className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="grid gap-5 md:grid-cols-[auto_1fr] md:items-center">
            <Image
              src={imageSlots.trust.src}
              alt={imageSlots.trust.alt}
              width={imageSlots.trust.width}
              height={imageSlots.trust.height}
              className="h-28 w-full rounded-xl object-cover md:w-48"
            />
            <div className="space-y-2 text-sm text-slate-700 sm:text-base">
              <p>View our outstanding reviews on HomeStars!</p>
              <p>
                GT Abatement Inc. is a member of the The Environmental Abatement Council of
                Canada (EACC).
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="services">
        <SectionHeading
          title="Service Areas"
          description="Explore our service offerings and jump to service details."
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading title="Featured Service Details" description="From the services page copy." />
        <div className="space-y-8">
          {featured.map((service, index) => (
            <article
              key={service.slug}
              className={`grid items-center gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>figure]:order-2" : ""
              }`}
            >
              <figure>
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  className="h-72 w-full rounded-xl object-cover"
                />
              </figure>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{service.name}</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">{service.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.paragraphs.at(0)}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button href={`/services#${service.slug}`}>Read Full Service</Button>
                  <Button href="/contact#contact-form" variant="secondary">
                    Request a Site Visit
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="How It Works"
          description="A straightforward process from your first call through project planning."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {howItWorks.map((step) => (
            <article
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <CheckCircle2 className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-semibold text-slate-900">{step.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="pb-16 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Need Help?</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              For any general questions or to request an on-site visitation please call or complete the form below.
            </p>
            <Button href="/contact#contact-form" className="mt-5">
              Contact Us
            </Button>
            <a
              href="/services#consultation"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800"
            >
              See service details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-4">
            <Image
              src={imageSlots.contact.src}
              alt="Project discussion placeholder image"
              width={imageSlots.contact.width}
              height={imageSlots.contact.height}
              className="h-52 w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
            />
            <LeadForm title="Request a Consultation" />
          </div>
        </div>
      </Section>
    </>
  );
}
