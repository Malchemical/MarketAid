"use client";

import { useEffect, useState } from "react";
import { brand, navLinks } from "@/lib/site";
import { LogoMark } from "./Icons";

export const Logo = () => (
  <>
    <LogoMark />
    <span>
      {brand.wordmark.lead}
      <em>{brand.wordmark.accent}</em>
    </span>
  </>
);

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const className = ["nav", open && "open", scrolled && "solid"].filter(Boolean).join(" ");

  return (
    <header className={className}>
      <div className="wrap">
        <a href="#top" className="logo" aria-label={`${brand.name} home`}>
          <Logo />
        </a>
        <ul id="menu">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#audit" className="btn btn-ink nav-cta">
          Free audit
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 9h18M3 15h18" />}
          </svg>
        </button>
      </div>
    </header>
  );
};
