export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin: string;
}

export const team: TeamMember[] = [
  {
    name: "Maya Okonkwo",
    role: "Co-founder & CEO",
    bio: "Former VP Engineering; 18 years scaling cloud platforms and product orgs.",
    photo: "/team/maya-okonkwo.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Daniel Reyes",
    role: "Co-founder & CTO",
    bio: "Distributed systems architect and open-source maintainer across Kubernetes and data platforms.",
    photo: "/team/daniel-reyes.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Priya Raman",
    role: "Chief Security Officer",
    bio: "Led security and compliance programs for two public fintechs.",
    photo: "/team/priya-raman.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Tomás Lindqvist",
    role: "Head of AI",
    bio: "PhD in machine learning; ships production LLM and forecasting systems.",
    photo: "/team/tomas-lindqvist.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Aisha Rahman",
    role: "VP, Client Success",
    bio: "Keeps technical delivery honest, predictable, and owned by your team.",
    photo: "/team/aisha-rahman.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Jonas Weber",
    role: "Head of Product Design",
    bio: "Designs product interfaces and developer portals people actually use.",
    photo: "/team/jonas-weber.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Lena Petrova",
    role: "Director of Cloud",
    bio: "Certified architect across AWS, Azure, and Google Cloud.",
    photo: "/team/lena-petrova.svg",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Marcus Bell",
    role: "CFO",
    bio: "Brings financial discipline to fast-growing technology engagements.",
    photo: "/team/marcus-bell.svg",
    linkedin: "https://www.linkedin.com",
  },
];

export const milestones = [
  {
    year: "2012",
    title: "Founded in San Francisco",
    text: "Two engineers launched AB core as a technology company built on accountable delivery.",
  },
  {
    year: "2015",
    title: "Cloud practice scales",
    text: "Expanded into large-scale migrations and opened our Austin engineering hub.",
  },
  {
    year: "2018",
    title: "SOC 2 Type II certified",
    text: "Made security a product feature, not an afterthought, for every engagement.",
  },
  {
    year: "2021",
    title: "AI practice launched",
    text: "Built a dedicated machine learning team and shipped our first production LLM systems.",
  },
  {
    year: "2023",
    title: "200+ technology projects",
    text: "Reached a 98% client retention rate across 14 countries.",
  },
  {
    year: "2025",
    title: "Platform Studio",
    text: "Introduced reusable cloud and AI accelerators that cut time-to-launch by a third.",
  },
];

export const values = [
  {
    icon: "shield",
    title: "Integrity first",
    text: "We say what we will do, and do what we say — including when a technical risk needs an honest call.",
  },
  {
    icon: "users",
    title: "Engineering partnership",
    text: "We embed as an extension of your technology team, not a vendor behind a ticket queue.",
  },
  {
    icon: "sparkles",
    title: "Technical craft",
    text: "Small details compound. We sweat architecture, observability, accessibility, and documentation.",
  },
  {
    icon: "leaf",
    title: "Efficient systems",
    text: "Well-designed platforms cost less to run and use less energy. We build for both.",
  },
] as const;
