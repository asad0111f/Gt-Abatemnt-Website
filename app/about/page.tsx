import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { imageSlots } from "@/lib/images";

export const metadata: Metadata = createPageMetadata({
  title: "About GT Abatement INC.",
  description:
    "Learn about GT Abatement INC., its bin rental and hazardous waste service divisions, and environmental awareness approach.",
  path: "/about",
});

const aboutBody = [
  "GT Abatement Inc. is a leading provider of rental disposal bins all over the Greater Toronto Area and beyond for private home owners, contractors, and commercial facilities alike.",
  "We take pride in our 24-hour work ethic with planned or emergency bin drops available upon immediate request. Communication and customer satisfaction are our number one priority.",
  "GT Abatement Inc. also helms a division solely focused on the demolition and removal of hazardous waste substances such as mold and asbestos.",
  "Our service offerings range from small scale renovations to large scale commercial abatements. All of the waste is hauled and removed from your site using our very own bins, allowing for fast and reliable transportation all under the umbrella of GT Abatement Inc.",
];

const environmentalAwareness = [
  "Here at GT Abatement, we adhere to the stringent laws set out by the Ministry of Labour to ensure the safe containment and haulage of all our hazardous waste materials.",
  "With GT Abatement Inc., from start to finish you will know how your waste materials are being removed and hauled all under the same company.",
  "For further inquiries regarding the specific laws and regulations required for any abatement company to handle hazardous waste legally, please feel free to contact one of our service experts.",
];

export default function AboutPage() {
  return (
    <>
      <Section>
        <SectionHeading
          as="h1"
          title="About Us"
          description="GT Abatement Inc. provides disposal bins and hazardous substance abatement services across the GTA and beyond."
        />
        <div className="grid gap-7 lg:grid-cols-[1fr_1.1fr]">
          <Image
            src={imageSlots.about.src}
            alt={imageSlots.about.alt}
            width={imageSlots.about.width}
            height={imageSlots.about.height}
            className="h-[360px] w-full rounded-2xl border border-slate-200 object-cover shadow-sm sm:h-[440px]"
          />
          <div className="space-y-4 text-base leading-relaxed text-slate-700">
            {aboutBody.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Button href="/contact#contact-form" className="mt-2">
              Request a Site Visit
            </Button>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading title="Environmental Awareness" />
        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          {environmentalAwareness.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="Achievements"
          description="This section can be updated with company achievements and certifications."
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
