"use client";

import type {CSSProperties} from "react";
import Image from "next/image";
import {Button} from "@/components/ui/button";
import {SocialLinks} from "@/components/layout/social-links";
import {greeting} from "@/content/portfolio";

export function Hero() {
  if (!greeting.displayGreeting) return null;

  return (
    <section className="hero" id="greeting" aria-label="Introduction">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={greeting.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          style={{objectFit: "cover", objectPosition: "center 40%"}}
        />
        <div className="hero-scrim" />
      </div>
      <div className="hero-content">
        <p
          className="hero-kicker hero-stage"
          style={{"--stage": 0} as CSSProperties}
        >
          {greeting.kicker}
        </p>
        <h1
          className="hero-brand hero-stage"
          style={{"--stage": 1} as CSSProperties}
        >
          {greeting.username}
        </h1>
        <p
          className="hero-headline hero-stage"
          style={{"--stage": 2} as CSSProperties}
        >
          {greeting.title}
        </p>
        <p
          className="hero-copy hero-stage"
          style={{"--stage": 3} as CSSProperties}
        >
          {greeting.subTitle}
        </p>
        <div
          className="hero-actions hero-stage"
          style={{"--stage": 4} as CSSProperties}
        >
          <Button text="Contact me" href="#contact" />
          <Button
            text="Resume"
            newTab
            href={greeting.resumeLink}
            variant="ghost"
          />
        </div>
        <div className="hero-stage" style={{"--stage": 5} as CSSProperties}>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
