"use client";

import React, {useState} from "react";
import "./BlogCard.scss";
import type {Blog} from "../../portfolio";

const FALLBACK = "/assets/images/project-fallback.svg";

type BlogCardProps = {
  blog: Blog;
  isDark: boolean;
};

export default function BlogCard({blog, isDark}: BlogCardProps) {
  const [src, setSrc] = useState(blog.image || FALLBACK);

  return (
    <div className={isDark ? "blog-container dark-mode" : "blog-container"}>
      <a
        className={
          isDark ? "dark-mode blog-card blog-card-shadow" : "blog-card"
        }
        href={blog.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {src ? (
          <div className="blog-card-media">
            <img
              src={src}
              alt=""
              className="blog-card-image"
              onError={() => setSrc(FALLBACK)}
            />
          </div>
        ) : null}
        <h3 className={isDark ? "small-dark blog-title" : "blog-title"}>
          {blog.title}
        </h3>
        <p className={isDark ? "small small-dark" : "small"}>
          {blog.description}
        </p>
        <div className="go-corner" aria-hidden="true">
          <div className="go-arrow">→</div>
        </div>
      </a>
    </div>
  );
}
