"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { getImage, type ImageSlot, validateLoadedImageDimensions } from "@/lib/images";
import { cn } from "@/lib/utils";
import { AspectRatioBox } from "@/components/ui/aspect-ratio-box";

type PhotoProps = {
  slot: ImageSlot;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  overlay?: boolean;
};

function ratioToCss(ratio: string) {
  const [w, h] = ratio.split(":").map((value) => Number.parseFloat(value));
  if (!w || !h) {
    return "1 / 1" as const;
  }
  return `${w} / ${h}` as const;
}

export function Photo({
  slot,
  className,
  imageClassName,
  sizes = "100vw",
  priority = false,
  overlay = false,
}: PhotoProps) {
  const image = getImage(slot);
  const sources = useMemo(() => [image.src, ...image.fallbackSrc], [image.fallbackSrc, image.src]);
  const [index, setIndex] = useState(0);

  const currentSrc = sources[index];
  const ratioCss = ratioToCss(image.ratio);
  const fallbackToPlaceholder = !currentSrc;

  if (fallbackToPlaceholder) {
    return (
      <AspectRatioBox ratio={ratioCss} className={className}>
        <ImagePlaceholder
          slot={slot}
          useSlotAsset={slot === "contact.map"}
          className="h-full w-full !rounded-none !border-0 !shadow-none"
        />
      </AspectRatioBox>
    );
  }

  return (
    <AspectRatioBox ratio={ratioCss} className={cn("relative overflow-hidden", className)}>
      <Image
        src={currentSrc}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("h-full w-full object-cover", imageClassName)}
        onError={() => {
          setIndex((current) => Math.min(current + 1, sources.length));
        }}
        onLoad={(event) => {
          const target = event.currentTarget as HTMLImageElement;
          validateLoadedImageDimensions(slot, target.naturalWidth, target.naturalHeight);
        }}
      />
      {overlay ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/25 to-transparent" />
      ) : null}
    </AspectRatioBox>
  );
}
