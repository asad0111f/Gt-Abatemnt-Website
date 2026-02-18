import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ServiceItem } from "@/lib/services";

type ServiceCardProps = {
  service: ServiceItem;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden p-0">
      <Image
        src={service.image.src}
        alt={service.image.alt}
        width={service.image.width}
        height={service.image.height}
        className="h-48 w-full object-cover"
      />
      <div className="space-y-4 p-6">
        <Badge>Service</Badge>
        <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{service.summary}</p>
        <Link
          href={`/services#${service.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          View details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
