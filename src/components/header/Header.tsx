"use client";

import React, { useContext, useEffect, useState } from "react";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  openSource,
  blogSection,
  talkSection,
  achievementSection,
  bigProjects,
} from "../../portfolio";

function Header() {
  const { isDark } = useContext(StyleContext);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  type NavLink = { href: string; label: string };
  const links: NavLink[] = (
    [
      skillsSection.display && { href: "#skills", label: "Skills" },
      workExperiences.display && { href: "#experience", label: "Experience" },
      bigProjects.display && { href: "#projects", label: "Projects" },
      openSource.display && { href: "#opensource", label: "Open Source" },
      achievementSection.display && {
        href: "#achievements",
        label: "Achievements",
      },
      blogSection.display && { href: "#blogs", label: "Blog" },
      talkSection.display && { href: "#talks", label: "Talks" },
      { href: "#contact", label: "Contact" },
    ] as Array<NavLink | false>
  ).filter((link): link is NavLink => Boolean(link));

  return (
    <div
      className={`sticky-header ${scrolled ? "is-scrolled" : ""} ${
        isDark ? "is-dark" : "is-light"
      }`}
    >
      <header className="header">
        <a href="#greeting" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-brace">&lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="logo-brace">/&gt;</span>
        </a>

        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          type="button"
        >
          <span />
          <span />
        </button>

        <nav className={`menu ${open ? "is-open" : ""}`}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="theme-item">
              <ToggleSwitch />
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
}

export default Header;
