export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "AB core migrated 140 services to the cloud with zero unplanned downtime. Our infrastructure bill dropped by a third in the first quarter.",
    name: "Rachel Kim",
    role: "VP Engineering",
    company: "Brightwave Logistics",
  },
  {
    quote:
      "They treated our security audit like their own reputation was on the line. We passed SOC 2 on the first attempt, six weeks ahead of plan.",
    name: "Omar Haddad",
    role: "CTO",
    company: "Fieldstone Health",
  },
  {
    quote:
      "The support copilot they built resolves 62% of tickets without an agent, and the evaluation reports gave our legal team real confidence.",
    name: "Sofia Marchetti",
    role: "Head of AI Operations",
    company: "Corvid Retail",
  },
  {
    quote:
      "Senior engineers, honest estimates, and a clean handover. It is rare to find a technology partner who makes your own team better.",
    name: "James Whitaker",
    role: "Founder",
    company: "Lattice Payments",
  },
];
