"use client";

import {skillsSection} from "@/content/portfolio";
import {Fade} from "@/components/ui/reveal";

export function Craft() {
  if (!skillsSection.display) return null;

  return (
    <Fade bottom duration={900} distance="24px">
      <section className="section" id="skills">
        <p className="section-kicker">Practice</p>
        <h2 className="section-title">{skillsSection.title}</h2>
        <p className="section-lede">{skillsSection.subTitle}</p>
        <div className="craft-grid">
          <ul className="craft-points">
            {skillsSection.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <div className="skill-cloud" aria-label="Technologies">
            {skillsSection.softwareSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>
    </Fade>
  );
}
