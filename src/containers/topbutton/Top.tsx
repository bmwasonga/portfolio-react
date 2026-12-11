"use client";

import React, {useEffect, useState} from "react";

export default function Top() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="top-button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}
    >
      ↑
    </button>
  );
}
