"use client";

import React, { useContext } from "react";
import "./twitter.scss";
import { twitterDetails } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Twitter() {
  const { isDark } = useContext(StyleContext);

  if (!twitterDetails.display || !twitterDetails.userName) {
    return null;
  }

  const theme = isDark ? "dark" : "light";

  return (
    <div className="tw-main-div" id="twitter">
      <div className="centerContent">
        <a
          className="twitter-timeline"
          data-theme={theme}
          data-height="400"
          href={`https://twitter.com/${twitterDetails.userName}?ref_src=twsrc%5Etfw`}
        >
          Tweets by {twitterDetails.userName}
        </a>
        <iframe
          title={`Twitter timeline for ${twitterDetails.userName}`}
          src={`https://syndication.twitter.com/srv/timeline-profile/screen-name/${twitterDetails.userName}?dnt=true&embedId=twitter-widget-0&frame=false&hideBorder=false&hideFooter=true&hideHeader=false&hideScrollBar=false&lang=en&maxHeight=400&showHeader=true&showReplies=false&transparent=false&theme=${theme}`}
          width="100%"
          height="400"
          style={{ border: 0, maxWidth: 550, margin: "0 auto", display: "block" }}
          loading="lazy"
        />
      </div>
    </div>
  );
}
