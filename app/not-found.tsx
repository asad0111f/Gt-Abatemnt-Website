import Link from "next/link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrackedCtaButton } from "@/components/tracked-cta-button";

export default function NotFound() {
  return (
    <Section>
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <SectionHeading
          as="h1"
          align="center"
          title="Page not found"
          description="The page you are looking for is unavailable. You can continue from one of the links below."
        />
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Services
          </Link>
          <TrackedCtaButton href="/contact#form" location="not_found">
            Contact
          </TrackedCtaButton>
        </div>
      </div>
    </Section>
  );
}
