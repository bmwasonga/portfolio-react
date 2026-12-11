import {craft} from "@/content/portfolio";
import {Reveal} from "@/components/ui/reveal";

export function Craft() {
  return (
    <section className="section" id="craft">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Practice</p>
            <h2>Craft</h2>
            <p>How five years of delivery shows up in the work.</p>
          </div>
        </Reveal>
        <div className="craft-grid">
          <Reveal delay={80}>
            <ul className="craft-points">
              {craft.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={140}>
            <div className="stack" aria-label="Technologies">
              {craft.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
