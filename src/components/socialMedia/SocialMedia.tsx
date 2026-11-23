import React from "react";
import "./SocialMedia.scss";
import {socialMediaLinks} from "../../portfolio";

type SocialLink = {
  key: string;
  label: string;
  className: string;
  icon: string;
  href: string | null;
};

const links: SocialLink[] = [
  {
    key: "github",
    label: "GitHub",
    className: "github",
    icon: "fab fa-github",
    href: socialMediaLinks.github,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    className: "linkedin",
    icon: "fab fa-linkedin-in",
    href: socialMediaLinks.linkedin,
  },
  {
    key: "gmail",
    label: "Email",
    className: "google",
    icon: "fab fa-google",
    href: socialMediaLinks.gmail
      ? `mailto:${socialMediaLinks.gmail}`
      : null,
  },
  {
    key: "twitter",
    label: "Twitter",
    className: "twitter",
    icon: "fab fa-twitter",
    href: socialMediaLinks.twitter,
  },
  {
    key: "stackoverflow",
    label: "Stack Overflow",
    className: "stack-overflow",
    icon: "fab fa-stack-overflow",
    href: socialMediaLinks.stackoverflow,
  },
];

export default function SocialMedia() {
  if (!socialMediaLinks.display) {
    return null;
  }

  return (
    <div className="social-media-div">
      {links.map((link) => {
        if (!link.href) return null;
        const isMail = link.href.startsWith("mailto:");
        return (
          <a
            key={link.key}
            href={link.href}
            className={`icon-button ${link.className}`}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            aria-label={link.label}
            title={link.label}
          >
            <i className={link.icon} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
