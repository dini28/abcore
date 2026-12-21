import { Globe, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { Newsletter } from "@/components/layout/Newsletter";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/SocialIcons";
import { LEGAL_LINKS, SITE } from "@/lib/utils";
import "./Footer.css";

const company = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact us" },
];

const solutionsLinks = [
  { href: "/solutions#cloud", label: "Cloud platform" },
  { href: "/solutions#ai", label: "AI & machine learning" },
  { href: "/solutions#security", label: "Cybersecurity" },
  { href: "/solutions#software", label: "Custom software" },
];

const resources = [
  { href: "/#why-us", label: "Why AB core" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/#faq", label: "FAQ" },
];

const social = [
  { href: "/", label: "Website", external: false, Icon: Globe },
  { href: SITE.social.linkedin, label: "LinkedIn", external: true, Icon: LinkedinIcon },
  { href: SITE.social.twitter, label: "Twitter", external: true, Icon: TwitterIcon },
  { href: SITE.social.github, label: "GitHub", external: true, Icon: GithubIcon },
] as const;

function Logo() {
  return (
    <Link className="logo-link" href="/" aria-label={`${SITE.name}, home`}>
      <svg viewBox="0 0 270 270" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
        <g strokeWidth="1.5">
          <circle cx="135" cy="135" r="112" />
          <circle cx="135" cy="135" r="70" strokeWidth="1.25" />
          <circle cx="135" cy="135" r="25" />
        </g>
        <path d="M10 135H260M135 10V260" strokeWidth="0.75" opacity="0.5" />
        <circle cx="135" cy="135" r="117" pathLength="72" strokeWidth="10" strokeDasharray="0.1 0.9" strokeDashoffset="0.05" />
        <circle cx="135" cy="135" r="121" pathLength="12" strokeWidth="18" strokeDasharray="0.03 0.97" strokeDashoffset="0.015" />
        <circle cx="135" cy="135" r="3" fill="currentColor" stroke="none" />
      </svg>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="sheet">
        <div className="grid-main">
          <div className="cell cell--tagline">
            <p className="tagline">{SITE.tagline}</p>
          </div>

          <nav className="cell cell--company" aria-label="Company">
            <h2 className="label">Company</h2>
            <ul className="links">
              {company.map((l) => (
                <li key={l.href}>
                  <Link className="ft-link" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="cell cell--product" aria-label="Solutions">
            <h2 className="label">Solutions</h2>
            <ul className="links">
              {solutionsLinks.map((l) => (
                <li key={l.href}>
                  <Link className="ft-link" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="cell cell--resources" aria-label="Resources">
            <h2 className="label">Resources</h2>
            <ul className="links">
              {resources.map((l) => (
                <li key={l.href}>
                  <Link className="ft-link" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="cell cell--logo">
            <Logo />
          </div>

          <div className="cell cell--subscribe">
            <h2 className="label">Subscribe</h2>
            <p className="blurb">Field notes on cloud, AI, and shipping software. Monthly, no noise.</p>
            <Newsletter />
          </div>

          <div className="cell cell--address">
            <h2 className="label">Address</h2>
            <address>
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </address>
            <a
              className="ft-link direction"
              href={`https://maps.google.com/?q=${encodeURIComponent(SITE.address.join(", "))}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin aria-hidden className="size-3.5" />
              Direction
            </a>
          </div>

          <div className="split">
            <div className="cell">
              <h2 className="label">New business</h2>
              <a className="ft-link" href={`mailto:${SITE.email}`}>
                <Mail aria-hidden className="size-3.5" />
                {SITE.email}
              </a>
            </div>
            <div className="cell">
              <h2 className="label">General inquiries</h2>
              <a className="ft-link" href={`mailto:${SITE.email}`}>
                <Mail aria-hidden className="size-3.5" />
                {SITE.email}
              </a>
            </div>
          </div>

          <nav className="cell cell--social" aria-label="Social">
            <h2 className="label">Social</h2>
            <ul className="links links--cols">
              {social.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a className="ft-link" href={l.href} target="_blank" rel="noopener noreferrer">
                      <l.Icon aria-hidden className="size-3.5" />
                      {l.label}
                    </a>
                  ) : (
                    <Link className="ft-link" href={l.href}>
                      <l.Icon aria-hidden className="size-3.5" />
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <FooterWordmark />

        <div className="bottom">
          <p className="copyright">
            ©2026 {SITE.name}. All rights reserved. Concept crafted by&nbsp;<a href="#">Studio North</a>
          </p>
          <nav className="legal" aria-label="Legal">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} className="legal-link" href={l.href}>
                <span className="t">{l.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
