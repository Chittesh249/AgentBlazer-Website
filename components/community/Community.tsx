import Image from "next/image";

const characters = [
  {
    name: "Appy",
    image: "/images/Appy.webp",
    position: "left-[4%] top-[25%]",
    size: "h-40 w-40 sm:h-52 sm:w-52",
  },
  {
    name: "Astro",
    image: "/images/Astro.webp",
    position: "left-[20%] top-[8%]",
    size: "h-36 w-36 sm:h-48 sm:w-48",
  },
  {
    name: "Codey",
    image: "/images/Codey.webp",
    position: "right-[18%] top-[8%]",
    size: "h-36 w-36 sm:h-48 sm:w-48",
  },
  {
    name: "Einstein",
    image: "/images/Einstein.webp",
    position: "right-[3%] top-[28%]",
    size: "h-40 w-40 sm:h-52 sm:w-52",
  },
  {
    name: "Ruth",
    image: "/images/Ruth.webp",
    position: "left-[38%] bottom-[2%]",
    size: "h-40 w-40 sm:h-52 sm:w-52",
  },
];

export default function Community() {
  return (
    <section
      id="community"
      className="relative overflow-hidden bg-[#F7F4EE] text-[#141B2A]"
    >
      {/* Background glow */}
      

      {/* Decorative grid */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.3]
          [background-image:linear-gradient(rgba(6,26,64,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,26,64,0.05)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      <div className="relative mx-auto max-w-[1600px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-36">

        {/* =================================================
            HEADER
        ================================================= */}

        <div data-reveal className="flex items-end justify-between">

          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0B5CAB] sm:text-xs">
              The people behind the ideas
            </p>

            <h2 data-parallax="0.1"
                className="mt-5 max-w-full overflow-visible pb-4 text-[13vw] font-black leading-[0.9] tracking-[-0.06em] sm:text-[14vw] md:text-[12vw] lg:text-[9vw]">
                THE
                <br />

                <span className="inline-block max-w-full text-[#1E4E9C] pb-3 pr-4">
                    COMMUNITY.
                </span>
            </h2>

          </div>

          <p className="mb-2 hidden max-w-xs text-right text-sm leading-6 text-[#141B2A]/40 lg:block">
            A community built around curiosity, collaboration and the
            willingness to create something new.
          </p>

        </div>


        {/* =================================================
            CHARACTER SPACE
        ================================================= */}

        <div data-reveal className="relative mt-12 min-h-[680px] sm:min-h-[780px]">

          {/* Central circle */}

          <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0B5CAB]/10 bg-white/60 shadow-[0_30px_100px_rgba(3,45,96,0.08)] backdrop-blur-sm sm:h-[390px] sm:w-[390px]" />

          <div className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4A90D9]/10 sm:h-[300px] sm:w-[300px]" />


          {/* Central text */}

          <div className="absolute left-1/2 top-1/2 z-20 w-[250px] -translate-x-1/2 -translate-y-1/2 text-center sm:w-[330px]">

            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0B5CAB]">
              One community
            </p>

            <h3 className="mt-4 text-3xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
              DIFFERENT
              <br />
              IDEAS.
              <br />
              <span className="text-[#0B5CAB]">
                ONE
              </span>{" "}
              COMMUNITY.
            </h3>

          </div>


          {/* Connecting lines */}

          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[1px] w-[70%] -translate-x-1/2 bg-white/10 sm:block" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[70%] w-[1px] -translate-y-1/2 bg-white/10 sm:block" />


          {/* Characters */}

          {characters.map((character, ci) => (
            <div
              key={character.name}
              className={`absolute ${character.position} z-10 hidden sm:block`}
            >

              <div className="group relative">

                <Image
                  src={character.image}
                  alt={character.name}
                  width={300}
                  height={300}
                  style={{ animationDelay: `${ci * 0.8}s` }}
                  className={`
                    mascot-float
                    ${character.size}
                    object-contain
                    drop-shadow-[0_20px_25px_rgba(3,45,96,0.15)]
                    transition-all
                    duration-700
                    group-hover:-translate-y-4
                    group-hover:scale-105
                  `}
                />

                {/* Name */}

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-full border border-[#141B2A]/10 bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#141B2A]/50 opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {character.name}
                </div>

              </div>

            </div>
          ))}


          {/* Mobile character row */}

          <div className="absolute bottom-0 left-1/2 flex w-full -translate-x-1/2 justify-center sm:hidden">

            <div className="flex items-end gap-1">

              {characters.map((character, ci) => (
                <Image
                  key={character.name}
                  src={character.image}
                  alt={character.name}
                  width={120}
                  height={120}
                  style={{ animationDelay: `${ci * 0.7}s` }}
                  className="mascot-float h-20 w-20 object-contain"
                />
              ))}

            </div>

          </div>

        </div>


        {/* =================================================
            BOTTOM
        ================================================= */}

        <div className="border-t border-[#141B2A]/10 pt-7">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <p className="max-w-xl text-sm leading-6 text-[#141B2A]/45">
              Technology becomes more meaningful when people learn, experiment
              and build together.
            </p>

            <div className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#0B5CAB]">

              <span className="h-2 w-2 rounded-full bg-[#4A90D9]" />

              Learn together • Build together

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
