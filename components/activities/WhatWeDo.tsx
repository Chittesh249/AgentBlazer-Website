"use client";

import { useState } from "react";
import Link from "next/link";

const activities = [
  {
    number: "01",
    title: "LEARN",
    description:
      "Explore Salesforce, Agentforce, AI and emerging technologies through workshops, sessions and hands-on learning.",
    tags: ["WORKSHOPS", "TRAILHEAD", "SESSIONS"],
  },
  {
    number: "02",
    title: "BUILD",
    description:
      "Turn ideas into working projects by experimenting, developing and solving real-world problems together.",
    tags: ["PROJECTS", "AI", "AGENTFORCE"],
  },
  {
    number: "03",
    title: "COMPETE",
    description:
      "Take ideas beyond the classroom through hackathons, challenges and technical competitions.",
    tags: ["HACKATHONS", "CHALLENGES", "COMPETITIONS"],
  },
  {
    number: "04",
    title: "CONNECT",
    description:
      "Meet people who are curious about technology, exchange ideas and grow together as a community.",
    tags: ["COMMUNITY", "MENTORSHIP", "COLLABORATION"],
  },
];

export default function WhatWEDo() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden bg-[#0A0F1D] text-white"
    >
      {/* Background glow */}
      

      

      {/* Subtle grid */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.035]
          [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      <div className="relative mx-auto max-w-[1600px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-36">

        {/* =================================================
            HEADER
        ================================================= */}

        <div data-reveal className="grid gap-8 lg:grid-cols-[1fr_0.7fr]">

          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8FB8EE] sm:text-xs">
              How we grow
            </p>

            <h2 data-parallax="0.08" className="mt-5 text-[17vw] font-black leading-[0.9] tracking-[-0.08em] sm:text-[13vw] lg:text-[9vw] pb-2">
                WHAT
                <br />

                <span className="inline-block text-[#8FB8EE] pb-2 pr-3">
                    WE DO.
                </span>
            </h2>

          </div>

          <div className="flex items-end lg:pb-5">

            <p className="max-w-md text-sm leading-7 text-white/45 sm:text-base">
              Salesforce Campus Club is built around learning through action. From
              workshops and experiments to projects and competitions, there is
              always something to explore.
            </p>

          </div>

        </div>


        {/* =================================================
            ACTIVITIES
        ================================================= */}

        <div data-reveal className="mt-20 border-t border-white/10">

          {activities.map((activity, index) => {
            const isActive = active === index;

            return (
              <button
                key={activity.number}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className="group block w-full border-b border-white/10 text-left"
              >
                <div
                  className={`
                    relative
                    grid
                    gap-6
                    py-8
                    transition-all
                    duration-500
                    sm:py-10
                    lg:grid-cols-[100px_1fr_0.8fr]
                    lg:items-center
                    lg:gap-10
                    lg:py-12
                    ${
                      isActive
                        ? "lg:pl-5"
                        : "lg:pl-0"
                    }
                  `}
                >

                  {/* Number */}

                  <span
                    className={`
                      text-xs font-medium tracking-[0.2em] transition-colors duration-300
                      ${
                        isActive
                          ? "text-[#8FB8EE]"
                          : "text-[#8FB8EE] lg:text-white/20"
                      }
                    `}
                  >
                    {activity.number}
                  </span>


                  {/* Title */}

                  <h3
                    className={`
                      text-5xl font-black tracking-[-0.05em] transition-all duration-500
                      sm:text-6xl
                      lg:text-7xl
                      ${
                        isActive
                          ? "translate-x-1 text-white"
                          : "text-white lg:translate-x-0 lg:text-white/30"
                      }
                    `}
                  >
                    {activity.title}
                  </h3>


                  {/* Description */}

                  <div
                    className={`
                      max-w-md transition-all duration-500
                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-100 lg:opacity-40"
                      }
                    `}
                  >

                    <p className="text-sm leading-6 text-white/55">
                      {activity.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                      {activity.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`
                            rounded-full
                            border
                            px-3
                            py-1.5
                            text-[8px]
                            font-semibold
                            tracking-[0.18em]
                            transition-colors
                            ${
                              isActive
                                ? "border-[#8FB8EE]/20 bg-[#8FB8EE]/5 text-[#8FB8EE]"
                                : "border-[#8FB8EE]/20 bg-[#8FB8EE]/5 text-[#8FB8EE] lg:border-white/10 lg:bg-transparent lg:text-white/25"
                            }
                          `}
                        >
                          {tag}
                        </span>
                      ))}

                    </div>

                  </div>


                </div>
              </button>
            );
          })}

        </div>


        {/* =================================================
            BOTTOM STATEMENT
        ================================================= */}

        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[10px] uppercase tracking-[0.3em] text-white/25">
            Community • Collaboration • Growth
          </p>

          <Link href="/events" className="inline-flex min-h-[44px] max-w-sm items-center text-xs leading-5 text-white/30 transition hover:text-[#8FB8EE] sm:text-right">
            Every activity is an opportunity to discover something new. →
          </Link>

        </div>

      </div>
    </section>
  );
}
