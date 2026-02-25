"use client";

import { Quote } from "lucide-react";
import type { ReviewItem } from "@/lib/reviews";

type ReviewCarouselProps = {
  reviews: ReviewItem[];
};

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  if (!reviews.length) {
    return null;
  }

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex snap-x gap-4">
        {reviews.map((review, index) => (
          <article
            key={`${review.author}-${index}`}
            className="min-w-[280px] max-w-sm snap-start rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <Quote className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{review.text}</p>
            <p className="mt-4 text-sm font-semibold text-slate-900">{review.author}</p>
            <p className="text-xs text-slate-500">
              {review.source}
              {review.location ? ` · ${review.location}` : ""}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
