import type { ArtKind } from "./categories";

/**
 * THE PRODUCT CATALOGUE
 *
 * To add a product, copy one block, change the values and save. The store,
 * the filters, the product page and the sitemap update themselves.
 *
 * To start selling one:
 *   1. set `delivery` to { file: "name.pdf" } (placed in /private/downloads)
 *      or { url: "https://..." } (a course platform or private folder)
 *   2. set `status: "live"`
 *   3. add the Razorpay keys (see README)
 *
 * While `status` is "coming-soon" nobody can be charged. The button collects
 * interest instead.
 *
 * The products below are PLACEHOLDERS, including prices and contents.
 */
export type Product = {
  slug: string;
  title: string;
  category: string;
  format: string;
  /** Price in whole rupees. */
  price: number;
  status: "coming-soon" | "live";
  summary: string;
  description: string;
  contents: string[];
  audience: string[];
  cover: { art: ArtKind; tone: "black" | "wine" | "paper" };
  /** Optional real cover image in /public, e.g. "/covers/finance.jpg". Replaces the drawn cover. */
  image?: string;
  featured?: boolean;
  delivery?: { file: string } | { url: string };
};

export const products: Product[] = [
  {
    slug: "personal-finance-foundations",
    title: "Personal Finance Foundations",
    category: "Personal Finance",
    format: "Course",
    price: 1499,
    status: "coming-soon",
    featured: true,
    summary: "A structured start to budgeting, saving and understanding investments.",
    description: "A step-by-step course for people who want to understand their own money before making bigger decisions with it. Plain language, worked examples and one task per lesson.",
    contents: ["Reading your own cash flow", "Building a budget you can keep", "Emergency money and insurance basics", "How common investments work, and what they cost", "Writing a one-page money plan"],
    audience: ["You earn, but can't say where it goes", "You want to understand investing before you start"],
    cover: { art: "finance", tone: "wine" },
  },
  {
    slug: "ai-for-everyday-work",
    title: "AI for Everyday Work",
    category: "Artificial Intelligence",
    format: "Course",
    price: 1299,
    status: "coming-soon",
    featured: true,
    summary: "Use AI for writing, research and analysis, without writing code.",
    description: "A practical course on giving AI tools clear instructions, checking what they return and fitting them into work you already do.",
    contents: ["What these tools can and can't do", "Writing instructions that work", "Research, and checking sources", "Working with spreadsheets and data", "Building your own prompt library"],
    audience: ["You've tried AI tools and got average results", "You want to save time on routine work"],
    cover: { art: "ai", tone: "black" },
  },
  {
    slug: "ai-productivity-guide",
    title: "The AI Productivity Guide",
    category: "Artificial Intelligence",
    format: "PDF guide",
    price: 399,
    status: "coming-soon",
    summary: "Choose the right tool for each job and set it up properly.",
    description: "A short reference guide organised by task, with ready-to-adapt prompts and a simple method for judging any new tool.",
    contents: ["Tools grouped by the job they do", "Prompts you can adapt", "A checklist for judging new tools", "Privacy habits worth keeping"],
    audience: ["You're overwhelmed by the number of tools", "You'd rather have a reference than a course"],
    cover: { art: "ai", tone: "paper" },
  },
  {
    slug: "ways-to-earn-online",
    title: "Ways to Earn Online",
    category: "Online Income",
    format: "PDF guide",
    price: 299,
    status: "coming-soon",
    featured: true,
    summary: "Honest routes to online income, with the effort each one asks for.",
    description: "A comparison of common ways to earn online: what each needs, how it pays, where people get stuck and how to test it cheaply. It makes no income promises.",
    contents: ["Services, content and products compared", "Matching a method to your time and skills", "A small first test for each route", "Spotting scams and empty promises"],
    audience: ["You want a second income and don't know where to begin", "You're tired of unrealistic claims"],
    cover: { art: "income", tone: "paper" },
  },
  {
    slug: "financial-planning-templates",
    title: "Financial Planning Templates",
    category: "Templates",
    format: "Spreadsheet set",
    price: 499,
    status: "coming-soon",
    summary: "Budget, goals and net worth in one connected set of sheets.",
    description: "Spreadsheets that do the arithmetic, so you can concentrate on the decisions. Made for Excel and Google Sheets.",
    contents: ["Monthly budget", "Goal planner", "Net worth tracker", "Loan and EMI overview"],
    audience: ["You like seeing everything in one place", "You already track money, but not neatly"],
    cover: { art: "digital", tone: "black" },
  },
  {
    slug: "digital-business-guide",
    title: "Starting a Digital Business",
    category: "Online Income",
    format: "PDF guide",
    price: 599,
    status: "coming-soon",
    summary: "From first idea to first sale, one careful step at a time.",
    description: "A guide to testing an idea, making a simple offer and setting up the basics needed to sell it online.",
    contents: ["Testing demand before building", "Shaping a clear offer", "Pages, payments and delivery", "Simple numbers to watch"],
    audience: ["You have an idea and no plan yet", "You freelance and want to add a product"],
    cover: { art: "growth", tone: "wine" },
  },
  {
    slug: "discipline-by-design",
    title: "Discipline by Design",
    category: "Discipline & Productivity",
    format: "E-book",
    price: 349,
    status: "coming-soon",
    featured: true,
    summary: "Build routines that hold up when motivation doesn't.",
    description: "A short, practical e-book on designing habits, protecting time and recovering quickly when a week goes wrong.",
    contents: ["Making habits small and visible", "Planning a realistic week", "The bad-day version", "A weekly review that takes 15 minutes"],
    audience: ["You start strong and fade out", "You want structure without a rigid system"],
    cover: { art: "discipline", tone: "black" },
  },
  {
    slug: "creator-resource-pack",
    title: "The Working Resource Pack",
    category: "Templates",
    format: "Download pack",
    price: 249,
    status: "coming-soon",
    summary: "Printable planners, trackers and worksheets for everyday use.",
    description: "A bundle of printable pages for planning a month, tracking habits and reviewing progress.",
    contents: ["Weekly and monthly planners", "Habit tracker", "Goal worksheet", "Review pages"],
    audience: ["You think better on paper", "You want tools you can start using today"],
    cover: { art: "digital", tone: "paper" },
  },
];

export const productCategories = [...new Set(products.map((p) => p.category))];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
