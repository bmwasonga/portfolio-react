import React from "react";
import "./Button.scss";

type ButtonProps = {
  text: string;
  className?: string;
  href: string;
  newTab?: boolean;
  variant?: "solid" | "ghost";
};

export default function Button({
  text,
  className,
  href,
  newTab,
  variant = "solid",
}: ButtonProps) {
  return (
    <div className={className}>
      <a
        className={`main-button ${variant === "ghost" ? "is-ghost" : ""}`}
        href={href}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
      >
        {text}
      </a>
    </div>
  );
}
