import {site} from "@/content/portfolio";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build</h2>
        <div className="contact-grid">
          <p>
            React or Next.js product work, community collaboration, or a hello —
            inbox is open. English & Swahili.
          </p>
          <div className="contact-links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone}`}>{site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
