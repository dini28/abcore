/**
 * Legal page copy. Everything here is PLACEHOLDER text: generic, jurisdiction-neutral,
 * and written only to show the layout. Have counsel review and replace it before launch.
 */

export const LEGAL_PLACEHOLDER_NOTE = "[PLACEHOLDER - have counsel review]";

export type LegalSection = {
  id: string;
  title: string;
  body: readonly string[];
};

export type LegalDoc = {
  slug: "privacy" | "terms" | "cookies";
  eyebrow: string;
  title: string;
  summary: string;
  /** Left as a token on purpose; set a real date once counsel signs off. */
  updated: string;
  sections: readonly LegalSection[];
};

export const privacyPolicy: LegalDoc = {
  slug: "privacy",
  eyebrow: "Legal / Privacy",
  title: "Privacy Policy",
  summary:
    "How AB core collects, uses, and protects the information you share through this website.",
  updated: "[DATE]",
  sections: [
    {
      id: "scope",
      title: "Scope",
      body: [
        "This policy describes the personal information AB core handles when you visit this website, send us an enquiry, or subscribe to our newsletter.",
        "It does not cover third-party websites that we link to. Review their policies separately.",
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      body: [
        "Information you give us: your name, work email, company, phone number, and the message you send through the contact form, plus the email address you enter in the newsletter form.",
        "Information collected automatically: basic technical data such as browser type, device type, pages viewed, and approximate region, as described in the Cookie Policy.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      body: [
        "To reply to enquiries and scope potential engagements.",
        "To send the newsletter to people who asked for it. Every message includes a way to unsubscribe.",
        "To keep the website secure, understand how it is used, and improve it.",
      ],
    },
    {
      id: "sharing",
      title: "Sharing",
      body: [
        "We use service providers to run the website and deliver email. They may process your information on our behalf and only for those purposes.",
        "We do not sell your personal information.",
      ],
    },
    {
      id: "retention",
      title: "Retention",
      body: [
        "We keep enquiry records for as long as needed to respond and manage the relationship, and newsletter subscriptions until you unsubscribe. [Retention periods to be confirmed.]",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: [
        "You can ask us to access, correct, or delete the personal information we hold about you, or unsubscribe from the newsletter at any time, by emailing the address in the contact section below.",
        "[Describe any additional rights that apply to your audience, as advised by counsel.]",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "We use reasonable technical and organisational measures to protect information. No method of transmission or storage is completely secure.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The date at the top of this page shows when it last changed.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: ["Questions about this policy can be sent to the privacy contact listed on the Contact page."],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  slug: "terms",
  eyebrow: "Legal / Terms",
  title: "Terms & Conditions",
  summary: "The rules for using this website. Client engagements are governed by a separate written agreement.",
  updated: "[DATE]",
  sections: [
    {
      id: "acceptance",
      title: "Acceptance",
      body: [
        "By using this website you agree to these terms. If you do not agree, please do not use it.",
      ],
    },
    {
      id: "website-content",
      title: "Website content",
      body: [
        "The content on this website is provided for general information. It is not a proposal, quote, or professional advice, and it may change without notice.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      body: [
        "The website, its design, text, and graphics belong to AB core or its licensors. You may view and share pages for personal or internal business use, but you may not copy or reuse them commercially without written permission.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: [
        "Do not interfere with the website's operation, attempt to gain unauthorised access, or submit unlawful, harmful, or misleading content through our forms.",
      ],
    },
    {
      id: "engagements",
      title: "Client engagements",
      body: [
        "Any services we provide are governed by a separate written agreement. If that agreement conflicts with these terms, the written agreement applies.",
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers and liability",
      body: [
        "The website is provided as is. To the extent permitted by applicable law, AB core is not liable for losses arising from your use of it.",
        "[Counsel to confirm the wording and limits of this section.]",
      ],
    },
    {
      id: "governing-law",
      title: "Governing law",
      body: ["[Governing law and venue to be completed by counsel.]"],
    },
    {
      id: "changes",
      title: "Changes",
      body: ["We may update these terms from time to time. Continued use of the website means you accept the updated terms."],
    },
  ],
};

export const cookiePolicy: LegalDoc = {
  slug: "cookies",
  eyebrow: "Legal / Cookies",
  title: "Cookie Policy",
  summary: "What cookies and similar technologies this website uses, and how you can control them.",
  updated: "[DATE]",
  sections: [
    {
      id: "what-are-cookies",
      title: "What cookies are",
      body: [
        "Cookies are small text files stored on your device by your browser. Similar technologies, such as local storage, work in comparable ways.",
      ],
    },
    {
      id: "how-we-use-them",
      title: "How we use them",
      body: [
        "Essential: needed for the website to load and stay secure.",
        "Analytics: help us understand which pages are used. [List the analytics provider and what it stores, or remove this line if none is used.]",
        "Functional: remember simple preferences. [Confirm whether any are set.]",
      ],
    },
    {
      id: "third-parties",
      title: "Third parties",
      body: [
        "Some features may load content from third-party services, which can set their own cookies. [List the services actually in use.]",
      ],
    },
    {
      id: "managing-cookies",
      title: "Managing cookies",
      body: [
        "Most browsers let you block or delete cookies in their settings. Blocking essential cookies may stop parts of the website from working.",
        "[Describe the consent mechanism, if one is required for your audience, as advised by counsel.]",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: ["We may update this policy from time to time. The date at the top of this page shows when it last changed."],
    },
  ],
};

export const LEGAL_DOCS = [privacyPolicy, termsOfUse, cookiePolicy] as const;
