import React from "react";
import {socialMediaLinks} from "../../portfolio";

const links = [
  {key: "github", label: "GitHub", href: socialMediaLinks.github},
  {key: "linkedin", label: "LinkedIn", href: socialMediaLinks.linkedin},
  {key: "behance", label: "Behance", href: socialMediaLinks.behance},
  {
    key: "gmail",
    label: "Email",
    href: socialMediaLinks.gmail
      ? `mailto:${socialMediaLinks.gmail}`
      : null,
  },
  {key: "twitter", label: "X", href: socialMediaLinks.twitter},
] as const;

export default function SocialMedia() {
  if (!socialMediaLinks.display) return null;

  return (
    <div className="hero-social">
      {links.map((link) => {
        if (!link.href) return null;
        const isMail = link.href.startsWith("mailto:");
        return (
          <a
            key={link.key}
            href={link.href}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
          >
            {link.label}
          </a>
        );
      })}
    </div>
  );
}
