import { SITE } from "@/lib/utils";

/**
 * Legal page copy for the public website.
 * Written against the forms, email providers, and cookie consent actually used by this site.
 * Have counsel review before treating these pages as final legal documents.
 */

const email = SITE.email;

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
  updated: string;
  sections: readonly LegalSection[];
};

export const LEGAL_UPDATED = "21 December 2026";

export const privacyPolicy: LegalDoc = {
  slug: "privacy",
  eyebrow: "Legal / Privacy",
  title: "Privacy Policy",
  summary:
    "How AB core collects, uses, and protects the information you share through this website.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "scope",
      title: "Scope",
      body: [
        "This policy describes the personal information AB core handles when you visit this website, send us an enquiry, subscribe to the newsletter, or choose a cookie preference.",
        "It covers this website only. LinkedIn, Twitter, Instagram, and any other third-party site we link to have their own policies.",
      ],
    },
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `AB core is the controller of personal information collected through this website. You can reach us at ${email}.`,
        "Our office address and hours are listed on the Contact page.",
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      body: [
        "Information you give us: your name, work email, company, optional phone number, the service you select, and the message you send through the contact form. Newsletter signup collects the email address you enter.",
        "Information collected automatically: standard technical data that a browser sends when a page loads, such as IP address, browser type, device type, and the pages requested. Hosting and email providers may keep short-lived logs of that traffic to deliver and secure the site.",
        "Cookie preference: a first-party cookie named abcore_cookie_consent stores whether you accepted optional cookies or kept essential cookies only. Details are in the Cookie Policy.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      body: [
        "To reply to enquiries and discuss a possible engagement.",
        "To send the newsletter to people who asked for it. Every message includes a way to unsubscribe.",
        "To remember your cookie choice, keep the website secure, and diagnose faults.",
        "We do not use contact or newsletter details for unrelated marketing.",
      ],
    },
    {
      id: "legal-bases",
      title: "Legal bases",
      body: [
        "We process enquiry data to take steps at your request before a contract, and to pursue our legitimate interest in responding to business messages.",
        "We send the newsletter only with your consent, which you can withdraw by unsubscribing.",
        "We store the cookie preference because it is needed to honour the choice you made on this website.",
      ],
    },
    {
      id: "sharing",
      title: "Sharing",
      body: [
        "We use service providers to run the website, send enquiry email, and manage the newsletter list. Those providers process information on our behalf and only for those purposes.",
        "Enquiry email is delivered through our SMTP provider. Newsletter addresses are stored with Resend when that service is configured.",
        "We may disclose information if the law requires it, or to protect the rights, safety, and security of AB core, our clients, or the public.",
        "We do not sell personal information.",
      ],
    },
    {
      id: "international",
      title: "International processing",
      body: [
        "Our email and hosting providers may process information in countries other than the one you are in. Where that happens, we rely on the provider's contractual and technical safeguards.",
      ],
    },
    {
      id: "retention",
      title: "Retention",
      body: [
        "We keep enquiry records for up to 24 months after the last correspondence, unless a client relationship continues or the law requires a longer period.",
        "Newsletter subscriptions stay on the list until you unsubscribe or ask us to delete the address.",
        "The cookie preference cookie lasts for 12 months, after which the banner asks again.",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: [
        `You can ask us to access, correct, or delete the personal information we hold about you, restrict or object to certain processing, or receive a copy of information you provided, by emailing ${email}.`,
        "You can unsubscribe from the newsletter at any time using the link in a message, or by emailing us.",
        "You can change your cookie choice from Cookie settings in the footer, or from the Cookie Policy page.",
        "Depending on where you live, you may also have the right to lodge a complaint with a data protection authority.",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "We use reasonable technical and organisational measures to protect information, including access limits on mailboxes and encrypted connections where the hosting setup provides them.",
        "No method of transmission or storage is completely secure. Please avoid sending sensitive credentials or confidential client material through the public contact form.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "This website is aimed at business audiences. We do not knowingly collect personal information from children. If you believe a child has sent us information, email us and we will delete it.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The date at the top of this page shows when it last changed. Continued use of the website after an update means you have read the revised policy.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [
        `Questions about this policy, or requests about your personal information, can be sent to ${email}.`,
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  slug: "terms",
  eyebrow: "Legal / Terms",
  title: "Terms & Conditions",
  summary: "The rules for using this website. Client engagements are governed by a separate written agreement.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "acceptance",
      title: "Acceptance",
      body: [
        "By using this website you agree to these terms. If you do not agree, please stop using the site.",
        "These terms apply to the public website. Paid work for a client is covered by a separate written agreement.",
      ],
    },
    {
      id: "the-website",
      title: "The website",
      body: [
        "AB core provides this website so visitors can learn about our cloud, AI, cybersecurity, and software work, read case material, and contact us.",
        "We may change, suspend, or withdraw any part of the website without notice.",
      ],
    },
    {
      id: "website-content",
      title: "Website content",
      body: [
        "The content on this website is provided for general information. It is not a proposal, quote, or professional advice, and it may change without notice.",
        "Case studies, statistics, partner names, and similar material on this site may be illustrative until a client engagement is confirmed in writing.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      body: [
        "The website, its design, text, graphics, and logos belong to AB core or its licensors. You may view and share pages for personal or internal business use.",
        "You may not copy, modify, or reuse the site commercially without written permission, except where the law allows a limited exception.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: [
        "Do not interfere with the website's operation, attempt to gain unauthorised access, scrape the site in a way that degrades service, or submit unlawful, harmful, or misleading content through our forms.",
        "Do not use the contact form or newsletter form to send spam, malware, or unsolicited commercial messages.",
      ],
    },
    {
      id: "forms",
      title: "Forms and communications",
      body: [
        "When you send an enquiry, you confirm that the details are accurate and that you are allowed to share them. We will use them to reply, as described in the Privacy Policy.",
        "Newsletter signup is optional. You can unsubscribe at any time.",
      ],
    },
    {
      id: "engagements",
      title: "Client engagements",
      body: [
        "Any services we provide are governed by a separate written agreement, statement of work, or order form. If that agreement conflicts with these terms, the written agreement applies.",
        "Nothing on this website creates a client relationship, a duty to take on work, or a promise of a particular result.",
      ],
    },
    {
      id: "third-parties",
      title: "Third-party links",
      body: [
        "The website may link to third-party sites, including social profiles. We do not control those sites and are not responsible for their content or practices.",
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers and liability",
      body: [
        "The website is provided as is and as available. To the extent permitted by applicable law, AB core disclaims warranties of merchantability, fitness for a particular purpose, and non-infringement.",
        "To the extent permitted by applicable law, AB core is not liable for indirect, incidental, special, or consequential losses, or for loss of data, profit, or business, arising from your use of the website.",
        "Nothing in these terms limits liability that cannot be limited under applicable law.",
      ],
    },
    {
      id: "indemnity",
      title: "Indemnity",
      body: [
        "You agree to indemnify AB core against claims arising from your misuse of the website or from content you submit in breach of these terms, to the extent permitted by law.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws that apply to AB core at its principal place of business, without regard to conflict-of-law rules.",
        "Courts at that place of business have exclusive jurisdiction, except where mandatory consumer law gives you a right to bring a claim elsewhere.",
      ],
    },
    {
      id: "changes",
      title: "Changes",
      body: [
        "We may update these terms from time to time. The date at the top of this page shows when they last changed. Continued use of the website means you accept the updated terms.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [`Questions about these terms can be sent to ${email}.`],
    },
  ],
};

export const cookiePolicy: LegalDoc = {
  slug: "cookies",
  eyebrow: "Legal / Cookies",
  title: "Cookie Policy",
  summary: "What cookies and similar technologies this website uses, and how you can control them.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "what-are-cookies",
      title: "What cookies are",
      body: [
        "Cookies are small text files stored on your device by your browser. Similar technologies, such as local storage, work in comparable ways.",
        "This website uses cookies that are needed to run the site and to remember the choice you make in the cookie banner.",
      ],
    },
    {
      id: "how-we-use-them",
      title: "How we use them",
      body: [
        "Essential: needed for the website to load, stay secure, and remember your cookie preference. These cookies do not require optional consent.",
        "Optional: analytics or similar cookies that help us understand which pages are used. This website does not currently set optional analytics cookies. If we add them later, they will load only after you choose Accept on the banner.",
        "Functional preferences beyond the cookie choice itself are not stored.",
      ],
    },
    {
      id: "cookies-we-set",
      title: "Cookies we set",
      body: [
        "abcore_cookie_consent: first-party, essential. Stores all or essential, depending on the button you choose. Lasts 12 months. Path is the whole site. SameSite is Lax.",
        "The hosting platform or framework may set short-lived technical cookies required to deliver pages. Those cookies are essential to operating the website.",
      ],
    },
    {
      id: "third-parties",
      title: "Third parties",
      body: [
        "Pages on this website do not currently embed third-party analytics, advertising, or social widgets that set their own cookies.",
        "If you follow a link to LinkedIn, Twitter, Instagram, or another external site, that site may set its own cookies under its own policy.",
        "Contact and newsletter submissions are sent to our servers and then to email providers. That transfer does not rely on advertising cookies.",
      ],
    },
    {
      id: "consent",
      title: "Your consent choice",
      body: [
        "On a first visit, a banner asks you to Accept or to keep Essential only. Your choice is stored in abcore_cookie_consent for 12 months.",
        "Accept records that you allow optional cookies if we introduce them. Essential only records that optional cookies should stay off.",
        "You can change the choice at any time with Cookie settings in the footer, or with the button on this page. Clearing cookies in your browser also resets the banner.",
      ],
    },
    {
      id: "managing-cookies",
      title: "Managing cookies",
      body: [
        "Most browsers let you block or delete cookies in their settings. Blocking essential cookies may stop parts of the website from working, including remembering your consent choice.",
        "Browser controls are separate from the banner. Use both if you want to clear a stored preference and choose again.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The date at the top of this page shows when it last changed. If we start using a new cookie, we will update this page and, where required, ask for consent again.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [`Questions about cookies can be sent to ${email}. See also the Privacy Policy.`],
    },
  ],
};

export const LEGAL_DOCS = [privacyPolicy, termsOfUse, cookiePolicy] as const;
