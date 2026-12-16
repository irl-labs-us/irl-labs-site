// Shared working copy for the IRL Labs, LLC landing page. Every direction reads from here,
// so messaging, project order and links stay identical across options.

export const company = {
  name: "IRL Labs",
  legal: "IRL Labs, LLC",
  positioning: "Complex problems. Thoughtful technology.",
  /** Split for directions that set the headline on two lines. */
  positioningLead: "Complex problems.",
  positioningTail: "Thoughtful technology.",
  intro:
    "IRL Labs is an independent research and technology studio. We study how people use technology, build products of our own and work with teams on questions that span product design, data and the way people work together.",
  hybrid:
    "IRL stands for “in real life.” We judge a tool by what it helps people do once they put it down.",
  labWork: "Questions we’re exploring and products we’ve built.",
  connection:
    "Could IRL with Friends help two people start a conversation, then get out of the way?",
  attention:
    "When does working with an AI agent leave more room for creativity and teamwork? When does checking its work become exhausting?",
  primaryCta: "Discuss a project",
  secondaryCta: "Explore the lab",
  workCta: "Explore our work",
};

/** Why a founder, small business or team would pick IRL Labs. Plain claims we can stand behind. */
export const fit = [
  {
    title: "Founders",
    body: "You have a working demo. We help you decide what to keep, what to test with users and what it will take to launch.",
  },
  {
    title: "Early-stage startups",
    body: "You need product or engineering leadership for a release. We work alongside your team to set priorities and get it out the door.",
  },
  {
    title: "Established small businesses",
    body: "Your team spends hours combining spreadsheets. We build data pipelines and custom tools around the way you work.",
  },
  {
    title: "Mission-driven organizations",
    body: "Your team has limited technical capacity. We help you test where AI agents can ease routine work and where people need to stay involved.",
  },
];

export type ProjectId = "rolewise" | "irl" | "aof" | "site-selector";

export type Project = {
  id: ProjectId;
  name: string;
  kind: string;
  status: string;
  statusTone: "beta" | "shipped" | "open" | "dev";
  tagline: string;
  description: string;
  demonstrates: string;
  links: { label: string; href: string }[];
};

/** Order is agreed: RoleWise, IRL with Friends, Agentic Organization Framework, then Site Selector. */
export const projects: Project[] = [
  {
    id: "rolewise",
    name: "RoleWise",
    kind: "AI job-search product",
    status: "Public beta",
    statusTone: "beta",
    tagline: "A more intentional job search, powered by AI.",
    description:
      "A personalized job-search product that connects career assessment, job discovery, tailored applications and interview preparation in one flow.",
    demonstrates: "Personalized AI workflows and agent orchestration",
    links: [{ label: "role-wise.com", href: "https://role-wise.com/" }],
  },
  {
    id: "irl",
    name: "IRL with Friends",
    kind: "Consumer mobile app",
    status: "On the App Store",
    statusTone: "shipped",
    tagline: "Helping people connect in real life.",
    description:
      "A mobile app that brings friends, plans and local discovery together, so getting together takes less back-and-forth.",
    demonstrates: "Consumer product design and launch delivery",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/irl-with-friends/id6757364077",
      },
      { label: "irlwithfriends.com", href: "https://irlwithfriends.com" },
    ],
  },
  {
    id: "aof",
    name: "Agentic Organization Framework",
    kind: "Open framework and toolkit",
    status: "Open source",
    statusTone: "open",
    tagline: "A practical framework for human-led, agent-assisted work.",
    description:
      "Our open framework and executable toolkit for disciplined, AI-assisted development. It connects strategy, scoped work, budgets, evaluation, human ownership and delivery controls.",
    demonstrates: "Repeatable delivery with evaluation and human oversight",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/irl-labs-us/agentic-org-framework",
      },
    ],
  },
  {
    id: "site-selector",
    name: "Site Selector",
    kind: "Prototype",
    status: "In development",
    statusTone: "dev",
    tagline: "Exploring the next location for a neighborhood business.",
    description:
      "A prototype helping independent Brooklyn coffee-shop owners compare blocks and storefronts, business assumptions, tradeoffs and evidence gaps. Owner testing is pending.",
    demonstrates: "Early-stage discovery, built in the open",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/irl-labs-us/site-selector/tree/staging",
      },
    ],
  },
];

