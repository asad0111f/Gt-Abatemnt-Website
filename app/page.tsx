import type { Metadata } from "next";
import { ArrowRight, CalendarClock, ClipboardList, MapPin, Phone, ShieldCheck } from "lucide-react";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { LeadForm } from "@/components/lead-form";
import { LocationMap } from "@/components/location-map";
import { ReviewCarousel } from "@/components/review-carousel";
import { ServiceCard } from "@/components/service-card";
import { TrackedCtaButton } from "@/components/tracked-cta-button";
import { TrackedPhoneLink } from "@/components/tracked-phone-link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { reviews } from "@/lib/reviews";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Leaders in Quality Demolition and Abatement Services",
  description:
    "GT Abatement INC. offers practical demolition services, abatement solutions, and free on-site visitation in the Greater Toronto Area.",
  path: "/",
});

const processSteps = [
  {
    title: "01. Inspection",
    text: "We assess the site and scope.",
  },
  {
    title: "02. Secure Abatement",
    text: "We coordinate the work plan and containment.",
  },
  {
    title: "03. Environmental Clearance",
    text: "We confirm next steps and close out.",
  },
];

export default function HomePage() {
  const homepageServices = services.slice(0, 3);

  return (
    <>
      <LocalBusinessJsonLd />

      <Section className="hero-grid-bg pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="premium-panel rounded-2xl px-4 py-5 sm:rounded-[2rem] sm:px-7 sm:py-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_1fr]">
            <div className="space-y-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                GT Abatement INC.
              </p>
              <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl md:text-6xl">
                Leaders in Quality Demolition and Abatement Services
              </h1>
              <p className="max-w-xl text-pretty text-sm leading-relaxed text-slate-700 sm:text-base md:text-lg">
                {content.home.aboutExcerpt}
              </p>
              <p className="text-sm text-slate-500">
                {content.home.heroSupportingLine}
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <TrackedCtaButton href="#form" location="home_hero_primary" className="w-full sm:w-auto">
                  Request a Site Visit
                </TrackedCtaButton>
                <Button href="/services" variant="secondary" className="w-full sm:w-auto">
                  View Services
                </Button>
                <TrackedPhoneLink
                  href={siteConfig.phoneHref}
                  location="home_hero"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 sm:justify-start sm:border-0 sm:px-0 sm:py-0 sm:text-sky-700 hover:text-slate-900 sm:hover:text-sky-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.phone}
                </TrackedPhoneLink>
              </div>
              <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm text-slate-600 shadow-sm backdrop-blur sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <TrackedPhoneLink
                  href={siteConfig.phoneHref}
                  location="home_quick_contact"
                  className="font-medium text-slate-700 hover:text-slate-900"
                >
                  Phone: {siteConfig.phone}
                </TrackedPhoneLink>
                <a href={siteConfig.emailHref} className="font-medium text-slate-700 hover:text-slate-900">
                  Email: {siteConfig.email}
                </a>
                <span>Area of Operation - GTA</span>
              </div>
            </div>
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-8 h-40 w-40 rounded-full bg-blue-300/20 blur-3xl"
              />
              <Photo
                slot="hero.main"
                priority
                overlay
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="premium-elevated h-[280px] w-full rounded-3xl border border-slate-200 object-cover sm:h-[420px] lg:h-[500px]"
              />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="mt-10 h-px w-full bg-slate-200"
        />
      </Section>

      <Section className="py-10" variant="default">
        <SectionHeading title="Authorized & Certified" align="center" />
        <Container className="premium-panel card-glow border-grad rounded-3xl p-5 sm:p-7">
          <div className="grid gap-5 md:grid-cols-[220px_1fr] md:items-center">
            <Photo
              slot="trust.credentials"
              sizes="(max-width: 768px) 100vw, 192px"
              className="h-28 w-full rounded-xl md:w-48"
            />
            <div className="space-y-3 border-t border-slate-200 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                  EACC
                </span>
                <span className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                  HomeStars
                </span>
                {/* TODO: Add WSIB/ISO only if verified in PDF or client provides proof/logos. */}
              </div>
              <p className="text-base font-medium text-slate-800">{content.home.trustRow[0]}</p>
              <p className="text-sm text-slate-500 sm:text-base">{content.home.trustRow[1]}</p>
              <div className="mt-2 grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
                <span className="inline-flex items-center gap-2 rounded-lg sm:border-r sm:border-slate-200 sm:pr-2">
                  <CalendarClock className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  Responsive scheduling
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg sm:border-r sm:border-slate-200 sm:pr-2">
                  <ClipboardList className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  Clear scope
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  GTA coverage
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <TrackedCtaButton href="#form" location="home_trust_row">
                  Request a Site Visit
                </TrackedCtaButton>
                <Button href="/services" variant="secondary">
                  View Services
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="default">
        <SectionHeading
          title="Our Process"
          description="A straightforward process from your first call through close-out."
          align="center"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {processSteps.map((step) => (
            <article
              key={step.title}
              className="premium-panel card-glow border-grad rounded-2xl p-6"
            >
              <ShieldCheck className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-semibold text-slate-900">{step.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {reviews.length > 0 ? (
        <Section variant="muted">
          <SectionHeading title="Client Reviews" align="center" />
          <ReviewCarousel reviews={reviews} />
        </Section>
      ) : null}

      <Section id="services-grid" variant="muted" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-blue-200/20 blur-3xl"
        />
        <SectionHeading
          title="Our Services"
          description="View the complete service list and detailed service information."
          align="center"
        />
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {homepageServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button href="/services">View All Services</Button>
        </div>
      </Section>

      <Section className="relative overflow-hidden py-14 lg:py-16" variant="default">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-40 w-[70%] -translate-x-1/2 bg-blue-200/20 blur-3xl"
        />
        <div className="premium-panel relative grid gap-6 rounded-3xl p-6 lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
          <div className="order-2 space-y-4 lg:order-1">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800">
              {content.home.leadStrip}
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Need Help?</h2>
            <p className="max-w-prose text-sm leading-relaxed text-slate-600">{content.home.leadPanelPrompt}</p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-sm font-semibold text-slate-900">What happens next</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                <li>1. We review your request details.</li>
                <li>2. We contact you by your preferred method.</li>
                <li>3. We confirm your next step and scheduling details.</li>
              </ul>
            </div>
            <div className="divider-grad" aria-hidden="true" />
            <LeadForm title="Request a Consultation" />
          </div>
          <div className="order-1 flex flex-col gap-4 lg:order-2">
            <LocationMap showMeta={false} frameClassName="h-64" />
            <Button href="/contact#form" className="w-fit">
              Contact Us
            </Button>
            <a
              href="/services#consultation"
              className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800"
            >
              See service details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
