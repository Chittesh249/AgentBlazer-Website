"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

import { latestEvents, pastEvents } from "./data";
import RevealDriver from "@/components/parallax/RevealDriver";

export default function EventsPage() {
  const [archiveFilter, setArchiveFilter] = useState("ALL");
  const reducedMotion = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const heroGlowARef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const glowARef = useRef<HTMLDivElement | null>(null);
  const glowBRef = useRef<HTMLDivElement | null>(null);
  const ctaGlowRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const ghostRefs = useRef<Array<HTMLSpanElement | null>>([]);

  // Scroll: hero/glow parallax + horizontal journey through event posters.
  // Direct DOM transforms in rAF, no re-renders except active index.
  useEffect(() => {
    let raf = 0;
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const update = () => {
      raf = 0;
      if (!reducedMotion) {
        const y = window.scrollY;
        if (heroGlowARef.current) heroGlowARef.current.style.transform = `translateY(${y * 0.4}px)`;
        if (heroContentRef.current) {
          heroContentRef.current.style.transform = `translateY(${y * 0.16}px)`;
          heroContentRef.current.style.opacity = `${Math.max(0, 1 - y / 900)}`;
        }
        const drift = (ref: React.RefObject<HTMLDivElement | null>, factor: number) => {
          const el = ref.current;
          if (!el?.parentElement) return;
          const r = el.parentElement.getBoundingClientRect();
          const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
          el.style.transform = `translateY(${((progress - 0.5) * factor).toFixed(1)}px)`;
        };
        drift(glowARef, -110);
        drift(glowBRef, 85);
        drift(ctaGlowRef, -100);
      }

      const story = storyRef.current;
      const track = trackRef.current;
      if (!story || !track) return;
      const rect = story.getBoundingClientRect();
      const total = story.offsetHeight - window.innerHeight;
      const progress = total > 0 ? clamp01(-rect.top / total) : 0;
      const maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
      const shift = progress * maxShift;
      if (progressBarRef.current) progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      if (reducedMotion) return;
      track.style.transform = `translateX(${(-shift).toFixed(1)}px)`;
      ghostRefs.current.forEach((ghost) => {
        if (!ghost) return;
        const gr = ghost.parentElement?.getBoundingClientRect();
        if (!gr) return;
        const offset = (gr.left + gr.width / 2 - window.innerWidth / 2) / window.innerWidth;
        ghost.style.transform = `translateX(${Math.max(-36, Math.min(36, offset * -70)).toFixed(1)}px)`;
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
    };
  }, [reducedMotion]);

  const renderPanels = () =>
    latestEvents.map((event, i) => {
      const words = event.title.split(" ");
      const lead = words.slice(0, -1).join(" ");
      const last = words[words.length - 1];
      return (
        <article
          key={event.category}
          ref={(el) => {
            panelRefs.current[i] = el;
          }}
          className={`flex shrink-0 flex-col overflow-hidden sm:h-[72vh] sm:max-h-[660px] sm:min-h-[480px] rounded-[28px] border border-white/10 bg-[#111A2E] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
            reducedMotion ? "w-full" : "w-[82vw] sm:w-[54vw] lg:w-[38vw]"
          }`}
        >
          <div
            className="relative flex h-36 shrink-0 items-end overflow-hidden p-5 sm:h-52 sm:p-7"
            style={{ backgroundColor: event.accent, color: event.accentText }}
          >
            <span
              ref={(el) => {
                ghostRefs.current[i] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-4 select-none text-4xl font-black uppercase leading-none opacity-20 will-change-transform sm:text-7xl"
            >
              {event.category}
            </span>
            <div className="relative z-10">
              <p className="text-[9px] font-bold uppercase tracking-[0.35em] opacity-70">
                {event.format}
              </p>
              <h3 className="mt-3 text-balance text-3xl font-black uppercase leading-[0.95] tracking-[-0.05em] sm:text-5xl sm:leading-[0.9]">
                {lead && (
                  <>
                    {lead}
                    <br />
                  </>
                )}
                <span className="opacity-60">{last}.</span>
              </h3>
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-7">
            <p className="text-sm leading-6 text-white/70 sm:text-base sm:leading-7">{event.description}</p>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm sm:mt-6 sm:pt-5">
              <div>
                <dt className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/35">Format</dt>
                <dd className="mt-1 font-semibold text-white">{event.format}</dd>
              </div>
              <div>
                <dt className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/35">For</dt>
                <dd className="mt-1 font-semibold text-white">{event.who}</dd>
              </div>
            </dl>

            <ul className="mt-5 space-y-2 sm:mt-6 sm:space-y-2.5">
              {event.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-[13px] leading-5 text-white/60 sm:text-sm sm:leading-6">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: event.accent }} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6 sm:pt-8">
              <Link
                href="https://forms.cloud.microsoft/r/uayWukJAGZ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0D1526] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A2E]"
              >
                Register
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      );
    });

  return (
    <main className="overflow-x-clip bg-[#0A0F1D] text-white">
      <RevealDriver />
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0A0F1D]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        

        <div ref={heroContentRef} className="relative mx-auto max-w-[1500px] px-6 pb-16 pt-32 will-change-transform sm:px-10 sm:pb-20 lg:px-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#4A90D9]" />
            <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
              Salesforce Campus Club Activities
            </span>
          </div>

          <div data-reveal className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_0.45fr]">
            <h1
              className="
                text-[16vw]
                font-black
                leading-[0.8]
                tracking-[-0.08em]
                sm:text-[12vw]
                lg:text-[9vw]
              "
            >
              WHAT&apos;S
              <br />
              <span className="pb-2 pr-4 text-[#8FB8EE]">HAPPENING?</span>
            </h1>

            <p className="max-w-md pb-2 text-sm leading-6 text-white/40 sm:text-base">
              Workshops, build sessions, hackathons and community meetups —
              spaces to learn, build and connect. Keep scrolling.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          EVENTS HORIZONTAL JOURNEY
      ===================================================== */}
      <section className="relative bg-[#0D1526] px-6 pt-16 text-white sm:px-10 lg:px-16 lg:pt-20">
        <div className="relative mx-auto max-w-[1500px]">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE]">
                Explore
              </p>
              <h2 className="mt-2 text-5xl font-black leading-none tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                EVENTS.
              </h2>
            </div>

          </div>
        </div>

        <div
          ref={storyRef}
          className="relative"
          style={reducedMotion ? undefined : { height: "380vh" }}
        >
          {reducedMotion ? (
            <div className="grid gap-5 py-10 sm:grid-cols-2">{renderPanels()}</div>
          ) : (
            <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
              
              

              <div ref={trackRef} className="relative flex gap-6 px-[6vw] will-change-transform">
                {renderPanels()}
                <div aria-hidden="true" className="w-[2vw] shrink-0" />
              </div>

              <p className="relative mt-8 text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                Keep scrolling to travel sideways
              </p>
              <div className="relative mx-auto mt-4 h-[3px] w-52 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                <div ref={progressBarRef} className="h-full w-full origin-left bg-[#8FB8EE]" style={{ transform: "scaleX(0)" }} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          PAST EVENTS ARCHIVE — conducted before, filterable.
          Scales to any number of instances per type.
      ===================================================== */}
      <section className="relative bg-[#0D1526] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div data-reveal className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE]">
                Archive
              </p>
              <h2 className="mt-3 text-5xl font-black leading-none tracking-[-0.05em] sm:text-6xl" data-parallax="0.06">
                PAST EVENTS.
              </h2>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30">
                {String(pastEvents.filter((e) => archiveFilter === "ALL" || e.type === archiveFilter).length).padStart(2, "0")} conducted sessions
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter past events by type">
              {["ALL", "WORKSHOP", "BUILD", "COMMUNITY", "COMPETE"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={archiveFilter === filter}
                  onClick={() => setArchiveFilter(filter)}
                  className={`inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2.5 text-[10px] font-semibold tracking-[0.18em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1526] ${
                    archiveFilter === filter
                      ? "border-[#8FB8EE]/60 bg-[#4A90D9]/15 text-[#8FB8EE]"
                      : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div data-reveal className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pastEvents
              .filter((event) => archiveFilter === "ALL" || event.type === archiveFilter)
              .map((event) => (
                <article
                  key={event.slug}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#111A2E] transition duration-300 hover:-translate-y-1 hover:border-white/25"
                >
                  <Link
                    href={`/events/${event.slug}`}
                    aria-label={`View ${event.title}`}
                    className="relative flex h-24 shrink-0 items-end overflow-hidden p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                    style={{ backgroundColor: event.accent, color: event.accentText }}
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2 select-none text-4xl font-black uppercase leading-none opacity-15">
                      {event.type}
                    </span>
                    <p className="relative text-[9px] font-bold uppercase tracking-[0.3em] opacity-80">
                      {event.when}
                    </p>
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.3em]" style={{ color: event.accent }}>
                      {event.type}
                    </p>
                    <h3 className="mt-2.5 text-xl font-black leading-tight tracking-[-0.03em]">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/55">{event.description}</p>
                    <ul className="mt-4 space-y-2">
                      {event.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-[13px] leading-5 text-white/45">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: event.accent }} />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0B5CAB] px-6 py-20 sm:px-10 lg:px-16">
        
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "65px 65px",
          }}
        />

        <div className="relative mx-auto flex max-w-[1100px] flex-col items-center text-center">
          <p className="text-[9px] uppercase tracking-[0.35em] text-white/55">
            Bring an idea
          </p>

          <h2 className="mt-4 text-5xl font-black leading-[0.85] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
            BUILD <span className="pb-2 pr-2 text-[#A8C8F0]">SOMETHING.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-6 text-white/60">
            Find a team, experiment and turn an idea into something real.
          </p>

          <Link
            href="https://forms.cloud.microsoft/r/uayWukJAGZ"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#141B2A] transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B5CAB]"
          >
            JOIN SALESFORCE CAMPUS CLUB
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
