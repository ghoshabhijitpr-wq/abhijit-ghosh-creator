/**
 * Everything about the brand that is likely to change lives here.
 * A value of `null` means "not available yet": the site hides that item,
 * or shows an honest empty state, until you fill it in.
 */
export const site = {
  name: "Abhijit Ghosh",
  tagline: "Build Wealth. Master Discipline. Become More.",
  description:
    "Practical knowledge, digital skills and financial education to help you take control of your money, build better habits and create opportunities for your future.",
  footerBlurb: "Practical lessons on money, discipline and digital skills, shared while learning in public.",
  location: "Kolkata, India",

  email: "ghoshabhijitpr@gmail.com",

  /** Put a portrait in /public and write its path here, e.g. "/portrait.jpg" (4:5, at least 1200px wide). */
  portrait: null as string | null,

  social: {
    /** e.g. "https://www.youtube.com/@yourhandle" */
    youtube: null as string | null,
    instagram: null as string | null,
    linkedin: "https://www.linkedin.com/in/ghoshabhijitpr/" as string | null,
  },

  /** Starts with "UC". Once set, the latest videos load on their own. */
  youtubeChannelId: null as string | null,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Learn", href: "/learn" },
  { label: "Digital Products", href: "/products" },
  { label: "Resources", href: "/resources" },
  { label: "Collaborate", href: "/collaborate" },
];

export const disclaimer =
  "Content provided on this website is for educational and informational purposes only. It should not be considered personalized financial, investment, legal or tax advice.";
