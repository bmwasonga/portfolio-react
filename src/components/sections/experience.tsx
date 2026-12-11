import {experience} from "@/content/portfolio";
import {Reveal} from "@/components/ui/reveal";

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Career</p>
            <h2>Experience</h2>
            <p>Product frontend, community leadership, and platform support.</p>
          </div>
        </Reveal>
        <div className="jobs">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.date}`} delay={index * 60}>
              <article className="job">
                <time>{job.date}</time>
                <div>
                  <h3>{job.role}</h3>
                  <p className="co">{job.company}</p>
                  <p>{job.summary}</p>
                  {job.highlights ? (
                    <ul>
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
