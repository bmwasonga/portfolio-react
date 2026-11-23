import React from "react";
import "./TalkCard.scss";

type TalkCardProps = {
  talkDetails: {
    title: string;
    subtitle: string;
    slides_url?: string;
    event_url?: string;
    isDark?: boolean;
  };
};

export default function TalkCard({talkDetails}: TalkCardProps) {
  const slidesUrl = talkDetails.slides_url?.trim();
  const eventUrl = talkDetails.event_url?.trim();

  return (
    <div>
      <div className="container">
        <div
          className={
            talkDetails.isDark ? "dark-rectangle rectangle" : "rectangle"
          }
        >
          <div className="diagonal-fill"></div>
          <div className="talk-card-title">{talkDetails.title}</div>
          <p className="talk-card-subtitle">{talkDetails.subtitle}</p>

          <div className="card-footer-button-div">
            {slidesUrl ? (
              <a
                href={slidesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="talk-button"
              >
                Slides
              </a>
            ) : null}
            {eventUrl ? (
              <a
                href={eventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="talk-button"
              >
                Event
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
