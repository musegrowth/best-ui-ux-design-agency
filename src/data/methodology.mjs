// Our methodology: everything the methodology page says about how agencies
// are researched, verified, scored and kept up to date. Shared with the
// digital-product-design-agencies directory, so keep the two in step.

export const methodologyUpdated = "December 2026";

// Points each pillar carries out of 100. Equal weights, so the total is the
// average of the four scores.
export const POINTS_PER_PILLAR = 25;

export const pillars = [
  {
    name: "Design taste",
    question: "Is the shipped work well crafted, and right for the people who use it?",
    summary: "We look at live products and finished case studies, not shots. Craft only scores when it serves the product's users.",
    checks: [
      "Visual hierarchy, layout and typography",
      "Interaction and motion quality",
      "Consistency across screens and a working design system",
      "Accessibility basics: contrast, type size, focus states",
      "Range across products, platforms and industries",
    ],
    evidence: ["Live products", "App store listings", "Published case studies", "Awwwards", "Dribbble", "Behance"],
    excluded: ["Concept work and unsolicited redesigns", "Mockups for products that never shipped"],
  },
  {
    name: "Process",
    question: "Can the agency show how it got from the problem to the solution?",
    summary: "Good process is visible in the work. We score what case studies and references show, not what a process diagram promises.",
    checks: [
      "A clearly stated problem and constraints",
      "Named research methods and how many users took part",
      "Reasoning behind the main design decisions",
      "Testing and iteration before launch",
      "Developer handoff and build support",
    ],
    evidence: ["Case studies that show the process", "Published method pages", "Client reference calls"],
    excluded: ["Generic process diagrams with no project behind them", "Research the agency cannot name or describe"],
  },
  {
    name: "Results",
    question: "Is there independent proof that the work worked for clients?",
    summary: "The strongest signal is evidence someone other than the agency published. Third-party ratings and measured outcomes carry the most weight.",
    checks: [
      "Rating and review volume on Clutch and similar platforms",
      "Case studies with measured outcomes",
      "Named clients that can be confirmed",
      "Awards and press from independent publications",
      "Two client references confirmed by phone",
    ],
    evidence: ["Clutch", "Client references", "Named case studies", "Awards juries", "Independent press"],
    excluded: ["Logo walls with no case study behind them", "Anonymous testimonials", "Awards that are paid for or entered without a jury"],
  },
  {
    name: "Team depth",
    question: "Can the team staff a project well, from kickoff to launch?",
    summary: "We check that the people who pitch are the people who deliver, and that the team covers every discipline a project needs.",
    checks: [
      "Senior designers named, with their roles",
      "Disciplines in house: research, UX, UI, motion, front-end",
      "Team size confirmed against LinkedIn",
      "Years of continuous trading",
      "How much work is subcontracted",
    ],
    evidence: ["LinkedIn", "The agency's team page", "Company registration", "Reference calls"],
    excluded: ["Headcount that LinkedIn does not support", "Freelancer networks presented as staff"],
  },
];

// From first look to published ranking.
export const process = [
  { title: "Research", text: "An agency enters review when it applies or when our editors find it through public sources such as Clutch, LinkedIn and design award sites. Every candidate is researched by a person, never imported from a database." },
  { title: "Verify", text: "Company registration, named clients and case-study authorship are checked against primary sources. At least two client references are contacted directly." },
  { title: "Score", text: "Each pillar is scored out of 10 from yes or no checks and small tiers, so two editors looking at the same evidence reach the same number." },
  { title: "Publish and recheck", text: "The agency is placed in each discipline it qualifies for. Scores are recalculated monthly, and every listing is re-verified every 90 days." },
];

// What each discipline adds to the same four pillars, keyed by discipline
// slug. Weights never change.
export const specialisms = {
  "product-design": "Research depth, design systems and how cleanly work hands off to engineering.",
  "website-design": "Conversion results, site speed, and redesigns that kept search rankings intact.",
  "mobile-app-design": "iOS and Android conventions, app store ratings of shipped apps, and onboarding flows.",
  "design-systems": "Systems still in use after handover, how tokens map to code, and the quality of the documentation.",
  branding: "Identity systems used across product, web and marketing, not one-off logos.",
};

export const commitments = [
  { title: "Rankings are not for sale", text: "No agency can pay for a higher position, a place on a list or a badge. Listing is free, and there are no sponsored slots." },
  { title: "Same rubric for everyone", text: "Weights never change by agency, discipline or relationship. Every score can be traced back to the checks on this page." },
  { title: "Connections are disclosed", text: "If a ranked agency is connected to the people who run this directory, the connection is stated on its profile. It is scored on the same rubric with no adjustment." },
];

export const methodologyFaqs = [
  { q: "Can an agency pay to be listed or to rank higher?", a: "No. Listing is free, there are no sponsored positions, and no check on this page can be unlocked by payment or a commercial relationship." },
  { q: "Why are the four pillars weighted equally?", a: "Each one answers a different question anyone hiring an agency needs answered, and a weak score on any of them is a real risk on a project. Equal weights also mean the total is simply the average of the four scores, which anyone can check." },
  { q: "How does an agency get included?", a: "Agencies can apply through the contact page, and our editors also research agencies from public sources. Either way, the agency passes the same verification before it is scored." },
  { q: "An agency's ranking looks wrong. What can I do?", a: "Send us the evidence through the contact page. Agencies can ask for their own score breakdown, and corrections are applied within 48 hours of verification." },
  { q: "Why is an agency I know not ranked?", a: "Either it has not been reviewed yet, it did not score highly enough, or we could not verify enough of its evidence. You can suggest it through the contact page." },
  { q: "Does a high ranking mean an agency is right for my project?", a: "No. A ranking measures how strong an agency's evidence is, not fit. Working style, price and availability vary from project to project, so read each entry's trade-off and ask the questions on the home page." },
  { q: "How often do rankings change?", a: "Scores are recalculated monthly and listings are re-verified every 90 days, so positions can move when new evidence comes in. An agency that fails re-verification is flagged, then removed if the issue is not fixed within 30 days." },
];
