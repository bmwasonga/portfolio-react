"use client";

import React, {useContext, useEffect, useState} from "react";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  bigProjects,
  writingSection,
} from "../../portfolio";

export default function Header() {
  const {isDark} = useContext(StyleContext);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  type NavLink = {href: string; label: string};
  const links: NavLink[] = (
    [
      bigProjects.display && {href: "#projects", label: "Work"},
      workExperiences.display && {href: "#experience", label: "Experience"},
      skillsSection.display && {href: "#skills", label: "Craft"},
      writingSection.display && {href: "#writing", label: "Writing"},
      {href: "#contact", label: "Contact"},
    ] as Array<NavLink | false>
  ).filter((link): link is NavLink => Boolean(link));

  return (
    <div
      className={`sticky-header ${scrolled || open ? "is-scrolled" : ""} ${
        isDark ? "is-dark" : "is-light"
      }`}
    >
      <header className="header">
        <a href="#greeting" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-brace">&lt;</span>
          {greeting.username}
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
