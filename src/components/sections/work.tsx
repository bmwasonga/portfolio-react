import Image from "next/image";
import {projects} from "@/content/portfolio";

export function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Case studies</p>
          <h2>Selected work</h2>
          <p>Product engineering and community platforms.</p>
        </div>
        <div className="work-list">
          {projects.map((project, index) => (
            <article key={project.name} className="work-item">
              <a
                className="work-media"
                href={project.links[0]?.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name}`}
              >
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 860px) 100vw, 60vw"
                  style={{objectFit: "cover"}}
                />
              </a>
              <div className="copy">
                <p className="idx">{String(index + 1).padStart(2, "0")}</p>
                <h3>{project.name}</h3>
                <p className="meta">
                  {project.role} · {project.year}
                </p>
                <p>{project.summary}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="links">
                  {project.links.map((link) => (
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
