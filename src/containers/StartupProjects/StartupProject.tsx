"use client";

import React from "react";
import {bigProjects} from "../../portfolio";
import {Fade} from "../../components/reveal/Reveal";

export default function StartupProject() {
  if (!bigProjects.display) return null;

  return (
    <Fade bottom duration={900} distance="24px">
      <section className="section" id="projects">
        <p className="section-kicker">Portfolio</p>
        <h2 className="section-title">{bigProjects.title}</h2>
        <p className="section-lede">{bigProjects.subtitle}</p>

        <div className="work-list">
          {bigProjects.projects.map((project) => {
            const primary = project.footerLink?.[0]?.url;
            return (
              <article key={project.projectName} className="work-item">
                <a
                  className="work-visual"
                  href={primary}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.projectName}`}
                >
                  <img
                    src={project.image}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "/assets/images/project-fallback.svg";
                    }}
                  />
                </a>
                <div className="work-copy">
                  <h3>{project.projectName}</h3>
                  <p>{project.projectDesc}</p>
                  {project.footerLink ? (
                    <div className="work-links">
                      {project.footerLink.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Fade>
  );
}
