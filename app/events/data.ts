export type LatestEvent = {
  category: string;
  title: string;
  accent: string;
  accentText: string;
  description: string;
  format: string;
  who: string;
  highlights: string[];
};

export type PastEvent = {
  slug: string;
  type: string;
  title: string;
  when: string;
  accent: string;
  accentText: string;
  description: string;
  highlights: string[];
};

export const latestEvents: LatestEvent[] = [
  {
    category: "WORKSHOP",
    title: "Agentforce Workshop",
    accent: "#8FB8EE",
    accentText: "#141B2A",
    description:
      "Hands-on sessions exploring Salesforce, Agentforce and AI-powered development.",
    format: "Hands-on workshop",
    who: "Students exploring AI-powered Salesforce development",
    highlights: [
      "Build autonomous agents with Agentforce",
      "Explore AI-powered development workflows",
      "Deploy intelligent Salesforce solutions",
    ],
  },
  {
    category: "BUILD",
    title: "Build Sessions",
    accent: "#C9A96A",
    accentText: "#FFFFFF",
    description:
      "Turn ideas into working projects through experimentation and collaboration.",
    format: "Collaborative build sessions",
    who: "Builders turning ideas into working prototypes",
    highlights: [
      "Rapid prototyping with peer feedback",
      "Experiment with new tools and frameworks",
      "Ship working projects in focused sprints",
    ],
  },
  {
    category: "COMMUNITY",
    title: "Community Meetups",
    accent: "#0B5CAB",
    accentText: "#FFFFFF",
    description:
      "Learn together, exchange ideas and meet people building with technology.",
    format: "Community gatherings",
    who: "Anyone learning and building with technology",
    highlights: [
      "Knowledge sharing across skill levels",
      "Connect with peers and mentors",
      "Discover opportunities and collaborations",
    ],
  },
  {
    category: "COMPETE",
    title: "Hackathons",
    accent: "#4A90D9",
    accentText: "#FFFFFF",
    description:
      "Team up, solve challenges and turn ambitious ideas into working prototypes.",
    format: "Team hackathon",
    who: "Teams solving challenges with ambitious prototypes",
    highlights: [
      "Form teams around real-world problems",
      "Build functional prototypes under time pressure",
      "Present solutions for feedback and prizes",
    ],
  },
];

// Past conducted events (sample records — replace with the club's real
// archive: titles, dates, descriptions). Structure scales to any count.
export const pastEvents: PastEvent[] = [
  {
    slug: "getting-started-with-agentforce",
    type: "WORKSHOP",
    title: "Getting Started with Agentforce",
    when: "2025",
    accent: "#8FB8EE",
    accentText: "#141B2A",
    description: "An introductory hands-on session on building your first agent.",
    highlights: ["First agent built live, step by step", "Q&A with senior members"],
  },
  {
    slug: "agentforce-deep-dive",
    type: "WORKSHOP",
    title: "Agentforce Deep Dive",
    when: "2025",
    accent: "#8FB8EE",
    accentText: "#141B2A",
    description: "A deeper workshop on automation patterns and agent workflows.",
    highlights: ["Live automation walkthroughs", "Hands-on lab time"],
  },
  {
    slug: "spring-build-sprint",
    type: "BUILD",
    title: "Spring Build Sprint",
    when: "2025",
    accent: "#C9A96A",
    accentText: "#141B2A",
    description: "A focused sprint turning rough ideas into working prototypes.",
    highlights: ["Teams formed on the day", "Demos at close"],
  },
  {
    slug: "weekend-prototype-jam",
    type: "BUILD",
    title: "Weekend Prototype Jam",
    when: "2025",
    accent: "#C9A96A",
    accentText: "#141B2A",
    description: "A weekend of experimenting, building and iterating together.",
    highlights: ["Rapid prototyping rounds", "Peer feedback circles"],
  },
  {
    slug: "semester-kickoff-meetup",
    type: "COMMUNITY",
    title: "Semester Kickoff Meetup",
    when: "2025",
    accent: "#0B5CAB",
    accentText: "#FFFFFF",
    description: "The community gathered to meet, share goals and plan the semester.",
    highlights: ["New member introductions", "Semester roadmap reveal"],
  },
  {
    slug: "peer-learning-circle",
    type: "COMMUNITY",
    title: "Peer Learning Circle",
    when: "2025",
    accent: "#0B5CAB",
    accentText: "#FFFFFF",
    description: "Members taught each other what they were learning, in small circles.",
    highlights: ["Lightning talks by members", "Study groups formed"],
  },
  {
    slug: "campus-hackathon-finals",
    type: "COMPETE",
    title: "Campus Hackathon — Finals",
    when: "2025",
    accent: "#4A90D9",
    accentText: "#FFFFFF",
    description: "Finals day: teams presented the prototypes they built under time pressure.",
    highlights: ["Team demos to judges", "Prizes for top prototypes"],
  },
  {
    slug: "ideathon-challenge",
    type: "COMPETE",
    title: "Ideathon Challenge",
    when: "2025",
    accent: "#4A90D9",
    accentText: "#FFFFFF",
    description: "A fast-paced challenge to pitch and shape ideas into proposals.",
    highlights: ["Pitches in ninety seconds", "Winning ideas carried into build sessions"],
  },
];
