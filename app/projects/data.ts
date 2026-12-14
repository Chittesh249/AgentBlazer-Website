// NOTE: sample projects — replace titles/descriptions with real builds.
// Page structure scales to any number of projects (featured + archive grid).

export type Project = {
  slug: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  highlights: string[];
  buildSteps: string[];
  accent: string;
  accentText: string;
};

export const projects: Project[] = [
  {
    slug: "project-one",
    category: "AGENTFORCE",
    title: "Project One",
    accent: "#8FB8EE",
    accentText: "#141B2A",
    description:
      "A collaborative build exploring AI agents, automation and the Salesforce ecosystem.",
    tags: ["AGENTFORCE", "AI", "SALESFORCE"],
    highlights: [
      "Explores AI agents and automation in the Salesforce ecosystem.",
      "Built collaboratively as a student build project.",
      "Connects an agent idea to a working Salesforce experience.",
    ],
    buildSteps: [
      "Scoped an agent workflow around a repetitive student task.",
      "Built the Salesforce automation with the team during club sessions.",
      "Tested the agent with members and iterated on its responses.",
    ],
  },
  {
    slug: "project-two",
    category: "AI",
    title: "Project Two",
    accent: "#C9A96A",
    accentText: "#141B2A",
    description:
      "An experimental project built during a Salesforce Campus Club Build Session.",
    tags: ["AI", "BUILD"],
    highlights: [
      "Built experimentally during a Salesforce Campus Club Build Session.",
      "Made as a space to try ideas, learn and iterate.",
      "Gives members something real to show for the session.",
    ],
    buildSteps: [
      "Picked an idea to experiment with during the Build Session.",
      "Prototyped quickly in small team iterations.",
      "Demoed the result and collected feedback from members.",
    ],
  },
  {
    slug: "project-three",
    category: "WEB",
    title: "Project Three",
    accent: "#1E4E9C",
    accentText: "#FFFFFF",
    description:
      "A student-built solution turning an idea into a working digital experience.",
    tags: ["WEB", "DEVELOPMENT"],
    highlights: [
      "Started as an idea and became a working digital experience.",
      "Built by students as a complete solution.",
      "Shows an idea carried through to something usable.",
    ],
    buildSteps: [
      "Defined the experience students needed around the idea.",
      "Designed and built the working digital experience end to end.",
      "Shipped a usable version members can actually use.",
    ],
  },
  {
    slug: "project-four",
    category: "AI",
    title: "Project Four",
    accent: "#4A90D9",
    accentText: "#FFFFFF",
    description:
      "A student experiment applying AI tools to a campus problem, built end to end by the team.",
    tags: ["AI", "BUILD"],
    highlights: [
      "Started from a real campus problem statement.",
      "Iterated with feedback from club members.",
      "Demoed live at a community meetup.",
    ],
    buildSteps: [
      "Framed a real campus problem the team could tackle.",
      "Built an AI-powered solution end to end as a team.",
      "Demoed it live and refined it with member feedback.",
    ],
  },
  {
    slug: "project-five",
    category: "AGENTFORCE",
    title: "Project Five",
    accent: "#8FB8EE",
    accentText: "#141B2A",
    description:
      "An automation-focused build exploring how agents can handle repetitive student workflows.",
    tags: ["AGENTFORCE", "AUTOMATION"],
    highlights: [
      "Maps a repetitive workflow into an agent task.",
      "Built around Salesforce automation tools.",
      "Presented as a working demo for members.",
    ],
    buildSteps: [
      "Mapped a repetitive student workflow step by step.",
      "Turned the workflow into an agent task in Salesforce.",
      "Presented a working demo for members to try.",
    ],
  },
  {
    slug: "project-six",
    category: "WEB",
    title: "Project Six",
    accent: "#C9A96A",
    accentText: "#141B2A",
    description:
      "A web experience designed and built by students as a complete, usable product.",
    tags: ["WEB", "DEVELOPMENT"],
    highlights: [
      "Designed and built from scratch by students.",
      "Focus on a clean, usable experience.",
      "Shipped as a working product members can use.",
    ],
    buildSteps: [
      "Designed the web experience from a blank page.",
      "Built it collaboratively as a complete product.",
      "Released a working version members can use today.",
    ],
  },
];
