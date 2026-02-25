type ImageSlotDefinition = {
  alt: string;
  width: number;
  height: number;
  ratio: `${number}:${number}`;
  recommendedWidth: number;
  recommendedHeight: number;
  usageLocations: string[];
  srcCandidates: [string, ...string[]];
};

const slot = (
  basePath: string,
  placeholderPath: string,
  definition: Omit<ImageSlotDefinition, "srcCandidates">,
): ImageSlotDefinition => ({
  ...definition,
  srcCandidates: [
    `${basePath}.webp`,
    `${basePath}.jpg`,
    `${basePath}.png`,
    placeholderPath,
  ],
});

export const imageSlots = {
  "hero.main": slot("/images/hero/abatement-worker-banner", "/images/hero/abatement-worker-banner.svg", {
    alt: "Abatement worker on site",
    width: 1800,
    height: 1125,
    ratio: "16:10",
    recommendedWidth: 1800,
    recommendedHeight: 1125,
    usageLocations: ["Home hero"],
  }),
  "about.main": slot("/images/about/about-team-work", "/images/about/about-team-work.svg", {
    alt: "GT Abatement team at a work site",
    width: 1200,
    height: 800,
    ratio: "3:2",
    recommendedWidth: 1200,
    recommendedHeight: 800,
    usageLocations: ["About page hero"],
  }),
  "trust.credentials": slot("/images/trust/trust-credentials", "/images/trust/trust-credentials.svg", {
    alt: "GT Abatement trust and credentials",
    width: 1200,
    height: 800,
    ratio: "3:2",
    recommendedWidth: 1200,
    recommendedHeight: 800,
    usageLocations: ["Home trust section"],
  }),
  "contact.map": slot("/images/contact/contact-location", "/images/contact/contact-location.svg", {
    alt: "GT Abatement location and contact",
    width: 1200,
    height: 800,
    ratio: "3:2",
    recommendedWidth: 1200,
    recommendedHeight: 800,
    usageLocations: ["Home lead panel", "Contact location block"],
  }),
  "services.consultation": slot(
    "/images/services/consultation-site-visit",
    "/images/services/consultation-site-visit.svg",
    {
      alt: "On-site consultation planning",
      width: 1200,
      height: 900,
      ratio: "4:3",
      recommendedWidth: 1200,
      recommendedHeight: 900,
      usageLocations: ["Services cards", "Services detail section"],
    },
  ),
  "services.sampleTesting": slot(
    "/images/services/designated-substance-sample-testing",
    "/images/services/designated-substance-sample-testing.svg",
    {
      alt: "Designated substance sample testing setup",
      width: 1200,
      height: 900,
      ratio: "4:3",
      recommendedWidth: 1200,
      recommendedHeight: 900,
      usageLocations: ["Services cards", "Services detail section"],
    },
  ),
  "services.dss": slot(
    "/images/services/designated-substance-survey",
    "/images/services/designated-substance-survey.svg",
    {
      alt: "Designated substance survey documentation",
      width: 1200,
      height: 900,
      ratio: "4:3",
      recommendedWidth: 1200,
      recommendedHeight: 900,
      usageLocations: ["Services cards", "Services detail section"],
    },
  ),
  "services.binRentals": slot("/images/services/bin-rentals", "/images/services/bin-rentals.svg", {
    alt: "Specialized disposal bins ready for rental",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Services cards", "Services detail section"],
  }),
  "services.disposal": slot(
    "/images/services/designated-substance-disposal",
    "/images/services/designated-substance-disposal.svg",
    {
      alt: "Designated substance disposal process",
      width: 1200,
      height: 900,
      ratio: "4:3",
      recommendedWidth: 1200,
      recommendedHeight: 900,
      usageLocations: ["Services cards", "Services detail section"],
    },
  ),
  "services.asbestos": slot("/images/services/asbestos-abatement", "/images/services/asbestos-abatement.svg", {
    alt: "Asbestos abatement workspace containment",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Services cards", "Featured blocks", "Services detail section"],
  }),
  "services.mold": slot("/images/services/mold-remediation", "/images/services/mold-remediation.svg", {
    alt: "Mold remediation and containment area",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Services cards", "Featured blocks", "Services detail section"],
  }),
  "services.lead": slot("/images/services/lead-abatement", "/images/services/lead-abatement.svg", {
    alt: "Lead abatement workspace setup",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Services cards", "Featured blocks", "Services detail section"],
  }),
  "services.amp": slot(
    "/images/services/asbestos-management-program",
    "/images/services/asbestos-management-program.svg",
    {
      alt: "Asbestos management program documentation",
      width: 1200,
      height: 900,
      ratio: "4:3",
      recommendedWidth: 1200,
      recommendedHeight: 900,
      usageLocations: ["Services cards", "Services detail section"],
    },
  ),
  "projects.1": slot("/images/projects/project-1", "/images/projects/project-1.svg", {
    alt: "Recent project image 1",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Homepage recent projects section"],
  }),
  "projects.2": slot("/images/projects/project-2", "/images/projects/project-2.svg", {
    alt: "Recent project image 2",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Homepage recent projects section"],
  }),
  "projects.3": slot("/images/projects/project-3", "/images/projects/project-3.svg", {
    alt: "Recent project image 3",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Homepage recent projects section"],
  }),
  "projects.4": slot("/images/projects/project-4", "/images/projects/project-4.svg", {
    alt: "Recent project image 4",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Homepage recent projects section"],
  }),
  "projects.5": slot("/images/projects/project-5", "/images/projects/project-5.svg", {
    alt: "Recent project image 5",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Homepage recent projects section"],
  }),
  "projects.6": slot("/images/projects/project-6", "/images/projects/project-6.svg", {
    alt: "Recent project image 6",
    width: 1200,
    height: 900,
    ratio: "4:3",
    recommendedWidth: 1200,
    recommendedHeight: 900,
    usageLocations: ["Homepage recent projects section"],
  }),
} as const;

