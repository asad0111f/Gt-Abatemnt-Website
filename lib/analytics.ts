export type AnalyticsEvent =
  | "cta_request_site_visit_click"
  | "phone_click"
  | "lead_submit_start"
  | "lead_submit_success"
  | "lead_submit_error";

type AnalyticsProps = Record<string, string | number | boolean | null | undefined>;

type GtagFn = (
  command: "event",
  eventName: string,
  params?: Record<string, string | number | boolean>,
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
  }
}

export function track(event: AnalyticsEvent, props?: AnalyticsProps) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const sanitized = Object.fromEntries(
    Object.entries(props ?? {}).filter(([, value]) => value !== undefined && value !== null),
  ) as Record<string, string | number | boolean>;

  window.gtag("event", event, sanitized);
}
