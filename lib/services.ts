import type { ImageSlot } from "@/lib/images";

export const serviceIds = [
  "consultation",
  "designated-substance-sample-testing",
  "designated-substance-surveys-dss",
  "bin-rentals",
  "designated-substance-disposal",
  "asbestos-abatement",
  "mold-remediation-and-abatement",
  "lead-abatement",
  "asbestos-management-programs-amp",
] as const;

export type ServiceId = (typeof serviceIds)[number];

export type ServiceItem = {
  slug: ServiceId;
  name: string;
  category: "Abatement" | "Testing & Surveys" | "Disposal & Bins" | "Programs";
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  imageSlot: ImageSlot;
};

export const services: ServiceItem[] = [
  {
    slug: "consultation",
    name: "Consultation (Free On-Site Visitation)",
    category: "Abatement",
    summary:
      "We take pride in our 24-hour work ethic with planned or emergency site-visits available upon immediate request. GT Abatement Inc. will gladly provide a free on-site visitation to provide suggestions for the right course of action regarding your asbestos, lead and mold related concerns.",
    paragraphs: [
      "We take pride in our 24-hour work ethic with planned or emergency site-visits available upon immediate request.",
      "GT Abatement Inc. will gladly provide a free on-site visitation to provide suggestions for the right course of action regarding your asbestos, lead and mold related concerns.",
      "Communication and customer satisfaction are our number one priority. Contact one of our service experts today to book a site visit.",
    ],
    imageSlot: "services.consultation",
  },
  {
    slug: "designated-substance-sample-testing",
    name: "Designated Substance Sample Testing",
    category: "Testing & Surveys",
    summary: "Contact us to discuss your project.",
    paragraphs: ["GT Abatement Inc. offers sampling services if you are unsure if:"],
    bullets: [
      "an area may contain mold spores within the air or upon surfaces.",
      "the presence of asbestos within the air or a select material that could potentially be disturbed during a removal process.",
    ],
    imageSlot: "services.sampleTesting",
  },
  {
    slug: "designated-substance-surveys-dss",
    name: "Designated Substance Surveys (DSS)",
    category: "Testing & Surveys",
    summary:
      "GT Abatement Inc. provides the conduct of surveys to determine the presence, if any, of Designated Substances and other hazardous materials in areas that will be disturbed and or removed.",
    paragraphs: [
      "GT Abatement Inc. provides the conduct of surveys to determine the presence, if any, of Designated Substances and other hazardous materials in areas that will be disturbed and or removed during the renovation / demolition work of the existing building.",
      "The objective of the Designated Substance Survey (DSS) is to determine the extent, if any, in which workers involved in the demolition work at the building would be exposed to the above-noted substances, and accordingly, to comply with the previously referenced provincial Act and Regulations.",
      "The owner of a property is obligated to submit the list of Designated Substances identified on the project site to all prospective Constructors.",
      "The scope of the assignment included the following tasks:",
      "Designated Substances Survey",
    ],
    bullets: [
      "Conduct an assessment for the presence of Designated Substances, including friable and non-friable asbestos-containing materials (ACM) found in accessible areas of the building facilities. Establish the type and condition of such materials, where accessible. Evaluate the potential hazard to workers presented by any suspect friable materials containing asbestos.",
      "Acquire bulk samples of suspected ACM and commission such samples for asbestos determination utilizing the technique of polarized light microscopy (PLM) with dispersion staining.",
      "Prioritize areas requiring removal of asbestos.",
    ],
    imageSlot: "services.dss",
  },
  {
    slug: "bin-rentals",
    name: "Bin Rentals",
    category: "Disposal & Bins",
    summary:
      "GT Abatement Inc. is your source for quick and seamless bin rentals in a variety of sizes. Let’s get your hazardous waste taken care of!",
    paragraphs: [
      "Providing bins is a seamless, quick and efficient process that we offer at GT Abatement Inc. A variety of bin scales are at our disposal for rental, ranging from 20-40 yard bins.",
      "Our bins are specialized and vary depending on the scope of work required. For general demolition purposes we can provide open topped bins for easy disposal and quick transport.",
      "Hazardous substances, like asbestos, require sealed bins by law. With these contained bins, GT Abatement Inc. adheres to the rules and regulations set out to ensure the proper and safe haulage of hazardous waste materials.",
      "To find out which bin and size might be right for you, feel free to contact us to discuss the choices with one of our service experts.",
      "All other inquiries regarding time, weight, price, and type of waste can be explained through communication with our technicians in order to provide you with the perfect bin that's correctly suited for your project.",
    ],
    imageSlot: "services.binRentals",
  },
  {
    slug: "designated-substance-disposal",
    name: "Designated Substance Disposal",
    category: "Disposal & Bins",
    summary:
      "With GT Abatement Inc., from start to finish, you will know how your waste materials are being removed and hauled all under the same company.",
    paragraphs: [
      "Here at GT Abatement Inc., we adhere to the stringent laws set out by the Ministry of Labour to ensure the safe containment and haulage of all our hazardous waste materials.",
      "For further inquiries regarding the specific laws and regulations required for any abatement company to handle hazardous waste legally, please feel free to contact one of our service experts.",
      "With GT Abatement Inc., from start to finish, you will know how your waste materials are being removed and hauled all under the same company.",
      "Hazardous substances, like asbestos, require sealed bins by law. Our bins are specialized and vary depending on the scope of work required. For general demolition purposes we can provide open topped bins for easy disposal and quick transport.",
      "In Ontario, asbestos is disposed of in accordance with Environmental Protection Act: Regulation 347.",
      "In addition, as per the Provisional Certificate of Approval, section Terms and Conditions (4.):",
      "“Waste shall only be delivered to a waste disposal site or facility which has a Certificate of Approval or a Provisional Certificate of Approval, and only where the waste being delivered complies with the Certificate of Approval or Provisional Certificate of Approval of the receiving waste disposal site or facility, and at no time shall waste be stored or transferred to your truck storage yard”.",
      "Here at GT Abatement Inc., we adhere to the stringent laws set out by the Ministry of Labour to ensure the safe containment and haulage of all our hazardous waste materials.",
      "For further inquiries regarding the specific laws and regulations required for any abatement company to handle hazardous waste legally, please feel free to contact one of our service experts.",
    ],
    imageSlot: "services.disposal",
  },
  {
    slug: "asbestos-abatement",
    name: "Asbestos Abatement (Type 1/2/3)",
    category: "Abatement",
    summary:
      "We specialize in Type 1, Type 2 and Type 3 asbestos abatement as recognized by the Ministry of Environment.",
    paragraphs: [
      "Dealing with the presence of asbestos can seem jarring but our service experts are here to help.",
      "We will gladly provide an on-site visitation with no fee to discuss the right course of action for your asbestos related concerns. GT Abatement Inc. can provide sampling services that test for the presence of asbestos within the air or a select material that could potentially be disturbed during a removal process.",
      "For contractors, GT Abatement Inc. will provide an all-in-one package of removal, consultation and disposal, fully handling all asbestos related factors on site from start to finish.",
      "GT Abatement Inc. specializes in the three main categories that the Ministry of Environment lists regarding asbestos removals:",
      "Type 1 – Asbestos Removal 1-10sq feet",
      "These small-scale jobs range from the removal of various asbestos containing tiles to the disturbance of any non-friable asbestos materials.",
      "Type 2 – 10-100sq feet",
      "One of the most common forms of asbestos removal, in this type larger forms of asbestos containing material that are friable are removed under more stringent operations. Pipe wrapping, plaster and other asbestos containing materials that can easily become airborne are handled under this type of operation.",
      "Type 3 – More than 100sq feet",
      "For this form of removal, a large section of a building or workspace with asbestos containing material must be disturbed in some form to warrant this type of abatement.",
      "Encapsulation of the majority of the workspace with a variety of chambers for safe clean work must be formulated to adhere to type 3 abatement protocol.",
      "This type of abatement is more commonly found in commercial settings or large- scale demolition projects.",
    ],
    imageSlot: "services.asbestos",
  },
  {
    slug: "mold-remediation-and-abatement",
    name: "Mold Remediation and Abatement",
    category: "Abatement",
    summary:
      "Let GT Abatement Inc. help you rid your spaces of mold with our remediation services.",
    paragraphs: [
      "The remediation of mold requires a thorough inspection of the contaminated area, followed by encapsulation of the workspace for removal.",
      "Containing the mold and removing it, followed by treatment, allows us to ensure that the re-spread of mold throughout the space is negated in its entirety. By ensuring that the workspace is dry post-abatement, further mold growth will be nullified.",
      "GT Abatement Inc. will gladly provide a free on-site visitation to provide suggestions for the right course of action regarding mold related concerns.",
      "We also offer sampling services if you are unsure if an area may contain mold spores within the air or upon surfaces.",
      "If you feel as though you may have mold growth within your home, contact the experts at GT Abatement Inc.",
      "If you notice an overabundance of moisture or an ever-present musty smell within your setting, there is a good chance that lingering mold growth is your problem.",
      "Areas where moisture tends to collect, such as under sinks, in bathrooms, or attic crawlspaces are just some common locations where you may find the development of odors and/or visual mold growth.",
      "Acting fast and effectively is the key to preventing the further spread of mold.",
      "Our technicians can quickly mitigate the recurrence of mold growth better than simple demolition alone due to the products we use and our encapsulation and drying methods.",
    ],
    imageSlot: "services.mold",
  },
  {
    slug: "lead-abatement",
    name: "Lead Abatement",
    category: "Abatement",
    summary:
      "GT Abatement Inc. uses strict processes to treat and remove lead from spaces and surfaces.",
    paragraphs: [
      "The treatment and removal of lead is a streamlined and safe practice that we at GT Abatement Inc. provide utilizing the stringent operations required for the handling of any designated hazardous substance.",
      "Lead abatement involves the encapsulation of the workspace to create an environment wherein the substances that are disturbed are contained and pose no risk of contaminating other areas of the workspace.",
      "After containment is completed the removal process can be broken down to either the demolition of the work surface containing the lead or the removal of just the paint itself if the surface must be maintained.",
      "Both services are done under strict containment and encapsulated conditions utilizing HEPA equipped apparatuses to mitigate the spread of harmful lead dust and fibers.",
      "In the mid-to-late 20th century, lead was a leading agent utilized in paints throughout many homes in Ontario.",
      "Unfortunately, when the substance is disturbed through processes such as demolition and sanding to re-paint or general wear and tear, small lead particulates from the removed paint chips can become airborne.",
      "If you are unsure about the presence of lead within your home, or have questions regarding paints that may contain lead, feel free to contact one of our service experts. Site consultation and testing can shed light upon your lead concerns.",
    ],
    imageSlot: "services.lead",
  },
  {
    slug: "asbestos-management-programs-amp",
    name: "Asbestos Management Programs (AMP)",
    category: "Programs",
    summary:
      "The Asbestos Management Program (AMP) is a document that outlines the management and procedures regarding the presence of Asbestos Containing Materials (ACM), and is required for buildings that have or is reasonably suspected to have asbestos containing materials.",
    paragraphs: [
      "The goal of the AMP is to provide awareness of occupiers and/or workers of any present or suspected asbestos containing material, and to ensure that all Staff, Tenants and/or Workers proceed to use the site while practicing educated safety measures.",
      "The Asbestos Management Program (AMP) is a document that outlines the management and procedures regarding the presence of Asbestos Containing Materials (ACM) defined under the Ontario Occupational Health and Safety Act, as amended by Bill~208 (S.O. 1990, c. 7).",
      "An Asbestos Management Plan is required by the Government of Ontario under Ontario Regulation 278/05: Asbestos on Construction Projects and in Buildings and Repair Operations for buildings that have or is reasonably suspected to have asbestos containing materials.",
      "The goal of the AMP is to provide awareness of occupiers and/or workers of any present or suspected asbestos containing material.",
      "Asbestos can cause possible health and safety risks. In most cases, the risks come with the disturbance of the materials.",
      "When working with asbestos, it is important to abide by the regulations set by the Government of Ontario.",
      "Utilizing an Asbestos Management Program can ensure that all Staff, Tenants and/or Workers proceed to use the site while practicing educated safety measures.",
      "If you would like to proceed with GT Abatement Inc. as your specialized asbestos Consultant regarding the Asbestos Management Program, we will oversee the development of the Asbestos Management Plan.",
      "Please keep in mind, that in working with us, we will require the following information to ensure the AMP is in accordance with the Ministry of Ontario:",
    ],
    bullets: [
      "Building Information; including floor plans,",
      "Any previous asbestos related documents,",
      "Access to the building site in the event that more samples are required, and",
      "A list of staff, tenants and/or workers who would have access to the building site where ACM are present.",
    ],
    imageSlot: "services.amp",
  },
];
