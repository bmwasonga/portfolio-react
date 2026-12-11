import {site} from "@/content/portfolio";
import {Reveal} from "@/components/ui/reveal";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let’s build</h2>
          <div className="contact-grid">
            <p>
              Looking for a frontend engineer with five years of production
              React/Next.js experience? Inbox is open. English & Swahili.
            </p>
            <div className="contact-links">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={`tel:${site.phone}`}>{site.phone}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
