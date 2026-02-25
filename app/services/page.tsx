import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { ReviewCarousel } from "@/components/review-carousel";
import { ServicesBackToTop } from "@/components/services-back-to-top";
import { ServiceSections } from "@/components/service-sections";
import { BreadcrumbJsonLd, ServicesItemListJsonLd } from "@/components/structured-data";
import { TrackedCtaButton } from "@/components/tracked-cta-button";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { reviews } from "@/lib/reviews";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Review GT Abatement INC. services including consultation, designated substance testing and surveys, abatement, disposal, and bin rentals.",
  path: "/services",
});

export default function ServicesPage() {
  const faqs = [
    {
      q: "How do I request a site visit?",
      a: "For any general questions or to request an on-site visitation please call or complete the form below.",
    },
    {
      q: "What areas do you serve?",
      a: "GT Abatement Inc. provides services in the Area of Operation - GTA.",
    },
    {
      q: "What info should I provide to get started?",
      a: "Please share your contact details, service interest, and project message so our service experts can follow up.",
    },
  ];

  return (
    <>
      <ServicesItemListJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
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
              Our Services
            </h1>
            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              Contact us to discuss your project.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <TrackedCtaButton
                href="/contact#form"
                location="services_header"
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
      <ServiceSections />

      {reviews.length > 0 ? (
        <Section variant="muted">
          <SectionHeading title="Client Reviews" align="center" />
          <ReviewCarousel reviews={reviews} />
        </Section>
      ) : null}

      <Section className="bg-white">
        <SectionHeading title="Frequently Asked Questions" align="center" />
        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <Card key={faq.q}>
              <HelpCircle className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </Card>
          ))}
        </div>
      </Section>
      <ServicesBackToTop />
    </>
  );
}
