"use client";

import React from "react";
import {workExperiences} from "../../portfolio";
import {Fade} from "../../components/reveal/Reveal";

export default function WorkExperience() {
  if (!workExperiences.display) return null;

  return (
    <Fade bottom duration={900} distance="24px">
      <section className="section" id="experience">
        <p className="section-kicker">Career</p>
        <h2 className="section-title">Experience</h2>
        <p className="section-lede">
          Product frontend, community leadership, and platform support.
        </p>
        <div className="experience-list">
          {workExperiences.experience.map((job) => (
            <article key={`${job.company}-${job.date}`} className="experience-row">
              <p className="experience-date">{job.date}</p>
              <div>
                <h3 className="experience-role">{job.role}</h3>
                <p className="experience-company">{job.company}</p>
                <p className="experience-desc">{job.desc}</p>
                {job.descBullets?.length ? (
                  <ul className="experience-bullets">
                    {job.descBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </Fade>
  );
}
