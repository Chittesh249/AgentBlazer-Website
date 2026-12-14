import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/components/footer/Footer";
import SiteHeader from "@/components/header/SiteHeader";

import { pastEvents } from "../data";

const FORMS_URL = "https://forms.cloud.microsoft/r/uayWukJAGZ";

export const dynamicParams = false;

export function generateStaticParams() {
  return pastEvents.map((event) => ({ slug: event.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = pastEvents.find((item) => item.slug === slug);

  if (!event) {
    return {
      title: "Past event not found",
      description: "This past Salesforce Campus Club event could not be found.",
    };
  }

  return {
    title: event.title,
    description: event.description,
  };
}

export default async function PastEventPage({ params }: Props) {
  const { slug } = await params;
  const index = pastEvents.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const event = pastEvents[index];
  const nextEvent = pastEvents[(index + 1) % pastEvents.length];

  return (
    <main className="overflow-x-clip bg-[#0A0F1D] text-white">
      <SiteHeader />

      <section className="px-6 pb-20 pt-32 sm:px-10 lg:px-16 lg:pt-36">
        <div className="mx-auto max-w-[1100px]">
          <Link
            href="/events"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 transition duration-300 hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
          >
            <span aria-hidden="true">←</span>
            All events
          </Link>

          <div
            className="relative mt-8 flex h-44 items-end overflow-hidden rounded-[28px] p-6 sm:h-56 sm:p-10"
            style={{ backgroundColor: event.accent, color: event.accentText }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-4 select-none text-4xl font-black uppercase leading-none opacity-20 sm:text-7xl"
            >
              {event.type}
            </span>
            <p className="relative text-[10px] font-bold uppercase tracking-[0.35em] opacity-80">
              {event.when} · {event.type}
            </p>
          </div>

          <div className="mt-10">
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.35em]"
              style={{ color: event.accent }}
            >
              Past event
            </p>
            <h1 className="mt-3 text-balance text-4xl font-black leading-[0.95] tracking-[-0.06em] sm:text-6xl">
              {event.title}
            </h1>

            <dl className="mt-8 grid max-w-md grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
              <div>
                <dt className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/35">
                  Type
                </dt>
                <dd className="mt-1 font-semibold text-white">{event.type}</dd>
              </div>
              <div>
                <dt className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/35">
                  When
                </dt>
                <dd className="mt-1 font-semibold text-white">{event.when}</dd>
              </div>
            </dl>

            <p className="mt-8 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              {event.description}
            </p>

            <ul className="mt-8 space-y-2.5">
              {event.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm leading-6 text-white/60 sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: event.accent }}
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link
                href={FORMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0D1526] transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
              >
                Register
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <nav
            aria-label="Past event navigation"
            className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-stretch sm:justify-between"
          >
            <Link
              href="/events"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 transition duration-300 hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
            >
              <span aria-hidden="true">←</span>
              Back to events
            </Link>

            <Link
              href={`/events/${nextEvent.slug}`}
              aria-label={`Next past event: ${nextEvent.title}`}
              className="group flex min-h-11 flex-1 items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-[#111A2E] px-5 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D] sm:max-w-md"
            >
              <span>
                <span
                  className="block text-[9px] font-semibold uppercase tracking-[0.3em]"
                  style={{ color: nextEvent.accent }}
                >
                  Next past event
                </span>
                <span className="mt-1.5 block text-base font-black leading-tight tracking-[-0.03em] text-white">
                  {nextEvent.title}
                </span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-white/60 transition duration-300 group-hover:translate-x-0.5 group-hover:text-white">
                →
              </span>
            </Link>
          </nav>
        </div>
      </section>

      <Footer />
    </main>
  );
}
