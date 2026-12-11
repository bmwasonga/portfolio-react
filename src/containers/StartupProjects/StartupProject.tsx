"use client";

import React from "react";
import Image from "next/image";
import {bigProjects} from "../../portfolio";
import {Fade} from "../../components/reveal/Reveal";

export default function StartupProject() {
  if (!bigProjects.display) return null;

  return (
    <Fade bottom duration={1000} distance="32px">
      <section className="section section-work" id="projects">
        <p className="section-kicker">Case studies</p>
        <h2 className="section-title">{bigProjects.title}</h2>
        <p className="section-lede">{bigProjects.subtitle}</p>

        <div className="work-list">
          {bigProjects.projects.map((project, index) => {
            const primary = project.footerLink?.[0]?.url;
            const n = String(index + 1).padStart(2, "0");
            const featured = index === 0;
            return (
              <article
                key={project.projectName}
                className={`work-item${featured ? " is-featured" : ""}`}
              >
                <a
                  className="work-visual"
                  href={primary}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.projectName}`}
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 100vw, 60vw"
                    style={{objectFit: "cover"}}
                  />
                </a>
                <div className="work-copy">
                  <p className="work-index" aria-hidden="true">
                    {n}
                  </p>
                  <h3>{project.projectName}</h3>
                  {(project.role || project.year) && (
                    <p className="work-meta">
                      {[project.role, project.year].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p>{project.projectDesc}</p>
                  {project.tags?.length ? (
                    <ul className="work-tags" aria-label="Tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                  {project.footerLink ? (
                    <div className="work-links">
                      {project.footerLink.map((link) => (
                        <a
                          key={link.url + link.name}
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
