// Home page guidance, the review method and the guides.

// "Start from the problem you have": agency slugs per problem.
export const problems = [
  { problem: "You need more design hands, not a new direction", agencies: ["eleken", "cieden"] },
  { problem: "You want one partner from strategy to shipped code", agencies: ["musemind", "phenomenon-studio", "ustwo"] },
  { problem: "Brand, website and product don't look like one company", agencies: ["clay", "ramotion"] },
  { problem: "Your product is dashboards and dense data", agencies: ["fuselab-creative", "eleken"] },
  { problem: "You need a marketing site live this quarter", agencies: ["halo-lab", "musemind"] },
  { problem: "You are a large brand building a flagship product", agencies: ["fantasy", "ustwo"] },
];

// How each agency sells its work; matches `soldAs` in agencies.mjs.
export const soldAs = [
  { key: "capacity", name: "Bought as capacity", text: "Designers join your team by the month or as a dedicated squad. Good when the direction is set and you need more output." },
  { key: "build", name: "Bought as design plus build", text: "One contract covers design and engineering. Fewer handovers, but you are tied to one team's engineers." },
  { key: "project", name: "Bought as a project", text: "A defined scope with a start and an end, design only or design-led. Good for a redesign, a launch or a brand." },
];

export const howToChoose = [
  { title: "If the problem is capacity", text: "You know what to build and your designers can't keep up. Buy embedded designers, not a strategy phase. Ask how fast someone can start and how they handle your design system." },
  { title: "If the product is still unclear", text: "Pay for research and a short discovery first, and keep it separate from the design contract. A studio that skips straight to screens is guessing with your money." },
  { title: "If you have no engineers", text: "Choose an agency that builds, and ask to meet the engineers before signing. Otherwise budget for a development partner and a design QA round." },
  { title: "If the interface is the product", text: "Weight craft over process. Ask for the agency's most complex screen, not its prettiest, and look at how it handles density." },
  { title: "If budget is tight", text: "Narrow the scope rather than picking the cheapest studio. One core flow done well beats a full product done thinly." },
];

export const beforeYouSign = [
  "Who exactly will work on our project, and how much of their week is ours?",
  "Tell us about a project that went badly. What did you change afterwards?",
  "Show us the dullest screen you designed last year: a settings page or an error state.",
  "What do we own at the end, and in what format?",
  "What do you need from us each week for this to go well?",
];

export const failureModes = [
  { title: "The pitch team disappears", text: "Senior people win the work and juniors deliver it. Name the team in the contract." },
  { title: "Beautiful screens nobody can build", text: "Designs that ignore your stack or data turn into months of rework. Get your engineers into reviews from week one." },
  { title: "Research that changes nothing", text: "Interviews happen, a deck is shared, and the design was already decided. Ask how research changed their last project." },
  { title: "The missing states", text: "Happy paths are designed and everything else is left to engineers. List empty, error and loading states in the scope." },
  { title: "No owner after handover", text: "The files arrive and nobody keeps them up to date. Decide who owns the design system before the project ends." },
];

export const homeFaqs = [
  { q: "Should we hire an agency or build an in-house design team?", a: "Hire in-house when design is a permanent, daily need and you can offer designers a career path. Use an agency for a defined push, such as a redesign or a launch, for skills you lack, or while you hire." },
  { q: "How much does a UI/UX design agency cost?", a: "Hourly rates run from about $25 to more than $200 depending on region and seniority. A focused project with a mid-market studio often starts around $10,000; a full product engagement with research and a design system commonly runs $50,000 or more." },
  { q: "How many agencies should we talk to?", a: "Three is usually enough. Brief all three the same way, ask for the same deliverables, and compare their questions as much as their proposals." },
  { q: "How do we judge an agency with few public clients?", a: "Ask for work under NDA in a call, a reference you can phone, and a paid one- or two-week trial on a real problem. A trial tells you more than any portfolio." },
  { q: "Can an agency pay to be listed here?", a: "No. Agencies cannot pay for a place or a position. Each entry is checked against the agency's own site and public profiles, and the trade-off we list is written by us, not by the agency." },
];

export const methodSteps = [
  { title: "Check the agency's own site", text: "Every fact is taken from the agency's own website and public profiles such as Clutch, not from directory listings. Where an agency does not state something, we say so." },
  { title: "Confirm the work is real", text: "We look for shipped products, named clients and case studies that show the process, not only finished visuals." },
  { title: "Write the trade-off", text: "Every agency has something buyers should check. We write it in plain words so you can ask about it on the first call." },
  { title: "Re-check every review cycle", text: "Agencies change: they merge, drop services or grow. The whole list is re-checked at each review date shown on the page." },
];

export const guides = [
  {
    slug: "ui-ux-design-cost",
    title: "How much does a UI/UX design agency cost in 2027?",
    summary: "Hourly rates, project minimums and what actually drives the price.",
    sections: [
      { h: "The short answer", p: ["Most product design agencies charge between $50 and $150 an hour. A focused project with a mid-market studio starts around $10,000, and a full product engagement with research and a design system often runs $50,000 to $150,000.", "Studios in Eastern Europe, South Asia and Latin America often sit at the lower end of that range, while studios in San Francisco, New York and London sit at the top."] },
      { h: "What moves the price", list: ["Research: interviews and testing add two to four weeks", "Number of unique screens and states, not total pages", "A design system with documentation", "Seniority: a principal designer can cost twice a mid-level one", "Whether development is in the same contract"] },
      { h: "Three ways agencies charge", p: ["Fixed price for a defined scope. You know the cost; changes cost extra.", "Time and materials, billed by the hour or day. Flexible, but needs a budget cap.", "Monthly subscription or retainer for embedded designers. Predictable, best for ongoing product work."] },
      { h: "How to get comparable quotes", p: ["Send every agency the same brief with the same list of flows and deliverables. Ask each to price research, design and handover separately, so you can see which quote is cheap because it leaves something out."] },
    ],
  },
  {
    slug: "write-a-design-brief",
    title: "How to write a brief a design agency can price",
    summary: "A one-page brief that gets you accurate proposals in a week.",
    sections: [
      { h: "Why the brief matters", p: ["A vague brief gets padded quotes and generic proposals. A clear one lets agencies price the real work and shows you who understood the problem."] },
      { h: "What to include", list: ["The business problem, in one paragraph, and how you will measure success", "Who uses the product and what they are trying to do", "The flows or pages in scope, listed", "What exists today: designs, design system, research, analytics", "Your stack and who will build the design", "Budget range and the date you need it"] },
      { h: "What to leave out", p: ["Leave out the solution. Describe the problem and let the agencies propose how to solve it: their answers are how you compare them."] },
      { h: "Send it the same way to everyone", p: ["Give each agency the same document, the same deadline and the same chance to ask questions. Share every agency's questions, without names, with all of them."] },
    ],
  },
  {
    slug: "read-a-case-study",
    title: "How to read a design agency's case study",
    summary: "What separates evidence from a gallery of nice screens.",
    sections: [
      { h: "Look for the problem first", p: ["A good case study starts with what was wrong and who it was wrong for. If it opens with the final visuals, it is a gallery, not a case study."] },
      { h: "Signs of real process", list: ["Research that changed a decision, stated plainly", "Options that were rejected, and why", "Work on unglamorous screens such as settings and errors", "A measured result with a number and a timeframe", "A named client contact or a reference you can call"] },
      { h: "Questions to ask on the call", p: ["Ask who on the case study team still works there, what the client changed after launch, and what they would do differently now. The answers tell you more than the slides."] },
    ],
  },
];
