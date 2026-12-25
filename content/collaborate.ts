export const opportunities = [
  { title: "Sponsored YouTube Videos", body: "Your message inside a full educational episode, clearly disclosed." },
  { title: "Dedicated Product Reviews", body: "A complete, hands-on look at one product, strengths and limits included." },
  { title: "Brand Integrations", body: "A short, relevant segment in a video the audience already came for." },
  { title: "Product Demonstrations", body: "A clear walkthrough that shows how it works in practice." },
  { title: "Technology and AI Reviews", body: "Software and AI tools tested on real, everyday tasks." },
  { title: "Financial Product Collaborations", body: "Education-first explainers with costs, risks and disclosures stated." },
  { title: "Affiliate Partnerships", body: "Recommendations for products worth using, always labelled." },
  { title: "Long-Term Brand Partnerships", body: "An ongoing series that builds familiarity over several months." },
];

/** Replace each null with a real figure from YouTube Studio when you have it. */
export const audience: { label: string; value: string | null }[] = [
  { label: "YouTube subscribers", value: null },
  { label: "Average views per video", value: null },
  { label: "Main age group", value: null },
  { label: "Top locations", value: null },
];

/** Shown only when there is at least one entry. */
export const pastCollaborations: { brand: string; work: string; url?: string }[] = [];
