export const SITE_URL = "https://www.gtabatement.com";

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
  address: {
    streetAddress: "19922 St. Andrews Road",
    addressLocality: "Caledon",
    addressRegion: "Ontario",
    postalCode: "L7K 2C9",
    country: "CA",
    full: "19922 St. Andrews Road, Caledon, Ontario L7K 2C9",
  },
  areaServed: "Greater Toronto Area",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;
