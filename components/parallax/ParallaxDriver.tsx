"use client";

import { useEffect } from "react";

/**
 * Scroll parallax for any element carrying `data-parallax="<speed>"`.
 * Elements drift vertically at different rates as they pass through the
 * viewport (Apple-style layered scroll). Transforms are written directly
 * in rAF — no React re-renders. Disabled for reduced-motion users.
 * Only apply to elements without their own transform utilities.
 */
export default function ParallaxDriver() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (elements.length === 0) return;
    elements.forEach((el) => {
      el.style.willChange = "transform";
    });

    let raf = 0;
    let lastY = -1;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (y === lastY) return;
      lastY = y;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const vh = window.innerHeight;
      // Batch all layout reads first, then all writes: no reflow thrash.
      const rects = elements.map((el) => el.getBoundingClientRect());
      elements.forEach((el, i) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        if (!speed) return;
        const rect = rects[i];
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const centerDist = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-56, Math.min(56, centerDist * speed * -1));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      elements.forEach((el) => {
        el.style.transform = "";
        el.style.willChange = "";
      });
    };
  }, []);

  return null;
}
