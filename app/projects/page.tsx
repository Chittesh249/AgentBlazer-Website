"use client";

import Link from "next/link";
import { useState } from "react";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";
import ParallaxDriver from "@/components/parallax/ParallaxDriver";
import { projects } from "./data";
import RevealDriver from "@/components/parallax/RevealDriver";

const filterOptions = ["ALL", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const filteredArchive =
    activeFilter === "ALL"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <main className="overflow-x-clip bg-[#0A0F1D] text-white">
      <RevealDriver />
      <ParallaxDriver />
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative mx-auto max-w-[1500px] px-6 pb-20 pt-32 sm:px-10 lg:px-16 lg:pb-24">
          <div className="flex items-center gap-3" data-parallax="0.06">
            <span className="h-px w-10 bg-[#4A90D9]" />
            <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 sm:text-[10px]">
              Salesforce Campus Club Builds
            </span>
          </div>

          <div className="mt-9 grid items-end gap-8 lg:grid-cols-[1fr_0.4fr]" data-parallax="0.08" data-reveal>
            <h1 className="text-[16vw] font-black leading-[0.78] tracking-[-0.08em] sm:text-[12vw] lg:text-[9vw]">
              IDEAS
              <br />
              <span className="pb-3 pr-4 text-[#8FB8EE]">BECOME</span>
              <br />
              REAL.
            </h1>

            <p className="max-w-md pb-2 text-sm leading-7 text-white/40 sm:text-base">
              Projects built by students who experiment, collaborate and turn
              ideas into something they can actually point to.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          ARCHIVE — every other build, filterable by tag.
          Scales to any number of projects.
      ===================================================== */}
      <section className="relative bg-[#0D1526] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between" data-reveal>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE]">
                Archive
              </p>
              <h2 className="mt-3 text-5xl font-black leading-none tracking-[-0.05em] sm:text-6xl" data-parallax="0.06">
                MORE BUILDS.
              </h2>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30">
                {String(filteredArchive.length).padStart(2, "0")} projects
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by tag">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2.5 text-[10px] font-semibold tracking-[0.18em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1526] ${
                    activeFilter === filter
                      ? "border-[#8FB8EE]/60 bg-[#4A90D9]/15 text-[#8FB8EE]"
                      : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {filteredArchive.length === 0 ? (
            <p className="mt-8 rounded-[24px] border border-dashed border-white/15 px-6 py-10 text-center text-sm text-white/40" role="status">
              No builds with this tag yet — try another filter.
            </p>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
              {filteredArchive.map((project) => (
                <article
                  key={project.slug}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#111A2E] transition duration-300 hover:-translate-y-1 hover:border-white/25"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.title}`}
                    className="relative flex h-32 shrink-0 items-end overflow-hidden p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-inset"
                    style={{ backgroundColor: project.accent, color: project.accentText }}
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2 select-none text-4xl font-black uppercase leading-none opacity-15 sm:text-6xl">
                      {project.category}
                    </span>
                    <h3 className="relative text-2xl font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-3xl">
                      {project.title}
                    </h3>
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.3em] opacity-70" style={{ color: project.accent }}>
                      {project.category}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/60">{project.description}</p>

                    <ul className="mt-4 space-y-2">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-[13px] leading-5 text-white/45">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Project tags">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 px-2.5 py-1 text-[8px] font-semibold tracking-[0.18em] text-white/45"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 sm:px-10 lg:px-16">
        <div className="relative mx-auto max-w-4xl text-center" data-parallax="0.06">
          <p className="text-[9px] uppercase tracking-[0.35em] text-white/55">
            Have an idea?
          </p>

          <h2 className="mt-5 text-6xl font-black leading-[0.84] tracking-[-0.07em] sm:text-8xl lg:text-[7vw]">
            BUILD
            <br />
            <span className="pb-3 pr-3 text-[#A8C8F0]">SOMETHING.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            Find a team, experiment and turn your idea into something real
            with Salesforce Campus Club.
          </p>

          <Link
            href="https://forms.cloud.microsoft/r/uayWukJAGZ"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#141B2A] transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B5CAB]"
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
