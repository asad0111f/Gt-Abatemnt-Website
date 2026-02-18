import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { ServiceSections } from "@/components/service-sections";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";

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
      <Section>
        <SectionHeading
          as="h1"
          title="Services"
          description="Contact us to discuss your project."
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/contact#contact-form">Request a Site Visit</Button>
          <Button href="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </Section>
      <ServiceSections />
      <Section className="bg-white">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <Card key={faq.q}>
              <HelpCircle className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-semibold text-slate-900">{faq.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
