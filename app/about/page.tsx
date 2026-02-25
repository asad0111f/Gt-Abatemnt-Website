import type { Metadata } from "next";
import { ReviewCarousel } from "@/components/review-carousel";
import { BreadcrumbJsonLd, OrganizationJsonLd } from "@/components/structured-data";
import { TrackedCtaButton } from "@/components/tracked-cta-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { reviews } from "@/lib/reviews";

export const metadata: Metadata = createPageMetadata({
  title: "About GT Abatement INC.",
  description:
    "Learn about GT Abatement INC., its bin rental and hazardous waste service divisions, and environmental awareness approach.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <OrganizationJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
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
              About Us
            </h1>
            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              {content.about.headingDescription}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <TrackedCtaButton
                href="/contact#form"
                location="about_header"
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

      <Section>
        <div className="grid gap-7 lg:grid-cols-[1fr_1.1fr]">
          <Photo
            slot="about.main"
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="h-[360px] w-full rounded-2xl border border-slate-200 shadow-sm sm:h-[440px]"
          />
          <div className="space-y-4 text-base leading-relaxed text-slate-700">
            {content.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <TrackedCtaButton href="/contact#form" location="about_page">
              Request a Site Visit
            </TrackedCtaButton>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading title="Environmental Awareness" align="center" />
        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          {content.about.environmentalAwareness.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      {reviews.length > 0 ? (
        <Section variant="muted">
          <SectionHeading title="Client Reviews" align="center" />
          <ReviewCarousel reviews={reviews} />
        </Section>
      ) : null}

      <Section>
        <SectionHeading
          title="Achievements"
          description="This section can be updated with company achievements and certifications."
          align="center"
        />
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8">
          <Badge className="mb-3">Placeholder</Badge>
          <p className="text-sm text-slate-600">
            Achievement details can be added here when finalized.
          </p>
        </div>
      </Section>
    </>
  );
}
