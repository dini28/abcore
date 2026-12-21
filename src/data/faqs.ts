export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "How quickly can we get started?",
    answer:
      "Most engagements begin within two weeks of signing. We start with a short discovery phase so the plan, scope, and success metrics are agreed before build work begins.",
  },
  {
    question: "Do you work with startups as well as enterprises?",
    answer:
      "Yes. AB core partners with Series A startups through Fortune 500 teams — fixed-scope projects when speed matters, dedicated squads for larger roadmaps.",
  },
  {
    question: "How do you handle security and confidentiality?",
    answer:
      "We are SOC 2 Type II certified, sign NDAs as standard, and work inside your cloud accounts and repositories. Access is least-privilege and fully audited.",
  },
  {
    question: "What does pricing look like?",
    answer:
      "Discovery is a fixed fee. Build work is priced as either a fixed scope or a monthly engineering retainer. You receive a transparent estimate with assumptions listed.",
  },
  {
    question: "Will we own the code and infrastructure?",
    answer:
      "Always. Everything we build lands in your repositories and cloud accounts, with documentation and a handover session for your team.",
  },
];
