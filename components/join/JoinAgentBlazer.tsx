
export default function JoinAgentblazer() {
  return (
    <section
      id="join"
      className="relative overflow-hidden bg-[#0B5CAB] px-6 py-24 sm:px-10 md:py-28 lg:px-16"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
        }}
      />

      {/* Glows */}
      

      

      {/* Content */}
      <div data-reveal className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-white/70">
          SALESFORCE CAMPUS CLUB
        </p>

        <h2 data-parallax="0.08" className="max-w-5xl text-[clamp(3.5rem,9vw,8.5rem)] font-black leading-[0.9] tracking-[-0.06em] text-white">
          READY TO
          <br />
          <span className="text-[#8FB8EE] pb-2 pr-3">
            BUILD?
          </span>
        </h2>

        <p className="mt-8 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
          Learn together. Build real projects. Compete, connect and grow
          with the Salesforce Campus Club community.
        </p>

        <a
          href="https://forms.cloud.microsoft/r/uayWukJAGZ"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-wide text-[#141B2A] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          JOIN SALESFORCE CAMPUS CLUB
          <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
