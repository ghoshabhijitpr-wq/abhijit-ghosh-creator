import type { ArtKind } from "./categories";

type Base = { slug: string; title: string; kind: string; cta: string; summary: string; art: ArtKind };
export type Resource = Base &
  (
    | { type: "checklist"; groups: { title: string; items: string[] }[] }
    | { type: "budget" }
    | { type: "tracker"; habits: string[] }
    | { type: "guide"; sections: { title: string; body: string; points?: string[] }[] }
  );

export const resources: Resource[] = [
  {
    slug: "personal-finance-checklist",
    title: "Beginner's Personal Finance Checklist",
    kind: "Checklist",
    cta: "Open the checklist",
    summary: "Twelve steps to get the basics in order. Tick them off at your own pace.",
    art: "finance",
    type: "checklist",
    groups: [
      { title: "See it clearly", items: ["List every bank account, card and loan in your name", "Write down your monthly take-home income", "Go through last month's statement and total your spending", "Cancel one subscription you don't use"] },
      { title: "Make it safe", items: ["Start an emergency fund, even with a small amount", "Aim for three to six months of essential expenses over time", "Check what health and life cover you have, and any gaps", "Add or confirm nominees on your accounts"] },
      { title: "Move it forward", items: ["List debts by interest rate and plan the costliest one first", "Automate a transfer to savings right after payday", "Write three goals, each with an amount and a date", "Read the costs and risks of any investment before you choose it"] },
    ],
  },
  {
    slug: "monthly-budget-planner",
    title: "Monthly Budget Planner",
    kind: "Planner",
    cta: "Plan this month",
    summary: "Enter your income and expenses and see the balance as you type.",
    art: "digital",
    type: "budget",
  },
  {
    slug: "productivity-tracker",
    title: "Productivity Tracker",
    kind: "Tracker",
    cta: "Start tracking",
    summary: "Five habits, seven days, one honest look at your week.",
    art: "discipline",
    type: "tracker",
    habits: ["Deep work, one hour", "Read or learn, 20 minutes", "Move your body", "Track spending", "Plan tomorrow"],
  },
  {
    slug: "ai-tools-guide",
    title: "Free AI Tools Guide",
    kind: "Guide",
    cta: "Read the guide",
    summary: "What each kind of tool is good at, and how to get better answers.",
    art: "ai",
    type: "guide",
    sections: [
      { title: "Start with the job, not the tool", body: "Most AI tools do one of a few jobs. Work out which job you need done, then try one or two well-known options before looking further. Many have a free tier, though limits change often, so check the current plan." , points: ["Writing and thinking: general assistants such as ChatGPT, Claude or Gemini", "Research with sources: Perplexity, or an assistant with web search", "Working with your own documents: NotebookLM", "Simple design: Canva"] },
      { title: "Give it what a colleague would need", body: "A short, vague request gets a generic answer. Say who the result is for, what you already know, what good looks like and the format you want.", points: ["Weak: 'Write an email about the delay.'", "Better: 'Write a polite email to a supplier whose delivery is five days late. Ask for a confirmed date. Keep it under 100 words.'"] },
      { title: "Check before you use it", body: "These tools can be confidently wrong. Treat the output as a draft from a fast, inexperienced assistant.", points: ["Verify names, numbers, dates and quotes", "Open the source rather than trusting the summary", "Be extra careful with money, health and legal questions"] },
      { title: "Protect your information", body: "Don't paste passwords, identity documents, customer data or confidential work files into a tool unless you know how that data is handled and you have permission.", points: [] },
      { title: "Your first week", body: "Pick one task you repeat often. Use AI for it every day for a week, save the instructions that worked and drop the ones that didn't. One reliable use beats ten experiments." },
    ],
  },
  {
    slug: "online-income-starter-guide",
    title: "Online Income Starter Guide",
    kind: "Guide",
    cta: "Read the guide",
    summary: "Choose a realistic route, run a small test and avoid the common traps.",
    art: "income",
    type: "guide",
    sections: [
      { title: "Set honest expectations", body: "Online income usually starts small and irregular. Keep your main income and your emergency money while you test. Nobody can guarantee you a figure." },
      { title: "Pick one route", body: "Each route asks for something different. Choose the one that fits the time and skills you have now.", points: ["Services (writing, design, data work, tutoring): the quickest to test, paid by time or project", "Content (video, newsletters): slow to build, and useful for trust", "Digital products (templates, guides): work up front, then ongoing support and marketing"] },
      { title: "Run a two-week test", body: "Write one sentence that says what you do and who it helps. Show one sample. Offer it to ten people who might need it, and write down every reply." , points: ["If people ask questions, improve the offer", "If nobody responds, change the audience or the problem", "If someone pays, deliver well and ask what nearly stopped them"] },
      { title: "Avoid the traps", body: "Walk away when someone asks for money before you can earn, promises fixed returns, hides how the money is made or pushes you to decide today." },
      { title: "Keep it tidy", body: "Record income and expenses from the first payment, keep invoices, and ask a qualified tax professional what applies to you." },
    ],
  },
];

export const getResource = (slug: string) => resources.find((r) => r.slug === slug);
