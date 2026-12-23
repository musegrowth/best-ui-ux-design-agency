// One page per discipline, at /<slug>/. An agency appears on a discipline
// page when its `disciplines` list in agencies.mjs includes the slug.

export const disciplines = [
  {
    slug: "product-design",
    name: "Product UI/UX",
    title: "Best product UI/UX design agencies for 2027",
    short: "SaaS platforms, web apps and internal tools: flows, interfaces and the hundred screens nobody puts in a case study.",
    intro:
      "Product design is the work inside the login: onboarding, settings, permissions, tables, empty states and the flows people repeat every day. Every agency below has shipped product UI that someone uses for work, not only marketing pages.",
    askToSee: [
      "A settings or permissions screen, not only the dashboard",
      "Empty, loading and error states for one feature",
      "A bulk action or a table with filters",
      "The design file handed to engineers, with its components and notes",
      "One flow they redesigned, with the metric that moved",
    ],
    faqs: [
      { q: "How long does a product design engagement take?", a: "A focused redesign of one core flow takes four to eight weeks. A new product or a full redesign with research usually takes three to six months, and many teams then keep a designer on a monthly basis." },
      { q: "Should the agency do research, or can we skip it?", a: "If you already have usage data and customer calls, a few days of synthesis is often enough. If the product question is still open, budget two to four weeks of research before any screens, or the redesign repeats today's guesses." },
      { q: "What should we own at the end?", a: "The full design files with every component, the prototype, the research notes and the right to change all of it. Put that in the contract, not in a closing email." },
    ],
  },
  {
    slug: "website-design",
    name: "Website design",
    title: "Best website design agencies for product companies, 2027",
    short: "Marketing sites, launches and redesigns, with or without the build.",
    intro:
      "A product company's website has to explain something complex to a stranger in a few seconds, then hand them to sign-up or sales. These agencies design that site, and most of them can build it too.",
    askToSee: [
      "A site they redesigned, with traffic or conversion before and after",
      "The CMS your marketing team will edit, as they handed it over",
      "A pricing page and a product page, not only the home page",
      "How the site performs on a phone over a slow connection",
    ],
    faqs: [
      { q: "Webflow, WordPress or custom code?", a: "Webflow suits marketing teams who want to edit without engineers. WordPress suits content-heavy sites with many authors. Custom code makes sense only when the site is part of the product. Ask the agency which it builds in most, and pick a partner whose default matches yours." },
      { q: "What does a product website redesign cost?", a: "A focused site of five to ten pages usually starts around $10,000 to $25,000 with a mid-market studio. Large sites with custom illustration, motion and many templates can pass $100,000." },
    ],
  },
  {
    slug: "mobile-app-design",
    name: "Mobile app design",
    title: "Best mobile app design agencies for 2027",
    short: "iOS and Android apps, designed for thumbs, notifications and offline moments.",
    intro:
      "Mobile design lives with tight space, platform rules and people using one hand on a train. These agencies have apps in the App Store and Google Play that real customers use.",
    askToSee: [
      "An app you can download today, not only screenshots",
      "How they handle iOS and Android differences",
      "Onboarding, permission prompts and push notification design",
      "Offline and poor-connection states",
    ],
    faqs: [
      { q: "Should we design iOS and Android separately?", a: "Usually one design system with platform-specific details: navigation, controls and system dialogs follow each platform. Fully separate designs double the work and are rarely worth it." },
      { q: "Do we need the agency to build the app too?", a: "Not always, but an agency that also builds will catch what isn't feasible before you pay for it. If your engineers build it, ask for a design QA round on real devices." },
    ],
  },
  {
    slug: "design-systems",
    name: "Design systems",
    title: "Best design system agencies for 2027",
    short: "Components, tokens and documentation that let your own team ship consistent UI.",
    intro:
      "A design system is only worth paying for if your team still uses it a year later. These agencies list design systems as a core service and show systems in their portfolios, not only one-off UI kits.",
    askToSee: [
      "A system still in use a year after handover",
      "How the design tokens map to code",
      "Their documentation for one component, with its states and rules",
      "How they decided what not to include",
    ],
    faqs: [
      { q: "When is it too early for a design system?", a: "If you have one product and two designers, a well-kept component library is enough. A full system pays off when several teams or products share UI, or when inconsistency is slowing engineers down." },
      { q: "Design system or UI kit?", a: "A UI kit is a set of components. A design system adds the tokens, rules, documentation and the process for changing them. Agencies use both words loosely, so ask to see the documentation." },
    ],
  },
  {
    slug: "branding",
    name: "Branding",
    title: "Best branding agencies for digital products, 2027",
    short: "Identity, logo and visual language that work in the product, not just on a slide.",
    intro:
      "For a digital product, the brand has to survive inside a dense interface as well as on a billboard. These agencies do brand identity alongside product and web design, so the identity is tested where customers actually see it.",
    askToSee: [
      "The brand applied inside a real product screen",
      "The guidelines document they handed over",
      "How the identity works at 16 pixels: favicon and app icon",
      "A rebrand and how the old customers reacted",
    ],
    faqs: [
      { q: "Should we rebrand and redesign the product at the same time?", a: "Only if the product changes enough that customers would notice anyway. Otherwise rebrand first, apply it to the website, and roll it into the product over the next few releases." },
    ],
  },
];

export const disciplineBySlug = Object.fromEntries(disciplines.map((d) => [d.slug, d]));
