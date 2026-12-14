"use client";

import { useEffect, useState } from "react";

const JOIN_URL = "https://forms.cloud.microsoft/r/uayWukJAGZ";
const SHOW_AFTER_PX = 600;

export default function MobileJoinBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A0F1D] transition-transform duration-300 motion-reduce:transition-none lg:hidden ${
        visible
          ? "translate-y-0"
          : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="flex justify-center px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <a
          href={JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          aria-label="Join the Club"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1E4E9C] px-6 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#C9A96A] hover:text-[#0A0F1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
        >
          Join the Club
        </a>
      </div>
    </div>
  );
}
