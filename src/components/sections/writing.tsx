import {writing} from "@/content/portfolio";

export function Writing() {
  return (
    <section className="section" id="writing">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Notes</p>
          <h2>Writing & portfolio</h2>
          <p>Case studies, notes, and community signal.</p>
        </div>
        <div className="write">
          {writing.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{item.label}</strong>
              <span>{item.description}</span>
              <em aria-hidden="true">→</em>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
