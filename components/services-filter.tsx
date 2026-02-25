"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ServiceId, ServiceItem } from "@/lib/services";

type ServicesFilterProps = {
  services: Pick<ServiceItem, "slug" | "name">[];
};

export function ServicesFilter({ services }: ServicesFilterProps) {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const visibleServices = useMemo(() => {
    if (!normalizedQuery) {
      return services;
    }
    return services.filter((service) => service.name.toLowerCase().includes(normalizedQuery));
  }, [normalizedQuery, services]);

  useEffect(() => {
    const allItems = document.querySelectorAll<HTMLElement>("[data-service-item]");
    const allowed = new Set(visibleServices.map((service) => service.slug));

    allItems.forEach((node) => {
      const slug = node.dataset.serviceSlug;
      const isVisible = !normalizedQuery || (slug ? allowed.has(slug as ServiceId) : true);
      node.classList.toggle("hidden", !isVisible);
    });
  }, [normalizedQuery, visibleServices]);

  return (
    <div className="mb-10 space-y-4">
      <div>
        <label htmlFor="service-filter" className="block text-sm font-medium text-slate-700">
          Service filter
        </label>
        <input
          id="service-filter"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter services by name"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 sm:max-w-md"
          aria-describedby="service-filter-help"
        />
        <p id="service-filter-help" className="mt-2 text-xs text-slate-500">
          Filtered results update as you type.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {visibleServices.map((service) => (
          <Link
            key={service.slug}
            href={`#${service.slug}`}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            {service.name}
          </Link>
        ))}
        {!visibleServices.length ? (
          <p className="text-sm text-slate-500">No services match your search.</p>
        ) : null}
      </div>
    </div>
  );
}
