"use client";

import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-[100svh] items-center justify-center overflow-x-clip bg-[#0A0F1D] px-6 py-28 text-white">
          <div className="w-full max-w-3xl text-center">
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
              The whole site failed to load. Try again, or come back in a
              moment — the club will still be here.
            </p>

            <div className="mt-10">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#141B2A] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
              >
                Try again
                <span aria-hidden="true">→</span>
              </button>
            </div>
            {error?.digest ? (
              <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/25">
                Reference {error.digest}
              </p>
            ) : null}
          </div>
        </main>
      </body>
    </html>
  );
}
