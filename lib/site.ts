const siteUrlFromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL =
  siteUrlFromEnv && siteUrlFromEnv.length > 0
    ? siteUrlFromEnv.replace(/\/$/, "")
    : "https://www.gtabatement.com";

export const siteConfig = {
  name: "GT Abatement INC.",
  shortName: "GT Abatement",
  title: "GT Abatement INC.",
  tagline: "Leaders in Quality Demolition and Abatement Services",
  description:
    "GT Abatement INC. provides demolition and abatement services, designated substance surveys, disposal, and bin rentals in the Greater Toronto Area.",
  phone: "416-656-2584",
  phoneHref: "tel:4166562584",
  email: "info@gtabate.ca",
  emailHref: "mailto:info@gtabate.ca",
  website: "www.gtabatement.com",
  mapLocation: "19922 St Andrews Rd, Caledon East, ON L7K 2E6",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=19922%20St%20Andrews%20Rd%2C%20Caledon%20East%2C%20ON%20L7K%202E6",
  mapEmbedUrl:
    "https://www.google.com/maps?q=19922%20St%20Andrews%20Rd%2C%20Caledon%20East%2C%20ON%20L7K%202E6&output=embed",
  address: {
    streetAddress: "19922 St. Andrews Road",
    addressLocality: "Caledon",
    addressRegion: "Ontario",
    postalCode: "L7K 2C9",
    country: "CA",
    full: "19922 St. Andrews Road, Caledon, Ontario L7K 2C9",
  },
  areaServed: "Greater Toronto Area",
  logo: {
    src: "/images/logo/gtabate-logo.PNG",
    alt: "GT Abatement INC.",
    width: 160,
    height: 48,
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;
