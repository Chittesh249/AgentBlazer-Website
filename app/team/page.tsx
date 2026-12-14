"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

const team = [
  {
    number: "01",
    role: "PRESIDENT",
    description:
      "Guides the club's direction, brings people together and keeps the community moving forward.",
    accent: "#69D7FF",
    image: "/images/club logo.jpg",
  },
  {
    number: "02",
    role: "VICE PRESIDENT",
    description:
      "Supports the club's vision and helps turn ideas, plans and activities into action.",
    accent: "#00A1E0",
    image: "/images/club logo.jpg",
  },
  {
    number: "03",
    role: "SECRETARY",
    description:
      "Keeps communication, coordination and the day-to-day rhythm of the club organized.",
    accent: "#69D7FF",
    image: "/images/club logo.jpg",
  },
  {
    number: "04",
    role: "SECRETARY",
    description:
      "Works alongside the team to coordinate activities, information and community initiatives.",
    accent: "#00A1E0",
    image: "/images/club logo.jpg",
  },
  {
    number: "05",
    role: "TECH LEAD",
    description:
      "Drives technical exploration, builds and hands-on learning across Salesforce, AI and emerging technologies.",
    accent: "#8B5CF6",
    image: "/images/club logo.jpg",
  },
  {
    number: "06",
    role: "RESOURCE HEAD",
    description:
      "Helps the community discover useful learning resources, certifications, tools and opportunities.",
    accent: "#0B5CAB",
    image: "/images/club logo.jpg",
  },
  {
    number: "07",
    role: "PUBLIC RELATION HEAD",
    description:
      "Helps Salesforce Campus Club connect with the wider community through communication, outreach and collaborations.",
    accent: "#0B5CAB",
    image: "/images/club logo.jpg",
  },
];

