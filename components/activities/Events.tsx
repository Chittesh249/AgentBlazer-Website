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
      className="relative overflow-hidden bg-[#0D1526] text-white"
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
      

      <div className="relative mx-auto max-w-[1500px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16">

        {/* ───────────────── HEADER ───────────────── */}

        <div data-reveal className="grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">

          <div>
            <h2 data-parallax="0.08"
              className="
                mt-6
                max-w-[950px]
                pb-3
                text-[15vw]
                font-black
                leading-[0.82]
                tracking-[-0.07em]
                sm:text-[11vw]
                md:text-[9vw]
                lg:text-[7.5vw]
              "
            >
              WHAT&apos;S
              <br />

              <span
                className="
                  inline-block
                  text-[#8FB8EE]
                  pb-2
                  pr-4
                 
                "
              >
                HAPPENING.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/45 lg:pb-5 lg:text-base">
            Workshops, build sessions and community experiences that turn
            curiosity into something real.
          </p>

        </div>


        {/* ───────────────── EVENT CARDS ───────────────── */}

        <div data-reveal className="mt-20 grid gap-5 lg:grid-cols-2">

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
              p-8
              transition-all
              duration-500
              hover:-translate-y-1
              hover:border-[#8FB8EE]/30
              sm:p-12
              lg:row-span-2
            "
          >

            {/* Glow */}
            

            <div className="relative flex h-full flex-col justify-between">

              <div>

                <div className="flex items-center justify-between">

                  <span className="text-xs text-white/25">
                    01
                  </span>

                  <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE]">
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
                  <span className="text-white/25">
                    WORKSHOP.
                  </span>
                </h3>

              </div>

              <div className="mt-8 flex flex-col gap-6 sm:mt-12 sm:flex-row sm:items-end sm:justify-between">

                <p className="max-w-md text-sm leading-6 text-white/40">
                  Hands-on sessions exploring Salesforce, Agentforce and
                  AI-powered development.
                </p>

                <Link href="/events"
                  className="
                    flex
                    min-h-[44px]
                    w-fit
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-white/10
                    px-5
                    py-3
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.3em]
                    text-white/60
                    transition-all
                    duration-300
                    hover:border-[#8FB8EE]/40
                    hover:text-[#8FB8EE]
                  "
                >
                  Explore
                  <span className="text-sm">→</span>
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
                hover:-translate-y-1
                hover:border-white/20
                sm:p-10
              "
            >

              {/* Top accent */}
              <div
                className={`absolute left-0 right-0 top-0 h-[2px] ${event.number === "02"
                    ? "bg-[#1E4E9C]"
                    : "bg-[#4A90D9]"
                  }`}
              />

              <div className="flex h-full flex-col justify-between">

                <div className="flex items-center justify-between">

                  <span className="text-xs text-white/25">
                    {event.number}
                  </span>

                  <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/35">
                    {event.type}
                  </span>

                </div>

                <div className="mt-12">

                  <h3 className="text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                    {event.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-white/35">
                    {event.description}
                  </p>

                </div>

                <div className="mt-8 flex justify-end">

                  <Link
                    href="/events"
                    aria-label={`Explore ${event.title} events`}
                    className="
                      flex
                      h-11
                      w-11
                      min-h-[44px]
                      min-w-[44px]
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/10
                      text-white/30
                      transition-all
                      duration-300
                      group-hover:border-[#8FB8EE]/40
                      group-hover:text-[#8FB8EE]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE]
                    "
                  >
                    →
                  </Link>

                </div>

              </div>

            </article>
          ))}

        </div>


        {/* ───────────────── BOTTOM LINE ───────────────── */}

        <div className="mt-20 border-t border-white/10 pt-8">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="max-w-lg text-sm leading-6 text-white/30">
              Something new is always happening inside Salesforce Campus Club.
            </p>

            <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE]">
              Learn • Build • Experiment
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
