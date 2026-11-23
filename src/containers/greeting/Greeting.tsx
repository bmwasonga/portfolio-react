"use client";

import React, { useContext } from "react";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const { isDark } = useContext(StyleContext);
  if (!greeting.displayGreeting) {
    return null;
  }

  return (
    <section
      className={`hero ${isDark ? "hero-dark" : "hero-light"}`}
      id="greeting"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-intro">
        <p className="hero-kicker">{greeting.kicker}</p>
        <h1 className="hero-brand">
          <span className="hero-brand-mark">&lt;</span>
          <span className="hero-brand-name">{greeting.username}</span>
          <span className="hero-brand-mark">/&gt;</span>
        </h1>
      </div>
      <div className="greeting-main">
        <div className="greeting-text-div">
          <p className="hero-headline">{greeting.title}</p>
          <p className={`hero-copy ${isDark ? "dark-mode" : "subTitle"}`}>
            {greeting.subTitle}
          </p>
          <SocialMedia />
          <div className="button-greeting-div">
            <Button text="Contact me" href="#contact" />
            <Button
              text="See my resume"
              newTab={true}
              href={greeting.resumeLink}
              variant="ghost"
            />
          </div>
        </div>
        <div className="greeting-image-div">
          <div className="hero-visual-frame">
            <img
              alt="Developer illustration"
              src="/assets/images/manOnTable.svg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
