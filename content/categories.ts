export type ArtKind = "finance" | "ai" | "income" | "discipline" | "growth" | "digital";

export type Category = {
  slug: string;
  title: string;
  art: ArtKind;
  summary: string;
  intro: string;
  topics: { title: string; body: string; action: string }[];
  /** Slug of a free resource to start with. */
  resource: string;
};

export const categories: Category[] = [
  {
    slug: "personal-finance",
    title: "Personal Finance",
    art: "finance",
    summary: "Know where your money goes, then decide where it should go.",
    intro: "Most money stress comes from not knowing. Start by seeing your numbers clearly. The bigger decisions get easier after that.",
    topics: [
      { title: "Budgeting and saving", body: "A budget is a plan you make before the month starts, not a report of what went wrong. Give every rupee a job, and move savings out on salary day so they never compete with spending.", action: "Write down last month's five largest expenses from your bank statement." },
      { title: "Understanding investments", body: "Before asking what to buy, understand what you would be buying: how it earns, what can go wrong, what it costs and how quickly you can get your money back.", action: "Pick one product you already own and find its total annual cost." },
      { title: "Financial planning", body: "Goals with a date and an amount can be planned. Goals without them stay wishes. Sort yours by when you need the money, because time decides how much risk makes sense.", action: "Write three goals, each with an amount and a year." },
      { title: "Money management", body: "Good systems beat willpower. Separate accounts for bills, spending and savings, plus a few automatic transfers, remove most of the daily decisions.", action: "Automate one transfer for the day after your salary arrives." },
    ],
    resource: "personal-finance-checklist",
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    art: "ai",
    summary: "Use AI to do real work, and know when not to trust it.",
    intro: "AI is most useful when you bring a clear task and enough judgement to check the answer. You'll practise both here.",
    topics: [
      { title: "AI tools", body: "New tools launch every week and most do the same few jobs. Learn the jobs first (writing, research, analysis, images, code) and choosing a tool becomes simple.", action: "List three tasks you repeat every week. Those are your test cases." },
      { title: "AI productivity", body: "The gain comes from handing over the slow first draft and keeping the final decision. Give the tool context, an example of good output and a clear format.", action: "Take one routine email and build a reusable prompt for it." },
      { title: "AI courses", body: "Structured lessons for people who don't write code: how these systems work, how to ask well and how to check what comes back.", action: "Read the free guide first. It covers the basics a course builds on." },
      { title: "Practical AI applications", body: "Small, specific tools beat grand plans. Think of a tracker that flags what is about to expire, or a sheet that explains its own numbers.", action: "Describe one manual register or list at work that could update itself." },
    ],
    resource: "ai-tools-guide",
  },
  {
    slug: "online-income",
    title: "Online Income",
    art: "income",
    summary: "Earn from skills, without the get-rich-quick noise.",
    intro: "Earning online is still earning: someone pays because you solved a problem for them. These are the honest routes, with the effort each one asks for.",
    topics: [
      { title: "Digital business opportunities", body: "Judge an idea on three things: who pays, why they would pay you, and what it costs to find out. If you can test it in a week, test it before you plan it.", action: "Ask five people about the problem before you build the solution." },
      { title: "Freelancing", body: "One clear service sells better than a list of ten. Show the work, name the result, and set scope and payment terms before you begin.", action: "Write your service in one sentence that includes who it is for." },
      { title: "Online earning methods", body: "Services pay soonest, content takes longest, and products sit between the two. Match the method to the time and savings you have, not to somebody's screenshot.", action: "Decide how many hours a week you can protect for the next three months." },
      { title: "Digital products", body: "A good digital product saves someone hours. Start with something you already explain often, then turn it into a template, guide or short course.", action: "Note the question people ask you most. That's a first product idea." },
    ],
    resource: "online-income-starter-guide",
  },
  {
    slug: "discipline-productivity",
    title: "Discipline & Productivity",
    art: "discipline",
    summary: "Build a routine that survives your worst week.",
    intro: "Discipline is easier to design than to summon. Make the right action small, visible and hard to skip.",
    topics: [
      { title: "Habit building", body: "Attach the new habit to something you already do, and make the first version almost too easy. You can raise the difficulty once showing up is normal.", action: "Choose one habit and shrink it to two minutes." },
      { title: "Time management", body: "A to-do list says what matters. A calendar says whether it will happen. Block time for the hardest work first and let small tasks fill the gaps.", action: "Block one 60-minute session tomorrow, before you check messages." },
      { title: "Consistency", body: "Missing a day is ordinary. Missing two is the start of a different habit. Plan the smallest version you'll do on a bad day.", action: "Write your bad-day version next to each habit." },
      { title: "Personal accountability", body: "What you record, you notice. A weekly review of fifteen minutes shows patterns that a busy week hides.", action: "Set a repeating 15-minute review for Sunday evening." },
    ],
    resource: "productivity-tracker",
  },
  {
    slug: "personal-growth",
    title: "Personal Growth",
    art: "growth",
    summary: "Better thinking, stronger skills, a clearer direction.",
    intro: "Growth is slow while you're in it and obvious when you look back. The work is choosing what to improve and staying with it.",
    topics: [
      { title: "Mindset", body: "Treat results as information. When something fails, ask what the attempt taught you and what you would change, then try the changed version.", action: "Write one recent setback and the single thing you would do differently." },
      { title: "Skill development", body: "Pick skills that make your other skills more useful: clear writing, basic numbers, speaking to a room. Practise on real tasks rather than endless courses.", action: "Choose one skill for this quarter and one project that needs it." },
      { title: "Career growth", body: "Keep a record of what you improved, by how much and how you know. It makes reviews, interviews and salary conversations far easier.", action: "Start a document called 'work I'm proud of' and add three entries." },
      { title: "Self-improvement", body: "Change one thing at a time and give it a month. You'll know what worked, and you'll still be doing it.", action: "Name the one change that would make the others easier." },
    ],
    resource: "productivity-tracker",
  },
  {
    slug: "digital-skills",
    title: "Digital Skills",
    art: "digital",
    summary: "The practical tools that modern work runs on.",
    intro: "You don't need to be technical to be good with technology. A handful of tools, learned properly, covers most of modern work.",
    topics: [
      { title: "Technology", body: "Understand what a tool is doing, not only which button to press. The knowledge carries over when the interface changes.", action: "Learn five keyboard shortcuts in the app you use most." },
      { title: "Online tools", body: "Spreadsheets, shared documents, forms and automations handle more than most people ask of them. Go deeper in one before adding another.", action: "Turn one messy list into a spreadsheet with filters." },
      { title: "Digital entrepreneurship", body: "A page, a payment link and a way to reply are enough to begin. Add systems when the work asks for them.", action: "Sketch the simplest page that could sell one thing." },
      { title: "Practical skills", body: "Data cleaning, dashboards, clear slides and simple design are useful in nearly every job, and all of them can be practised for free.", action: "Rebuild one report you already make so it takes half the time." },
    ],
    resource: "ai-tools-guide",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
