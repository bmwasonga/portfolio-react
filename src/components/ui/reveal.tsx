"use client";

import {useEffect, useRef, useState, type ReactNode} from "react";

type RevealProps = {
  children: ReactNode;
  duration?: number;
  delay?: number;
  distance?: string;
  bottom?: boolean;
  top?: boolean;
  left?: boolean;
  right?: boolean;
};

export function Reveal({
  children,
  duration = 900,
  delay = 0,
  distance = "24px",
  bottom,
  top,
  left,
  right,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return undefined;

    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      if (!cancelled) setVisible(false);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {threshold: 0.12, rootMargin: "0px 0px -6% 0px"}
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [delay]);

  let transform = `translateY(${distance})`;
  if (top) transform = `translateY(-${distance})`;
  else if (left) transform = `translateX(-${distance})`;
  else if (right) transform = `translateX(${distance})`;
  else if (bottom) transform = `translateY(${distance})`;

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transform,
        transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function Fade(props: RevealProps) {
  return <Reveal {...props} />;
}
