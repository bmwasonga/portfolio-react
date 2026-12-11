import Image from "next/image";
import {site} from "@/content/portfolio";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <Image
          src={site.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          style={{objectFit: "cover", objectPosition: "center 40%"}}
        />
      </div>
      <div className="wrap hero-copy">
        <p className="eyebrow">{site.role}</p>
        <h1>{site.name}</h1>
        <h2>{site.headline}</h2>
        <p>{site.blurb}</p>
        <div className="actions">
          <a className="btn" href="#contact">
            Contact me
          </a>
          <a
            className="btn btn-ghost"
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
        <div className="social">
          {site.social.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}
            </a>
          ))}
          <a href={`mailto:${site.email}`}>Email</a>
        </div>
      </div>
    </section>
  );
}
