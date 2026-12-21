export type SolutionIcon = "cloud" | "brain" | "shield" | "code";

export interface Solution {
  id: string;
  icon: SolutionIcon;
  name: string;
  short: string;
  description: string;
  features: string[];
  benefits: string[];
  useCases: string[];
}

export const solutions: Solution[] = [
  {
    id: "cloud",
    icon: "cloud",
    name: "Cloud Platform Engineering",
    short: "Resilient, cost-aware infrastructure on AWS, Azure, and GCP.",
    description:
      "AB core designs, migrates, and operates cloud platforms that scale with demand and stay within budget. Infrastructure is defined as code, observable from day one, and ready for audit.",
    features: [
      "Landing zones and multi-account architecture",
      "Kubernetes and serverless platforms",
      "CI/CD pipelines with automated rollbacks",
      "FinOps dashboards and cost guardrails",
    ],
    benefits: [
      "Typically 30–40% lower cloud spend after optimization",
      "Deploy to production multiple times per day",
      "99.99% availability targets backed by an SLA",
    ],
    useCases: [
      "Lift-and-shift to re-architecture migrations",
      "Multi-region disaster recovery",
      "Internal developer platforms",
    ],
  },
  {
    id: "ai",
    icon: "brain",
    name: "AI & Machine Learning",
    short: "Production-grade AI that solves a measurable business problem.",
    description:
      "From forecasting models to LLM-powered assistants, AB core ships AI systems that are evaluated, monitored, and governed — not demos that stall in a notebook.",
    features: [
      "Retrieval-augmented generation over private data",
      "Demand forecasting and anomaly detection",
      "MLOps: feature stores, registries, drift monitoring",
      "Evaluation harnesses and human-in-the-loop review",
    ],
    benefits: [
      "Clear success metrics agreed before build starts",
      "Models that stay accurate as your data changes",
      "Data stays inside your own cloud boundary",
    ],
    useCases: [
      "Customer support copilots",
      "Document intelligence and extraction",
      "Predictive maintenance",
    ],
  },
  {
    id: "security",
    icon: "shield",
    name: "Cybersecurity",
    short: "Continuous protection, compliance, and incident readiness.",
    description:
      "Our security engineers embed with your team to harden systems, automate compliance evidence, and respond quickly when something goes wrong.",
    features: [
      "Zero-trust architecture and identity management",
      "SOC 2, ISO 27001, and HIPAA readiness",
      "24/7 monitoring and managed detection",
      "Penetration testing and secure code review",
    ],
    benefits: [
      "Audit-ready in weeks instead of quarters",
      "Mean time to detect measured in minutes",
      "Security that does not slow engineering down",
    ],
    useCases: [
      "First SOC 2 report for a SaaS company",
      "Ransomware readiness exercises",
      "Securing a cloud migration",
    ],
  },
  {
    id: "software",
    icon: "code",
    name: "Custom Software",
    short: "Web and mobile products built by senior, product-minded engineers.",
    description:
      "We build the software your business depends on — customer portals, internal tools, and integrations — with clean architecture, thorough testing, and a handover your team can own.",
    features: [
      "Product discovery and rapid prototyping",
      "Web, mobile, and API development",
      "Legacy modernization without big-bang rewrites",
      "Automated testing and documentation as standard",
    ],
    benefits: [
      "First usable release in 8–12 weeks",
      "Fixed-scope or dedicated-team engagement models",
      "Full code ownership and clean handover",
    ],
    useCases: [
      "Customer self-service portals",
      "ERP and CRM integrations",
      "Replacing spreadsheet-driven operations",
    ],
  },
];

export const industries = [
  "Financial Services",
  "Healthcare",
  "Retail & E-commerce",
  "Logistics",
  "Manufacturing",
  "Education",
  "Energy",
  "Public Sector",
] as const;

export const processSteps = [
  {
    title: "Discover",
    text: "Architecture workshops and stakeholder interviews to define goals, constraints, and success metrics.",
  },
  {
    title: "Design",
    text: "Reference architectures, prototypes, and a delivery plan you can review before production code.",
  },
  {
    title: "Build",
    text: "Two-week sprints with demos, automated testing, and transparent progress reporting.",
  },
  {
    title: "Launch",
    text: "Staged rollout, observability, and runbooks so go-live is uneventful.",
  },
  {
    title: "Evolve",
    text: "Ongoing support, optimization, and roadmap planning as your technology needs grow.",
  },
] as const;

export const techStack = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Kubernetes",
  "Terraform",
  "PostgreSQL",
  "TypeScript",
  "Python",
  "PyTorch",
  "Snowflake",
  "Okta",
  "Datadog",
] as const;

export const partners = [
  "AWS Advanced Partner",
  "Microsoft Solutions Partner",
  "Google Cloud Partner",
  "HashiCorp Partner",
] as const;
