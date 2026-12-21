const studio = "IRL Labs is a New York City research and technology studio for";
const audience = "mission-driven founders and small teams.";
const approach =
  "We design and build software with you, deciding together where AI can save time and where people need the final say.";

export const company = {
  name: "IRL Labs",
  legal: "IRL Labs, LLC",
  positioningLead: "Complex problems.",
  positioningTail: "Thoughtful technology",
  studio,
  audience,
  approach,
  intro: [studio, audience, approach].join(" "),
  hybrid:
    "IRL stands for “in real life.” We judge a tool by what it helps people do once they put it down.",
  primaryCta: "Discuss a project",
  secondaryCta: "Explore the lab",
};

export const framework = {
  name: "Agentic Organization Framework",
  headline: "What should we",
  emphasis: "build first?",
  summary:
    "We start with a decision your customer needs to make. Together we sketch a solution, test it with users and break the work into milestones. We can lead product development alongside your engineers or build it ourselves.",
  href: "https://github.com/irl-labs-us/agentic-org-framework",
};

export const featured = [
  {
    id: "rolewise",
    name: "RoleWise",
    status: "Public beta",
    tagline: "Is this job worth applying for?",
    description:
      "A job title tells you very little about how you’d spend your day. RoleWise starts with what you want from your next role and compares it with the work in each posting. If you decide to apply, it helps you draw on your own experience for the application and interview.",
    links: [{ label: "role-wise.com", href: "https://role-wise.com/" }],
  },
  {
    id: "irl",
    name: "IRL with Friends",
    status: null,
    tagline: "An app to get you off the apps.",
    description:
      "It’s easy to say “let’s get together” and spend the next week trading messages about where to go. IRL with Friends is a free app for finding nearby events and making plans with the people you want to see.",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/irl-with-friends/id6757364077",
      },
      { label: "irlwithfriends.com", href: "https://irlwithfriends.com" },
    ],
  },
] as const;

export const siteSelector = {
  id: "site-selector",
  name: "Site Selector",
  status: "Prototype in testing",
  caption:
    "A friend needs a new location for his business. He’s testing a map I built to help him decide which Brooklyn blocks to visit first.",
  tagline: "Where should a small business open next?",
  description:
    "One block has more foot traffic. Another has fewer competitors. Site Selector lets a small business owner adjust how much each factor matters and see how the shortlist changes. A Brooklyn business owner is testing the prototype as he looks for a new location.",
  href: "https://github.com/irl-labs-us/site-selector/tree/staging",
} as const;

export type ProjectId =
  (typeof featured)[number]["id"] | typeof siteSelector.id;

export const services = [
  {
    name: "Product strategy and development",
    summary:
      "Founders can start with a sketch or a working demo. We help you decide which features to keep, test what’s missing and turn the design into a release plan your engineers can use.",
    evidence: featured.map((project) => ({
      label: project.name,
      href: `#${project.id}`,
    })),
  },
  {
    name: "Data and mapping",
    summary:
      "When you’re deciding where to open a store or whom a service reaches, we bring records from different sources together, check for gaps and build maps your team can use.",
    evidence: [{ label: siteSelector.name, href: `#${siteSelector.id}` }],
  },
  {
    name: "Team design and AI",
    summary:
      "We map out who does the work and who makes each decision. Then we test where an AI agent could help, like flagging unusual records for an analyst to investigate.",
    evidence: [{ label: framework.name, href: "#method" }],
  },
];

export const founderIntro =
  "I’m Angela Orthmeyer. I served in the Peace Corps in Panama and did environmental research with NOAA. At RapidSOS, I built geospatial infrastructure to help route emergency data to the right 911 center.";

export const founder = [
  "I first sketched the idea for IRL with Friends with a pencil and paper. The mission was lofty: to foster authentic connections, in real life, by thoughtfully matching people to places, venues and events based on shared values, behaviors and purpose, while prioritizing privacy, trust, safety and the joy of social discovery.",
  "The unofficial pitch was “an app to get you off the apps.”",
  "That philosophy continues to shape my work at IRL Labs. I'm interested in how we can use technology to enhance human ingenuity, strengthen our relationships and help us make more informed decisions about our businesses and our lives.",
  "I'm particularly interested in the relationship between humans and technology. What should we automate? What should we preserve? And how can we build technology that gives us more time and space to be human?",
];
export const email = "hello@irllabs.studio";
export const mapSource = "https://data.cityofnewyork.us/d/wmsu-5muw";
