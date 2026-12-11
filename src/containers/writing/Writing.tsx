"use client";

import React from "react";
import {writingSection} from "../../portfolio";
import {Fade} from "../../components/reveal/Reveal";

export default function Writing() {
  if (!writingSection.display) return null;

  return (
    <Fade bottom duration={900} distance="24px">
      <section className="section" id="writing">
        <p className="section-kicker">Notes</p>
        <h2 className="section-title">{writingSection.title}</h2>
        <p className="section-lede">{writingSection.subtitle}</p>
        <div className="writing-list">
          {writingSection.links.map((link) => (
            <a
              key={link.url}
              className="writing-row"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="writing-label">{link.label}</span>
              <span className="writing-desc">{link.description}</span>
              <span className="writing-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </div>
      </section>
    </Fade>
  );
}
