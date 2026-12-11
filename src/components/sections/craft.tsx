import {craft} from "@/content/portfolio";

export function Craft() {
  return (
    <section className="section" id="craft">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Practice</p>
          <h2>Craft</h2>
          <p>What I reach for when shipping product.</p>
        </div>
        <div className="craft">
          <ul>
            {craft.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="stack" aria-label="Technologies">
            {craft.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