/** The products and prototypes shown as portfolio evidence. The framework has its own section. */
export const portfolio = projects.filter((p) => p.id !== "aof");

/** The Agentic Organization Framework, presented as the shared engine behind all three studio areas. */
export const framework = {
  project: projects.find((p) => p.id === "aof") as Project,
  name: "Agentic Organization Framework",
  short: "AOF",
  headline: "One open method behind everything we do.",
  summary:
    "Our open Agentic Organization Framework helps teams decide which tasks to give an AI agent, what information it can use and who has the final say.",
  beyondSoftware:
    "For a data team, that might mean having an agent flag unusual records while an analyst investigates what happened. For a creative team, it might mean leaving the first round of ideas entirely to people.",
  aiNote:
    "We start by asking what people want to keep doing together. Then we decide what to automate, what to keep private and when to pause for human judgment.",
  statusNote:
    "Public on GitHub and evolving as we use it. It is our working method, not a packaged product.",
  href: "https://github.com/irl-labs-us/agentic-org-framework",
  stages: [
    {
      id: "strategy",
      name: "Strategy",
      body: "Every piece of work traces back to a goal agreed with you, so effort goes where it matters.",
    },
    {
      id: "missions",
      name: "Bounded missions",
      body: "Work is split into missions with explicit scope, budget and time limits before anything starts.",
    },
    {
      id: "evals",
      name: "Evaluations",
      body: "We define what good looks like up front and check every output against it, whoever or whatever produced it.",
    },
    {
      id: "review",
      name: "Review and testing",
      body: "Code, analysis and workflow changes are reviewed by a person and tested before they are used.",
    },
    {
      id: "ownership",
      name: "Human ownership",
      body: "A named person owns each mission and its result. Agents assist; they never sign off.",
    },
    {
      id: "controls",
      name: "Delivery controls",
      body: "Releases, data changes and access need human approval and leave a record you can review.",
    },
    {
      id: "handoff",
      name: "Handoff",
      body: "You receive the work, its documentation and the practices behind it, so your team can carry on.",
    },
  ],
};

/** Three kinds of client work, given equal weight. Examples are typical work, never named clients. */
export const services = [
  {
    id: "product",
    name: "Product strategy and development",
    short: "Product",
    summary:
      "Take a prototype or an idea to a reliable product: what to build, for whom, and how it holds up once real people use it.",
    typical: [
      "Product strategy and scoping",
      "UX and visual design",
      "Full-stack engineering",
      "Testing, launch and handoff",
    ],
    evidence: [
      { label: "RoleWise", href: "#rolewise" },
      { label: "IRL with Friends", href: "#irl" },
    ],
  },
  {
    id: "data",
    name: "Data and geospatial",
    short: "Data",
    summary:
      "Make your data dependable and useful: pipelines that run without babysitting, and location data turned into decisions.",
    typical: [
      "Data pipelines",
      "Geospatial analysis and mapping",
      "Data quality checks",
      "Documentation your team can follow",
    ],
    evidence: [{ label: "Site Selector", href: "#site-selector" }],
  },
  {
    id: "agents",
    name: "AI agents in everyday work",
    short: "Teams",
    summary:
      "Help a team bring AI agents into daily work without losing control: clear workflows, roles, human review and handoffs.",
    typical: [
      "Workflow and role design",
      "Human review points",
      "Handoffs between people and agents",
      "Practices teams can reuse",
    ],
    evidence: [{ label: "Agentic Organization Framework", href: "#method" }],
  },
];

export const founder = [
  "I first sketched the idea for IRL with Friends with a pencil and paper. The mission was lofty: to foster authentic connections, in real life, by thoughtfully matching people to places, venues and events based on shared values, behaviors and purpose, while prioritizing privacy, trust, safety and the joy of social discovery.",
  "The unofficial pitch was “an app to get you off the apps.”",
  "That philosophy continues to shape my work at IRL Labs. I'm interested in how we can use technology to enhance human ingenuity, strengthen our relationships and help us make more informed decisions about our businesses and our lives.",
  "I'm particularly interested in the relationship between humans and technology. What should we automate? What should we preserve? And how can we build technology that gives us more time and space to be human?",
];
export const email = "hello@irllabs.studio";
