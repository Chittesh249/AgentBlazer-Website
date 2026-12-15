import Link from "next/link";

const events = [
  {
    number: "01",
    type: "WORKSHOP",
    title: "Agentforce Workshop",
    description:
      "Hands-on sessions exploring Salesforce, Agentforce and AI-powered development.",
    large: true,
  },
  {
    number: "02",
    type: "BUILD",
    title: "Build Sessions",
    description:
      "Turn ideas into working projects through experimentation and collaboration.",
    large: false,
  },
  {
    number: "03",
    type: "COMMUNITY",
    title: "Community Meetups",
    description:
      "Learn together, share ideas and meet people who love building with technology.",
    large: false,
  },
];

export default function Events() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#061226] text-white"
    >
      {/* Grid background */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.16]
          [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)]
          [background-size:72px_72px]
        "
      />

      {/* Soft glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0879C9]/10 blur-[160px]" />

      <div className="relative mx-auto max-w-[1500px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16">

        {/* ───────────────── HEADER ───────────────── */}

        <div className="grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#69D7FF] sm:text-xs">
              Events &amp; experiences
            </p>

            <h2
              className="
                mt-5
                max-w-[950px]
                pb-3
                text-[15vw]
                font-black
                leading-[0.82]
                tracking-[-0.07em]
                sm:text-[11vw]
                md:text-[9vw]
                lg:text-[min(7.5vw,8rem)]
              "
            >
              WHAT&apos;S
              <br />

              <span
                className="
                  inline-block
                  bg-gradient-to-r
                  from-white
                  via-[#66D9FF]
                  to-[#8067F5]
                  bg-clip-text
                  pb-2
                  pr-4
                  text-transparent
                "
              >
                HAPPENING.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/55 lg:pb-5 lg:text-base">
            Workshops, build sessions and community experiences that turn
            curiosity into something real.
          </p>

        </div>


        {/* ───────────────── EVENT CARDS ───────────────── */}

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-2">

          {/* FEATURED CARD */}

          <article
            className="
              group
              relative
              overflow-hidden
              rounded-[2rem]
              border
              border-white/10
              bg-[#0A1B32]
              bg-gradient-to-br
              from-[#0C2340]
              to-[#0A1B32]
              p-8
              transition-all
              duration-500
              hover:border-[#42D5FF]/30
              hover:shadow-[0_30px_80px_-30px_rgba(0,161,224,0.45)]
              motion-safe:hover:-translate-y-1
              sm:p-12
              lg:row-span-2
            "
          >

            {/* Glow */}
            <div
              className="
                pointer-events-none
                absolute
                -right-32
                -top-32
                h-[450px]
                w-[450px]
                rounded-full
                bg-[#00A1E0]/15
                blur-[100px]
                transition-all
                duration-700
                group-hover:bg-[#00A1E0]/25
              "
            />

            <div className="relative flex h-full flex-col justify-between">

              <div>

                <div className="flex items-center justify-between">

                  <span className="text-xs tabular-nums text-white/40">
                    01
                  </span>

                  <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#42D5FF]">
                    WORKSHOP
                  </span>

                </div>

                <h3
                  className="
                    mt-10
                    max-w-xl
                    text-[clamp(2rem,10vw,3rem)]
                    font-black
                    leading-[0.9]
                    tracking-[-0.06em]
                    sm:mt-20
                    sm:text-6xl
                    lg:text-7xl
                  "
                >
                  AGENTFORCE
                  <br />
                  <span className="text-white/30">
                    WORKSHOP.
                  </span>
                </h3>

              </div>

              <div className="mt-8 flex flex-col gap-6 sm:mt-12 sm:flex-row sm:items-end sm:justify-between">

                <p className="max-w-md text-sm leading-6 text-white/60">
                  Hands-on sessions exploring Salesforce, Agentforce and
                  AI-powered development.
                </p>

                <Link
                  href="/events"
                  className="
                    group/cta
                    flex
                    w-fit
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-white/15
                    bg-white/[0.03]
                    px-5
                    py-3
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.3em]
                    text-white/75
                    transition-all
                    duration-300
                    hover:border-[#42D5FF]/40
                    hover:text-[#42D5FF]
                  "
                >
                  Explore
                  <span aria-hidden="true" className="text-sm transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
                </Link>

              </div>

            </div>
          </article>


          {/* SMALL CARDS */}

          {events.slice(1).map((event) => (
            <article
              key={event.number}
              className="
                group
                relative
                min-h-[230px]
                overflow-hidden
                rounded-[2rem]
                border
                border-white/10
                bg-[#0A1B32]
                p-8
                transition-all
                duration-500
                hover:border-white/20
                hover:shadow-[0_24px_60px_-28px_rgba(66,213,255,0.35)]
                motion-safe:hover:-translate-y-1
                sm:p-10
              "
            >

              {/* Top accent — inset and faded so the rounded corners don't clip it */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-10 top-0 h-px ${event.number === "02"
                    ? "bg-gradient-to-r from-transparent via-[#8067F5] to-transparent"
                    : "bg-gradient-to-r from-transparent via-[#42D5FF] to-transparent"
                  }`}
              />

              {/* Hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#00A1E0]/0 blur-[80px] transition-colors duration-700 group-hover:bg-[#00A1E0]/15"
              />

              <div className="relative flex h-full flex-col justify-between">

                <div className="flex items-center justify-between">

                  <span className="text-xs tabular-nums text-white/40">
                    {event.number}
                  </span>

                  <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/50">
                    {event.type}
                  </span>

                </div>

                <div className="mt-10 sm:mt-12">

                  <h3 className="text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                    {event.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-white/55">
                    {event.description}
                  </p>

                </div>

                <div className="mt-8 flex justify-end">

                  <span
                    aria-hidden="true"
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/10
                      text-white/30
                      transition-all
                      duration-300
                      group-hover:translate-x-1
                      group-hover:border-[#42D5FF]/40
                      group-hover:text-[#42D5FF]
                    "
                  >
                    →
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>


        {/* ───────────────── BOTTOM LINE ───────────────── */}

        <div className="mt-20 border-t border-white/10 pt-8">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="max-w-lg text-sm leading-6 text-white/45">
              Something new is always happening inside Salesforce Campus Club.
            </p>

            <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#42D5FF]">
              Learn • Build • Experiment
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
