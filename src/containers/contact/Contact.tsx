"use client";

import React from "react";
import {contactInfo} from "../../portfolio";
import {Fade} from "../../components/reveal/Reveal";

export default function Contact() {
  return (
    <Fade bottom duration={900} distance="24px">
      <section className="contact-band" id="contact">
        <div className="section">
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">{contactInfo.title}</h2>
          <div className="contact-panel">
            <p className="section-lede">{contactInfo.subtitle}</p>
            <div className="contact-links">
              <a href={`mailto:${contactInfo.email_address}`}>
                {contactInfo.email_address}
              </a>
              <a href={`tel:${contactInfo.number}`}>{contactInfo.number}</a>
            </div>
          </div>
        </div>
      </section>
    </Fade>
  );
}
