"use client";

import React, {useContext, useRef} from "react";
import {Fade, Slide} from "../reveal/Reveal";
import "./EducationCard.scss";
import StyleContext from "../../contexts/StyleContext";
import type {School} from "../../portfolio";

type EducationCardProps = {
  school: School;
};

export default function EducationCard({school}: EducationCardProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const {isDark} = useContext(StyleContext);

  return (
    <div>
      <Fade left duration={1000}>
        <div className="education-card">
          <div className="education-card-left">
            <img
              crossOrigin="anonymous"
              ref={imgRef}
              className="education-roundedimg"
              src={school.logo || "/assets/images/lukenya-mark.svg"}
              alt={school.schoolName}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/assets/images/lukenya-mark.svg";
              }}
            />
          </div>
          <div className="education-card-right">
            <h5 className="education-text-school">{school.schoolName}</h5>

            <div className="education-text-details">
              <h5
                className={
                  isDark
                    ? "dark-mode education-text-subHeader"
                    : "education-text-subHeader"
                }
              >
                {school.subHeader}
              </h5>
              <p
                className={`${
                  isDark ? "dark-mode" : ""
                } education-text-duration`}
              >
                {school.duration}
              </p>
              <p className="education-text-desc">{school.desc}</p>
              <div className="education-text-bullets">
                <ul>
                  {school.descBullets?.map((item, i) => (
                    <li key={i} className="subTitle">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Fade>
      <Slide left duration={2000}>
        <div className="education-card-border"></div>
      </Slide>
    </div>
  );
}
