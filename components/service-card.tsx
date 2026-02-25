import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Photo } from "@/components/ui/photo";
import type { ServiceItem } from "@/lib/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: ServiceItem;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const isMostRequested =
    service.slug === "asbestos-abatement" ||
    service.slug === "mold-remediation-and-abatement" ||
    service.slug === "lead-abatement";

  return (
    <Card
      className={cn(
        "service-card-grad group premium-panel flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-within:-translate-y-1.5 focus-within:shadow-xl focus-within:ring-2 focus-within:ring-blue-600 focus-within:ring-offset-2",
      )}
    >
      <div className="relative bg-slate-100">
        <div className="absolute left-4 top-4 z-10">
          {isMostRequested ? (
            <Badge className="border border-blue-200 bg-blue-50 text-blue-900 shadow-sm">
              Most requested
            </Badge>
          ) : (
            <Badge className="bg-white/90 text-slate-700 shadow-sm">Service</Badge>
          )}
        </div>
        <Photo
          slot={service.imageSlot}
          className="h-full w-full !rounded-none !border-0 !shadow-none"
          imageClassName="group-hover:scale-[1.02] group-focus-within:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/20 to-transparent" />
      </div>
      <div className="flex grow flex-col justify-between gap-4 p-6">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">{service.name}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-slate-700">{service.summary}</p>
        </div>
        <Link
          href={`/services#${service.slug}`}
          className="inline-flex items-center gap-1 rounded-md text-sm font-semibold text-blue-700 underline-offset-4 hover:text-blue-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Learn more
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
