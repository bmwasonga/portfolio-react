"use client";

import React, { useEffect } from "react";
import "./Top.scss";

export default function Top() {
  useEffect(() => {
    function scrollFunction() {
      const button = document.getElementById("topButton");
      if (!button) return;

      if (
        document.body.scrollTop > 20 ||
        document.documentElement.scrollTop > 20
      ) {
        button.style.visibility = "visible";
      } else {
        button.style.visibility = "hidden";
      }
    }

    scrollFunction();
    window.addEventListener("scroll", scrollFunction);
    return () => window.removeEventListener("scroll", scrollFunction);
  }, []);

  function TopEvent() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  return (
    <button onClick={TopEvent} id="topButton" title="Go to top">
      <i className="fas fa-hand-point-up" aria-hidden="true"></i>
    </button>
  );
}
