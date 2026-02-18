import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { LeadForm } from "@/components/lead-form";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { imageSlots } from "@/lib/images";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Call or message GT Abatement INC. to ask questions or request an on-site visitation in the Greater Toronto Area.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <LocalBusinessJsonLd />

      <Section>
        <SectionHeading
          as="h1"
          title="Call or Message Us!"
          description="For any general questions or to request an on-site visitation please call or complete the form below."
        />
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Contact Information</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Location: 19922 St. Andrews Road, Caledon, Ontario</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Address: Area of Operation - GTA</span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <Link href={siteConfig.phoneHref} className="hover:text-slate-900">
                    Phone: {siteConfig.phone}
                  </Link>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-sky-700" aria-hidden="true" />
                  <Link href={siteConfig.emailHref} className="hover:text-slate-900">
                    Email: {siteConfig.email}
                  </Link>
                </li>
              </ul>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Location</h2>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src={imageSlots.contact.src}
                  alt={imageSlots.contact.alt}
                  width={imageSlots.contact.width}
                  height={imageSlots.contact.height}
                  className="h-60 w-full object-cover"
                />
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Map placeholder. Replace with an embedded map if needed.
              </p>
            </Card>
          </div>

          <LeadForm
            title="Contact Us"
            description="For any general questions or to request an on-site visitation please call or complete the form below."
          />
        </div>
      </Section>
    </>
  );
}
