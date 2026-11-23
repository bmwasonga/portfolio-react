"use client";

import React, {useRef, useState} from "react";
import "./ExperienceCard.scss";
import {getColorSync} from "colorthief";
import type {Experience} from "../../portfolio";

type ExperienceCardProps = {
  cardInfo: Experience;
  isDark: boolean;
};

export default function ExperienceCard({
  cardInfo,
  isDark,
}: ExperienceCardProps) {
  const [bannerColor, setBannerColor] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  function extractColor() {
    try {
      const color = getColorSync(imgRef.current);
      setBannerColor(color.css());
    } catch (error) {
      console.warn("Unable to extract color from company logo", error);
    }
  }

  return (
    <div className={isDark ? "experience-card-dark" : "experience-card"}>
      <div
        style={{background: bannerColor || undefined}}
        className="experience-banner"
      >
        <div className="experience-blurred_div"></div>
        <div className="experience-div-company">
          <h5 className="experience-text-company">{cardInfo.company}</h5>
        </div>

        <img
          crossOrigin="anonymous"
          ref={imgRef}
          className="experience-roundedimg"
          src={cardInfo.companylogo || "/assets/images/ficlin.svg"}
          alt={cardInfo.company}
          onLoad={() => extractColor()}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/assets/images/ficlin.svg";
          }}
        />
      </div>
      <div className="experience-text-details">
        <h5
          className={
            isDark
              ? "experience-text-role dark-mode-text"
              : "experience-text-role"
          }
        >
          {cardInfo.role}
        </h5>
        <h5
          className={
            isDark
              ? "experience-text-date dark-mode-text"
              : "experience-text-date"
          }
        >
          {cardInfo.date}
        </h5>
        <p
          className={
            isDark
              ? "subTitle experience-text-desc dark-mode-text"
              : "subTitle experience-text-desc"
          }
        >
          {cardInfo.desc}
        </p>
        <ul>
          {cardInfo.descBullets?.map((item, i) => (
            <li
              key={i}
              className={isDark ? "subTitle dark-mode-text" : "subTitle"}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
