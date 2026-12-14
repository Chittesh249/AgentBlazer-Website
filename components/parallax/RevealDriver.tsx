"use client";

import { useEffect } from "react";

/**
 * Scroll reveal for any element carrying `data-reveal`.
 * Sets a hidden initial state, then reveals on intersection.
 * Disabled for reduced-motion users (elements stay visible).
 * Only apply to wrapper containers without their own transform utilities:
 * inline transform here would override hover/parallax transforms.
 */
export default function RevealDriver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (elements.length === 0) return;

    if (!("IntersectionObserver" in window)) return;

    // Batched style writes: no layout reads between them.
    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition =
        "opacity .7s ease, transform .7s cubic-bezier(.22,1,.36,1)";
      el.style.willChange = "opacity, transform";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      elements.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.transition = "";
        el.style.willChange = "";
      });
    };
  }, []);

  return null;
}
