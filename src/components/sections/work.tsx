import Image from "next/image";
import {projects} from "@/content/portfolio";
import {Reveal} from "@/components/ui/reveal";

export function Work({bare = false}: {bare?: boolean}) {
  return (
    <section className={`section${bare ? " section-tight-top" : ""}`} id="work">
      <div className="wrap">
        {!bare ? (
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Impact</p>
              <h2>Selected work</h2>
              <p>
                Production and community platforms shaped by five years of
                frontend delivery.
              </p>
            </div>
          </Reveal>
        ) : null}

        <div className="work-list">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 80}>
              <article className="work-item">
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
                    sizes="100vw"
                    style={{objectFit: "cover"}}
                  />
                </a>
                <div className="work-body">
                  <p className="work-idx" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="work-copy">
                    <h3>{project.name}</h3>
                    <p className="work-meta">
                      {project.role} · {project.year}
                    </p>
                    <p>{project.summary}</p>
                    <ul className="tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="work-links">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
