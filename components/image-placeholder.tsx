import Image from "next/image";
import { cn } from "@/lib/utils";
import { getImage, type ImageSlot } from "@/lib/images";

type ImagePlaceholderProps = {
  slot: ImageSlot;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  withOverlay?: boolean;
  useSlotAsset?: boolean;
};

export function ImagePlaceholder({
  slot,
  className,
  imageClassName,
  priority = false,
  sizes = "100vw",
  withOverlay = true,
  useSlotAsset = false,
}: ImagePlaceholderProps) {
  const image = getImage(slot);
  const placeholderSrc = image.fallbackSrc.at(-1) ?? image.src;
  const showLabel = process.env.NODE_ENV !== "production";

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.08)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(148,163,184,0.18),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(100,116,139,0.14),transparent_42%)]" />
      {useSlotAsset ? (
        <Image
          src={placeholderSrc}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          className={cn(
            "relative z-[1] h-full w-full object-cover saturate-[0.45] contrast-[0.9] brightness-[1.02] transition-transform duration-500",
            imageClassName,
          )}
        />
      ) : (
        <div
          className={cn(
            "relative z-[1] h-full w-full bg-[radial-gradient(circle_at_20%_30%,rgba(148,163,184,0.26),transparent_42%),radial-gradient(circle_at_80%_70%,rgba(100,116,139,0.2),transparent_40%),linear-gradient(160deg,#dbe4ee_0%,#eef3f8_52%,#d8e1ea_100%)]",
            imageClassName,
          )}
          aria-label={image.alt}
        />
      )}
      {withOverlay ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-24 bg-gradient-to-t from-slate-900/18 to-transparent" />
      ) : null}
      {showLabel ? (
        <figcaption className="absolute left-3 top-3 z-[3] rounded-md border border-slate-200 bg-white/85 px-2 py-1 text-[11px] font-medium text-slate-600 backdrop-blur">
          {slot}
        </figcaption>
      ) : null}
    </figure>
  );
}
