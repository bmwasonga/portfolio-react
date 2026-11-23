import React from "react";
import "./AchievementCard.scss";
import type {FooterLink} from "../../portfolio";

type AchievementCardProps = {
  cardInfo: {
    title: string;
    description: string;
    image: string;
    footer: FooterLink[];
  };
  isDark: boolean;
};

export default function AchievementCard({
  cardInfo,
  isDark,
}: AchievementCardProps) {
  return (
    <div className={isDark ? "dark-mode certificate-card" : "certificate-card"}>
      <div className="certificate-image-div">
        <img
          src={cardInfo.image || "/assets/images/project-fallback.svg"}
          alt={cardInfo.title || "Achievement"}
          className="card-image"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/assets/images/project-fallback.svg";
          }}
        />
      </div>
      <div className="certificate-detail-div">
        <h3 className={isDark ? "dark-mode card-title" : "card-title"}>
          {cardInfo.title}
        </h3>
        <p className={isDark ? "dark-mode card-subtitle" : "card-subtitle"}>
          {cardInfo.description}
        </p>
      </div>
      <div className="certificate-card-footer">
        {cardInfo.footer.map((v, i) => (
          <a
            key={i}
            className={isDark ? "dark-mode certificate-tag" : "certificate-tag"}
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {v.name}
          </a>
        ))}
      </div>
    </div>
  );
}
