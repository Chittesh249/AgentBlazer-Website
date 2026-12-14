"use client";

import { useEffect } from "react";
import Link from "next/link";

import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/footer/Footer";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="overflow-x-clip bg-[#0A0F1D] text-white">
      <SiteHeader />

      <section className="relative flex min-h-[92svh] items-center justify-center overflow-hidden px-6 py-28">
        {/* Grid */}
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
        <div className="relative mx-auto w-full max-w-3xl text-center">
          <p aria-hidden="true" className="select-none text-[30vw] font-black leading-[0.8] tracking-[-0.06em] text-white/[0.06] sm:text-[20vw] lg:text-[13rem]">
            !
          </p>

          <p className="-mt-[13vw] text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE] sm:-mt-20">
            Something went wrong
          </p>

          <h1 className="mt-5 text-5xl font-black leading-[0.9] tracking-[-0.05em] sm:text-7xl">
            WE HIT A
            <br />
            <span className="text-[#8FB8EE]">SNAG.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/50 sm:text-base">
            This page failed to load. Try again, or head back home and jump
            into what is happening at the club instead.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#141B2A] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
            >
              Try again
              <span aria-hidden="true">→</span>
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white/80 transition duration-300 hover:border-[#8FB8EE]/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
            >
              Go home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
