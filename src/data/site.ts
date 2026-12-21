export const benefits = [
  {
    id: "cloud",
    title: "Cloud that scales",
    body: "Landing zones, Kubernetes, and FinOps guardrails so your platform stays fast, observable, and within budget.",
  },
  {
    id: "ai",
    title: "AI that ships",
    body: "Production RAG, forecasting, and MLOps with evaluation harnesses — not demos that stall in a notebook.",
  },
  {
    id: "security",
    title: "Security by default",
    body: "Zero-trust architecture, compliance readiness, and continuous monitoring embedded into every engagement.",
  },
] as const;

export const howToSteps = [
  {
    title: "Discover",
    body: "Architecture workshops and stakeholder interviews to define goals, constraints, and success metrics before we write code.",
    deliverables: [
      "Architecture and constraints review",
      "Stakeholder interview notes",
      "Success metrics and risk register",
    ],
    timeframe: "1-2 weeks",
  },
  {
    title: "Design",
    body: "Reference architectures, prototypes, and a delivery plan you can review so scope and risk are clear up front.",
    deliverables: [
      "Reference architecture",
      "Technical or interface prototype",
      "Delivery plan with scope and milestones",
    ],
    timeframe: "2-3 weeks",
  },
  {
    title: "Build",
    body: "Two-week sprints with demos, automated testing, and transparent progress reporting every step of the way.",
    deliverables: [
      "Working increments every two weeks",
      "Automated tests and CI/CD pipeline",
      "Sprint demos and progress reports",
    ],
    timeframe: "6-12 weeks, depending on scope",
  },
  {
    title: "Launch & evolve",
    body: "Staged rollout, observability, and ongoing optimization so go-live is calm and the roadmap keeps moving.",
    deliverables: [
      "Staged rollout plan and runbooks",
      "Observability dashboards and alerts",
      "Optimization backlog and handover",
    ],
    timeframe: "2-4 weeks, then ongoing",
  },
] as const;

export const partners = [
  "Amazon Web Services",
  "Microsoft Azure",
  "Google Cloud",
  "Kubernetes",
  "Terraform",
  "Datadog",
  "Snowflake",
  "Okta",
] as const;
