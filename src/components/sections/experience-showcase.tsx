import {experience, type Job} from "@/content/portfolio";
import {Reveal} from "@/components/ui/reveal";

function ExperienceCard({job, index}: {job: Job; index: number}) {
  return (
    <Reveal delay={index * 70}>
      <article className="xp-card" id={job.id}>
        <div className="xp-card-top">
          <div>
            <p className="xp-focus">{job.focus}</p>
            <h2>{job.role}</h2>
            <p className="co">{job.company}</p>
          </div>
          <div className="xp-card-meta">
            <time>{job.date}</time>
            <span>{job.range}</span>
          </div>
        </div>
        <p className="xp-summary">{job.summary}</p>
        {job.highlights?.length ? (
          <ul className="xp-highlights">
            {job.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {job.stack?.length ? (
          <ul className="tags" aria-label="Stack">
            {job.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </article>
    </Reveal>
  );
}

export function ExperienceShowcase({limit}: {limit?: number}) {
  const jobs = typeof limit === "number" ? experience.slice(0, limit) : experience;

  return (
    <div className="xp-list">
      {jobs.map((job, index) => (
        <ExperienceCard key={job.id} job={job} index={index} />
      ))}
    </div>
  );
}
