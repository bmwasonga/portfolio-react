import {writing} from "@/content/portfolio";
import {Reveal} from "@/components/ui/reveal";

export function Writing() {
  return (
    <section className="section" id="writing">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Notes</p>
            <h2>Writing & portfolio</h2>
            <p>Case studies, notes, and community signal.</p>
          </div>
        </Reveal>
        <div className="write">
          {writing.map((item, index) => (
            <Reveal key={item.url} delay={index * 50}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <strong>{item.label}</strong>
                <span>{item.description}</span>
                <i aria-hidden="true">→</i>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
