"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {nav, site} from "@/content/portfolio";

function pathOf(href: string) {
  return href.split("#")[0] || "/";
}

function isActive(href: string, pathname: string, external?: boolean) {
  if (external) return false;
  const path = pathOf(href);
  if (!path || path === "/") return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24 || !onHome);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  return (
    <div className={`nav ${solid || open || !onHome ? "is-solid" : ""}`}>
      <div className="wrap nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <em>&lt;</em>
          {site.name}
          <em>/&gt;</em>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <ul className={`nav-links ${open ? "is-open" : ""}`}>
          {nav.map((link) => {
            const active = isActive(link.href, pathname, link.external);
            const className = active ? "is-active" : undefined;
            const close = () => setOpen(false);

            if (link.external) {
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={className}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                  >
                    {link.label}
                  </a>
                </li>
              );
            }

            return (
              <li key={link.href}>
                <Link href={link.href} className={className} onClick={close}>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
