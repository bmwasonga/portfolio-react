"use client";

import React from "react";
import Button from "../../components/button/Button";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {greeting} from "../../portfolio";

export default function Greeting() {
  if (!greeting.displayGreeting) return null;

  return (
    <section className="hero" id="greeting" aria-label="Introduction">
      <div className="hero-media" aria-hidden="true">
        <img src={greeting.heroImage} alt="" />
        <div className="hero-scrim" />
      </div>
      <div className="hero-content">
        <p className="hero-kicker">{greeting.kicker}</p>
        <h1 className="hero-brand">{greeting.username}</h1>
        <p className="hero-headline">{greeting.title}</p>
        <p className="hero-copy">{greeting.subTitle}</p>
        <div className="hero-actions">
          <Button text="Contact me" href="#contact" />
          <Button
            text="Resume"
            newTab
            href={greeting.resumeLink}
            variant="ghost"
          />
        </div>
        <SocialMedia />
      </div>
    </section>
  );
}