export type ImageSlot = keyof typeof imageSlots;

export function getImage(slotKey: ImageSlot) {
  const slotConfig = imageSlots[slotKey];
  const sourceCandidates =
    slotKey === "contact.map"
      ? slotConfig.srcCandidates
      : slotConfig.srcCandidates.filter((candidate) => !candidate.endsWith(".svg"));
  const [src, ...fallbackSrc] = sourceCandidates.length
    ? sourceCandidates
    : slotConfig.srcCandidates;
  return {
    src,
    fallbackSrc,
    alt: slotConfig.alt,
    width: slotConfig.width,
    height: slotConfig.height,
    ratio: slotConfig.ratio,
    recommendedWidth: slotConfig.recommendedWidth,
    recommendedHeight: slotConfig.recommendedHeight,
    usageLocations: slotConfig.usageLocations,
  };
}

export function validateLoadedImageDimensions(
  slotKey: ImageSlot,
  width: number,
  height: number,
  tolerance = 0.06,
) {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  if (!width || !height) {
    return;
  }

  const slotConfig = imageSlots[slotKey];
  const expectedRatio = slotConfig.recommendedWidth / slotConfig.recommendedHeight;
  const loadedRatio = width / height;
  const ratioDelta = Math.abs(loadedRatio - expectedRatio);

  if (ratioDelta > tolerance) {
    const globalKey = "__gtImageRatioWarningShown";
    const globalState = globalThis as typeof globalThis & {
      __gtImageRatioWarningShown?: Set<string>;
    };

    if (!globalState[globalKey]) {
      globalState[globalKey] = new Set<string>();
    }

    if (!globalState[globalKey]?.has(slotKey)) {
      console.warn(
        `[images] Slot "${slotKey}" loaded ${width}x${height}, expected ratio near ${slotConfig.ratio}.`,
      );
      globalState[globalKey]?.add(slotKey);
    }
  }
}

function warnForSvgPlaceholders() {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  const globalKey = "__gtImagePlaceholderWarningShown";
  const globalState = globalThis as typeof globalThis & {
    __gtImagePlaceholderWarningShown?: boolean;
  };

  if (globalState[globalKey]) {
    return;
  }

  const placeholderSlots = (Object.keys(imageSlots) as ImageSlot[]).filter((slotKey) =>
    imageSlots[slotKey].srcCandidates[0].endsWith(".svg"),
  );

  if (placeholderSlots.length > 0) {
    console.warn(
      `[images] Placeholder SVG assets still active for slots: ${placeholderSlots.join(", ")}. Replace with production images before launch.`,
    );
  }

  globalState[globalKey] = true;
}

warnForSvgPlaceholders();
