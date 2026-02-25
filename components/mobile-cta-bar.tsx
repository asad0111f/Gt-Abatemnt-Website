"use client";

import { Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { track } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

export function MobileCtaBar() {
  const router = useRouter();

  function handlePrimaryClick() {
    track("cta_request_site_visit_click", { location: "mobile_bar" });
    const target = document.getElementById("form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push("/contact#form");
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-7xl items-center gap-2">
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-sky-600 px-4 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Request a Site Visit
        </button>
        <a
          href={siteConfig.phoneHref}
          onClick={() => track("phone_click", { location: "mobile_bar" })}
          className="inline-flex h-11 items-center gap-1 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
      </div>
    </div>
  );
}