export default function TeamPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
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
  const heroGlowBRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const philosophyBgRef = useRef<HTMLDivElement | null>(null);
  const leadershipGlowARef = useRef<HTMLDivElement | null>(null);
  const leadershipGlowBRef = useRef<HTMLDivElement | null>(null);
  const ctaGlowRef = useRef<HTMLDivElement | null>(null);
  const storyRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const cardLabelRef = useRef<HTMLParagraphElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const prevIndexRef = useRef(0);

  // Scroll: hero/glow parallax + Apple-style scroll story through each role.
  // Direct DOM transforms in rAF, no re-renders except active member index.
  useEffect(() => {
    let raf = 0;
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const update = () => {
      raf = 0;
      if (!reducedMotion) {
        const y = window.scrollY;
        if (heroGlowARef.current) heroGlowARef.current.style.transform = `translateY(${y * 0.35}px)`;
        if (heroGlowBRef.current) heroGlowBRef.current.style.transform = `translateY(${y * 0.55}px)`;
        if (heroContentRef.current) {
          heroContentRef.current.style.transform = `translateY(${y * 0.18}px)`;
          heroContentRef.current.style.opacity = `${Math.max(0, 1 - y / 900)}`;
        }
        const drift = (ref: React.RefObject<HTMLDivElement | null>, factor: number) => {
          const el = ref.current;
          if (!el?.parentElement) return;
          const r = el.parentElement.getBoundingClientRect();
          const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
          el.style.transform = `translateY(${((progress - 0.5) * factor).toFixed(1)}px)`;
        };
        drift(leadershipGlowARef, -120);
        drift(leadershipGlowBRef, 90);
        drift(ctaGlowRef, -100);
        if (philosophyBgRef.current) {
          const rect = philosophyBgRef.current.parentElement?.getBoundingClientRect();
          if (rect) {
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            philosophyBgRef.current.style.transform = `translateY(${(progress - 0.5) * -60}px)`;
          }
        }
      }

      // Scroll story: card -> grow into detail -> next role.
      const story = storyRef.current;
      if (!story) return;
      const rect = story.getBoundingClientRect();
      const total = story.offsetHeight - window.innerHeight;
      const progress = total > 0 ? clamp01(-rect.top / total) : 0;
      const segment = progress * team.length;
      const idx = Math.min(team.length - 1, Math.floor(segment));
      const p = idx === team.length - 1 && progress >= 1 ? 1 : segment - idx;
      if (idx !== prevIndexRef.current) {
        prevIndexRef.current = idx;
        setActiveIndex(idx);
      }
      if (reducedMotion) return;
      const panel = panelRef.current;
      const visual = visualRef.current;
      const detail = detailRef.current;
      const label = cardLabelRef.current;
      const hint = hintRef.current;
      if (!panel || !visual || !detail) return;
      const detailP = easeOut(clamp01((p - 0.32) / 0.33));
      const enterP = idx === 0 ? 1 : clamp01(p / 0.16);
      const exitP = idx < team.length - 1 ? clamp01((p - 0.92) / 0.08) : 0;
      const scale = (0.48 + 0.52 * easeOut(clamp01(p / 0.38))) * (1 - exitP * 0.04);
      panel.style.transform = `scale(${scale.toFixed(4)})`;
      panel.style.opacity = `${(enterP * (1 - exitP * 0.85)).toFixed(3)}`;
      visual.style.transform = window.innerWidth >= 1024
        ? `translateX(${((1 - detailP) * 215).toFixed(1)}px)`
        : `translateY(${((1 - detailP) * 70).toFixed(1)}px)`;
      detail.style.opacity = `${detailP.toFixed(3)}`;
      detail.style.transform = window.innerWidth >= 1024
        ? `translateX(${((1 - detailP) * 48).toFixed(1)}px)`
        : `translateY(${((1 - detailP) * 24).toFixed(1)}px)`;
      if (label) label.style.opacity = `${(1 - detailP).toFixed(3)}`;
      if (hint) hint.style.opacity = idx === 0 && p < 0.35 ? `${(1 - p / 0.35).toFixed(3)}` : "0";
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

  const scrollToMember = useCallback(
    (index: number) => {
      const story = storyRef.current;
      if (!story) return;
      const start = story.getBoundingClientRect().top + window.scrollY;
      const total = story.offsetHeight - window.innerHeight;
      const y = start + (index / team.length) * total + total * 0.02;
      window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion],
  );

  const handlePanelMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setMouseParallax({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const activeMember = team[activeIndex];

  return (
    <main className="overflow-x-clip bg-[#050B18] text-white">
      <style>{`
        @keyframes team-detail-in { from { opacity: 0; transform: translateY(28px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes team-image-grow { from { opacity: 0; transform: scale(0.55) translateY(40px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes team-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes team-text-in { from { opacity: 0; transform: translateX(32px); } to { opacity: 1; transform: translateX(0); } }
        .team-detail-in { animation: team-detail-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .team-image-grow { animation: team-image-grow 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .team-float { animation: team-float 6s ease-in-out 0.8s infinite; }
        .team-text-in { animation: team-text-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both; }
        @media (prefers-reduced-motion: reduce) {
          .team-detail-in, .team-image-grow, .team-float, .team-text-in { animation: none; }
        }
      `}</style>
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[78vh] overflow-hidden bg-[#050B18]">
        {/* Grid */}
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

        {/* Glows (scroll parallax) */}
        <div ref={heroGlowARef} className="pointer-events-none absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#0066FF]/20 blur-[150px] will-change-transform" />
        <div ref={heroGlowBRef} className="pointer-events-none absolute -bottom-60 -left-40 h-[550px] w-[550px] rounded-full bg-[#00A1E0]/15 blur-[150px] will-change-transform" />

        <div ref={heroContentRef} className="relative mx-auto flex min-h-[78vh] max-w-[1500px] flex-col justify-end px-6 pb-16 pt-32 will-change-transform sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          {/* Label */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#00A1E0]" />
            <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
              The people behind Salesforce Campus Club
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              text-[17vw]
              font-black
              leading-[0.78]
              tracking-[-0.08em]
              sm:text-[14vw]
              lg:text-[10vw]
            "
          >
            THE
            <br />
            <span className="pb-3 pr-4 text-[#69D7FF]">
              TEAM
            </span>
          </h1>

          {/* Bottom intro */}
          <div className="mt-8 grid gap-7 border-t border-white/10 pt-7 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <h2 className="max-w-4xl text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Different roles.
              <br />
              <span className="text-white/35">One community.</span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-white/40">
              Salesforce Campus Club is powered by students who help create
              spaces to learn, build, compete and connect.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          TEAM SCROLL STORY
          Scroll: card appears, expands into details, next role.
      ===================================================== */}
      <section className="relative bg-[#F4FAFF] px-6 pt-20 text-[#061A40] sm:px-10 lg:px-16 lg:pt-28">
        <div className="relative mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
                Salesforce Campus Club
              </p>

              <h2 className="mt-4 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
                THE PEOPLE
                <br />
                <span className="text-[#0B5CAB]">BEHIND IT.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#061A40]/45">
              Our team helps turn ideas into activities, resources
              and experiences for the Salesforce Campus Club community.
              Keep scrolling to meet each role.
            </p>
          </div>
        </div>

        <div ref={storyRef} className="relative" style={{ height: `${team.length * 100}vh` }}>
          <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
            <div ref={leadershipGlowARef} aria-hidden="true" className="pointer-events-none absolute -left-40 top-16 h-[480px] w-[480px] rounded-full bg-[#0B5CAB]/10 blur-[120px] will-change-transform" />
            <div ref={leadershipGlowBRef} aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-10 h-[520px] w-[520px] rounded-full bg-[#69D7FF]/15 blur-[120px] will-change-transform" />

            <div className="relative flex w-full max-w-[1220px] items-center justify-center gap-10">
              {/* Role index (desktop) */}
              <nav aria-label="Team roles" className="hidden w-60 shrink-0 flex-col gap-1 lg:flex">
                {team.map((member, i) => (
                  <button
                    key={`${member.number}-${member.role}`}
                    type="button"
                    onClick={() => scrollToMember(i)}
                    aria-current={i === activeIndex}
                    className={`rounded-full px-4 py-2.5 text-left text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] ${
                      i === activeIndex
                        ? "bg-[#061A40] text-white"
                        : "text-[#061A40]/40 hover:bg-white hover:text-[#061A40]"
                    }`}
                  >
                    {member.role}
                  </button>
                ))}
              </nav>

              {/* Card that expands into details */}
              <div ref={panelRef} className="w-full max-w-[940px] will-change-transform">
                <div className="grid overflow-hidden rounded-[28px] border border-[#061A40]/10 bg-white shadow-[0_24px_60px_rgba(6,26,64,0.12)] lg:grid-cols-[0.9fr_1.1fr]">
                  {/* Visual: logo + role label (the card face) */}
                  <div
                    className="relative flex flex-col items-center justify-center bg-[#F4FAFF] p-8 sm:p-10"
                    onMouseMove={handlePanelMouseMove}
                    onMouseLeave={() => setMouseParallax({ x: 0, y: 0 })}
                  >
                    <div ref={visualRef} className="relative z-10 will-change-transform">
                      <div
                        className="transition-transform duration-300 ease-out"
                        style={{ transform: `translate(${mouseParallax.x * 14}px, ${mouseParallax.y * 14}px)` }}
                      >
                        <div className={reducedMotion ? "" : "team-float"}>
                          <div className="h-44 w-44 overflow-hidden rounded-full border border-[#061A40]/10 bg-white shadow-[0_20px_44px_rgba(6,26,64,0.18)] sm:h-72 sm:w-72">
                            <Image
                              src={activeMember.image}
                              alt="Salesforce Campus Club logo"
                              width={288}
                              height={288}
                              priority={activeIndex === 0}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    <p
                      ref={cardLabelRef}
                      className={`relative z-10 mt-6 text-center text-2xl font-black tracking-[-0.04em] ${reducedMotion ? "opacity-0" : ""}`}
                    >
                      {activeMember.role}
                      <span className="text-[#061A40]/15">.</span>
                    </p>
                    </div>
                  </div>

                  {/* Details revealed inside the card */}
                  <div ref={detailRef} className="flex flex-col justify-center p-6 will-change-transform sm:p-10 lg:p-12">
                    <span aria-hidden="true" className="h-1 w-12 rounded-full" style={{ backgroundColor: activeMember.accent }} />
                    <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB]">
                      Salesforce Campus Club
                    </p>
                    <h3 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                      {activeMember.role}
                      <span className="text-[#061A40]/15">.</span>
                    </h3>
                    <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#061A40]/40">
                      Responsibilities
                    </p>
                    <p className="mt-3 max-w-xl text-base leading-7 text-[#061A40]/65 sm:text-lg sm:leading-8">
                      {activeMember.description}
                    </p>
                    <dl className="mt-8 border-t border-[#061A40]/10 pt-6 text-sm">
                      <div>
                        <dt className="text-[8px] font-semibold uppercase tracking-[0.25em] text-[#061A40]/35">Club</dt>
                        <dd className="mt-1 font-semibold text-[#061A40]">Salesforce Campus Club</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <p
                  ref={hintRef}
                  className="mt-6 text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-[#061A40]/40"
                >
                  Keep scrolling to go inside the card
                </p>
              </div>
            </div>

            {/* Progress dots */}
            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Team member progress">
              {team.map((member, i) => (
                <button
                  key={`${member.number}-${member.role}`}
                  type="button"
                  onClick={() => scrollToMember(i)}
                  aria-label={`Go to ${member.role}`}
                  aria-current={i === activeIndex}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] ${
                    i === activeIndex ? "w-8 bg-[#0B5CAB]" : "w-2 bg-[#061A40]/20 hover:bg-[#061A40]/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TEAM PHILOSOPHY
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#061226] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        {/* Grid (scroll parallax) */}
        <div
          ref={philosophyBgRef}
          className="pointer-events-none absolute inset-0 opacity-[0.035] will-change-transform"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-[1400px]">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#69D7FF]">
            How we work
          </p>

          <h2
            className="
              mt-6
              max-w-5xl
              text-6xl
              font-black
              leading-[0.84]
              tracking-[-0.07em]
              sm:text-8xl
              lg:text-[7vw]
            "
          >
            NO ONE
            <br />
            <span className="pb-3 pr-4 text-[#69D7FF]">
              BUILDS ALONE.
            </span>
          </h2>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1fr_1fr]">
            <p className="max-w-xl text-lg leading-8 text-white/55 sm:text-xl">
              Every role contributes to the same goal: creating a community
              where students can learn from one another and actually build
              things together.
            </p>

            <p className="max-w-xl text-sm leading-7 text-white/30">
              From organizing a workshop to finding the right resource, from
              planning a hackathon to helping someone with their first
              Salesforce project, the club works because people contribute in
              different ways.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          RECRUITMENT CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
        <div ref={ctaGlowRef} aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 h-[560px] w-[560px] rounded-full bg-white/10 blur-[140px] will-change-transform" />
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

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-[9px] uppercase tracking-[0.35em] text-white/60">
            Recruitment in progress
          </p>

          <h2
            className="
              mt-5
              text-6xl
              font-black
              leading-[0.84]
              tracking-[-0.07em]
              sm:text-8xl
              lg:text-[7vw]
            "
          >
            YOUR ROLE.
            <br />
            <span className="pb-3 pr-4 text-[#BDEFFF]">
              YOUR IMPACT.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Our team is growing. Keep an eye out for recruitment updates and
            opportunities to take part in the next chapter of Salesforce
            Campus Club.
          </p>

          <Link
            href="https://forms.cloud.microsoft/r/uayWukJAGZ"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-8
              inline-flex
              items-center
              gap-4
              rounded-full
              bg-white
              px-7
              py-4
              text-sm
              font-bold
              text-[#061A40]
              transition
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-white
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#0B5CAB]
            "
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
