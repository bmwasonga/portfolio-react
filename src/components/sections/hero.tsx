import type {CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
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
          style={{objectFit: "cover", objectPosition: "center 35%"}}
        />
      </div>
      <p className="hero-rail" aria-hidden="true">
        5 years · Frontend · Nairobi
      </p>
      <div className="wrap hero-copy">
        <p className="eyebrow hero-stage" style={{"--s": 0} as CSSProperties}>
          {site.role}
        </p>
        <h1 className="hero-name hero-stage" style={{"--s": 1} as CSSProperties}>
          <span>{site.first}</span>
          <span>{site.last}</span>
        </h1>
        <h2 className="hero-stage" style={{"--s": 2} as CSSProperties}>
          {site.headline}
        </h2>
        <p className="hero-blurb hero-stage" style={{"--s": 3} as CSSProperties}>
          {site.blurb}
        </p>
        <div className="actions hero-stage" style={{"--s": 4} as CSSProperties}>
          <Link className="btn" href="/experience">
            Experience showcase
          </Link>
          <a
            className="btn btn-ghost"
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
        <div className="social hero-stage" style={{"--s": 5} as CSSProperties}>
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
