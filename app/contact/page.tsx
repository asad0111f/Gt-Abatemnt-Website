import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { LocationMap } from "@/components/location-map";
import { ReviewCarousel } from "@/components/review-carousel";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { LeadForm } from "@/components/lead-form";
import { TrackedCtaButton } from "@/components/tracked-cta-button";
import { TrackedPhoneLink } from "@/components/tracked-phone-link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { reviews } from "@/lib/reviews";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Call or message GT Abatement INC. to ask questions or request an on-site visitation in the Greater Toronto Area.",
  path: "/contact",
});

export default function ContactPage() {
  const contactCards = [
    { title: "Call", value: siteConfig.phone, href: siteConfig.phoneHref },
    { title: "Email", value: siteConfig.email, href: siteConfig.emailHref },
    { title: "Location", value: content.contact.locationShort, href: undefined },
    { title: "Service Area", value: content.contact.areaShort, href: undefined },
  ] as const;

  return (
    <>
      <LocalBusinessJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <header className="relative h-[260px] w-full overflow-hidden sm:h-[320px] md:h-[380px]">
        <Photo
          slot="hero.main"
          priority
          overlay
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-slate-900/50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <Container className="flex flex-col items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl">
              {content.contact.heading}
            </h1>
            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              {content.contact.prompt}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <TrackedCtaButton
                href="/contact#form"
                location="contact_header"
                className="premium-elevated px-5 py-2.5 text-white"
              >
                Request a Site Visit
              </TrackedCtaButton>
              <Button
                href="/"
                variant="secondary"
                className="border-white/40 bg-white/20 text-white hover:bg-white/30"
              >
                Back to Home
              </Button>
            </div>
          </Container>
        </div>
      </header>

      {reviews.length > 0 ? (
        <Section variant="muted">
          <SectionHeading title="Client Reviews" align="center" />
          <ReviewCarousel reviews={reviews} />
        </Section>
      ) : null}

      <Section>
        <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => (
            <Card key={card.title} className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{card.title}</p>
              {card.href?.startsWith("tel:") ? (
                <TrackedPhoneLink
                  href={card.href}
                  location="contact_cards"
                  className="mt-1 block text-sm font-medium text-slate-800 hover:text-slate-900"
                >
                  {card.value}
                </TrackedPhoneLink>
              ) : card.href ? (
                <a href={card.href} className="mt-1 block text-sm font-medium text-slate-800 hover:text-slate-900">
                  {card.value}
                </a>
              ) : (
                <p className="mt-1 text-sm font-medium text-slate-800">{card.value}</p>
              )}
            </Card>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Contact Information</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>{content.contact.locationLine}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>{content.contact.areaLine}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <TrackedPhoneLink href={siteConfig.phoneHref} className="hover:text-slate-900" location="contact_page">
                    Phone: {siteConfig.phone}
                  </TrackedPhoneLink>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <a href={siteConfig.emailHref} className="hover:text-slate-900">
                    Email: {siteConfig.email}
                  </a>
                </li>
              </ul>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Location</h2>
              <LocationMap className="mt-4" />
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Contact FAQ</h2>
              <div className="mt-4 space-y-3">
                {content.contact.contactFaq.map((item) => (
                  <div key={item.q}>
                    <h3 className="text-sm font-semibold text-slate-800">{item.q}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <LeadForm
            title="Contact Us"
            description={content.contact.prompt}
          />
        </div>
      </Section>
    </>
  );
}
