"use client";

import { useEffect } from "react";

const STAGGER_MS = 80;

export const RevealOnScroll = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>(".r").forEach((element) => {
      const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
      if (siblings.length > 2) element.style.transitionDelay = `${(siblings.indexOf(element) % 4) * STAGGER_MS}ms`;
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return null;
};
