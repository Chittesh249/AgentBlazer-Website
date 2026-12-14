import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";
import ParallaxDriver from "@/components/parallax/ParallaxDriver";
import { projects } from "../data";
import RevealDriver from "@/components/parallax/RevealDriver";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const previousProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main className="overflow-x-clip bg-[#0A0F1D] text-white">
      <RevealDriver />
      <ParallaxDriver />
      <SiteHeader />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-[1400px] px-6 pb-16 pt-32 sm:px-10 lg:px-16 lg:pb-20">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 transition duration-300 hover:text-[#8FB8EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
          >
            <span aria-hidden="true">←</span>
            All projects
          </Link>

          <div
            className="relative mt-8 overflow-hidden rounded-[24px] p-6 sm:p-10 lg:p-12"
            style={{ backgroundColor: project.accent, color: project.accentText }}
            data-reveal
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 select-none whitespace-nowrap text-4xl font-black uppercase leading-none opacity-15 sm:right-6 sm:top-6 sm:text-7xl"
            >
              {project.category}
            </span>
            <p className="relative text-[10px] font-semibold uppercase tracking-[0.35em] opacity-70">
              {project.category} · Salesforce Campus Club Build
            </p>
            <h1 className="relative mt-4 max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
          </div>

          <div data-reveal>
            <p className="mt-8 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5" aria-label="Project tags">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          HIGHLIGHTS + HOW IT WAS BUILT
      ===================================================== */}
      <section className="relative bg-[#0D1526] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-5 lg:grid-cols-2">
          <div
            className="rounded-[24px] border border-white/10 bg-[#111A2E] p-6 sm:p-8"
            data-reveal
          >
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.35em]"
              style={{ color: project.accent }}
            >
              Highlights
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-none tracking-[-0.04em] sm:text-4xl">
              What it shows.
            </h2>
            <ul className="mt-6 space-y-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-6 text-white/60"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accent }}
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-[24px] border border-white/10 bg-[#111A2E] p-6 sm:p-8"
            data-reveal
          >
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.35em]"
              style={{ color: project.accent }}
            >
              How it was built
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-none tracking-[-0.04em] sm:text-4xl">
              Idea to build.
            </h2>
            <ol className="mt-6 space-y-5">
              {project.buildSteps.map((step, stepIndex) => (
                <li key={step} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-sm font-black leading-6"
                    style={{ color: project.accent }}
                  >
                    {String(stepIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-6 text-white/60">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <nav
          aria-label="More projects"
          className="mx-auto mt-5 grid max-w-[1400px] gap-5 sm:grid-cols-2"
          data-reveal
        >
          <Link
            href={`/projects/${previousProject.slug}`}
            className="group flex min-h-11 flex-col rounded-[24px] border border-white/10 bg-[#111A2E] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1526]"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
              ← Previous project
            </span>
            <span
              className="mt-4 text-[9px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: previousProject.accent }}
            >
              {previousProject.category}
            </span>
            <span className="mt-2 text-2xl font-black uppercase leading-[0.95] tracking-[-0.04em]">
              {previousProject.title}
            </span>
            <span className="mt-3 text-sm leading-6 text-white/50">
              {previousProject.description}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex min-h-11 flex-col rounded-[24px] border border-white/10 bg-[#111A2E] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1526]"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
              Next project →
            </span>
            <span
              className="mt-4 text-[9px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: nextProject.accent }}
            >
              {nextProject.category}
            </span>
            <span className="mt-2 text-2xl font-black uppercase leading-[0.95] tracking-[-0.04em]">
              {nextProject.title}
            </span>
            <span className="mt-3 text-sm leading-6 text-white/50">
              {nextProject.description}
            </span>
          </Link>
        </nav>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 sm:px-10 lg:px-16">
        <div className="relative mx-auto max-w-4xl text-center" data-reveal>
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
            className="mt-8 inline-flex min-h-11 items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#141B2A] transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B5CAB]"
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
