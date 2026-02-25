export type ReviewItem = {
  source: "HomeStars" | "Google" | "Other";
  text: string;
  author: string;
  location?: string;
};

export const reviews: ReviewItem[] = [
  {
    source: "HomeStars",
    text: "Gabriel of GT Abatement was extremely professional, straightforward and honest about what needed to be done. We saved a great deal of money, which made us beyond happy. I highly recommend this company if you are looking for quality and honest work. Thank you.",
    author: "HomeStars Customer",
  },
  {
    source: "HomeStars",
    text: "Did a great job. Explained everything well. I wanted a thorough approach to testing but definitely felt they helped us be strategic about testing locations and did not try to run up costs.",
    author: "HomeStars Customer",
  },
  {
    source: "HomeStars",
    text: "I had a great experience with Gabriel, he was very friendly and knowledgeable and gave me a comprehensive list of the options available after my floor tested positive for asbestos.",
    author: "HomeStars Customer",
  },
];
