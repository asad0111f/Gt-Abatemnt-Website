import Link from "next/link";
import { siteConfig } from "@/lib/site";

type LocationMapProps = {
  className?: string;
  showMeta?: boolean;
  frameClassName?: string;
};

export function LocationMap({
  className,
  showMeta = true,
  frameClassName = "h-60",
}: LocationMapProps) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <iframe
          title={`Map location for ${siteConfig.name}`}
          src={siteConfig.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={`${frameClassName} w-full border-0`}
        />
      </div>
      {showMeta ? (
        <>
          <p className="mt-3 text-sm text-slate-600">{siteConfig.mapLocation}</p>
          <Link
            href={siteConfig.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex text-sm font-semibold text-sky-700 hover:text-sky-800 hover:underline"
          >
            Open in Google Maps
          </Link>
        </>
      ) : null}
    </div>
  );
}
