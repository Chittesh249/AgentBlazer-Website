"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Navbar from "../navbar/Navbar";


export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const titleMouseRef = useRef<HTMLDivElement | null>(null);
  const orbitMouseRef = useRef<HTMLDivElement | null>(null);
  const astroMouseRef = useRef<HTMLDivElement | null>(null);

  const mouseRafRef = useRef(0);
  const pendingMouseRef = useRef({ x: 0, y: 0 });

  // rAF-throttled: at most one style pass per frame, however fast the mouse moves.
  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pendingMouseRef.current = {
      x: (((event.clientX - rect.left) / rect.width) - 0.5) * 2,
      y: (((event.clientY - rect.top) / rect.height) - 0.5) * 2,
    };
    if (mouseRafRef.current) return;
    mouseRafRef.current = requestAnimationFrame(() => {
      mouseRafRef.current = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const { x, y } = pendingMouseRef.current;
      if (orbitMouseRef.current) orbitMouseRef.current.style.transform = `translate(${(-x * 14).toFixed(1)}px, ${(-y * 10).toFixed(1)}px)`;
      if (astroMouseRef.current) astroMouseRef.current.style.transform = `translate(${(x * 22).toFixed(1)}px, ${(y * 16).toFixed(1)}px)`;
      if (titleMouseRef.current) titleMouseRef.current.style.transform = `translate(${(-x * 8).toFixed(1)}px, ${(-y * 6).toFixed(1)}px)`;
    });
  };

  return (
    <main id="home" onMouseMove={handleMouseMove} className="relative min-h-screen overflow-x-clip bg-[#0A0F1D] text-white">
      

      

      <div className="pointer-events-none absolute inset-0 opacity-[0.035]
          [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      <header className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-6 py-6 sm:px-10 lg:px-14">

        <div className="flex items-center gap-3">

          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#8FB8EE]/50 bg-[#4A90D9]/10">
            <Image
              src="/images/club logo.jpg"
              alt="Salesforce Campus Club Logo"
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-bold tracking-tight">
              Salesforce <span className="text-[#8FB8EE]">Campus Club</span>
            </p>

          </div>

        </div>

        {/* Desktop inline nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {[
            { label: "About", href: "/about" },
            { label: "Events", href: "/events" },
            { label: "Projects", href: "/projects" },
            { label: "Team", href: "/team" },
            { label: "Join", href: "/join" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB8EE]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="
            group
            flex
            items-center
            gap-3
            rounded-full
            border
            border-white/15
            bg-white/5
            min-h-[44px]
            px-4
            py-2.5
            backdrop-blur-md
            transition
            duration-300
            hover:border-[#8FB8EE]/50
            hover:bg-white/10
          "
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition group-hover:text-white">
            Menu
          </span>

          <span className="flex flex-col gap-1.5">
            <span className="h-px w-5 bg-white" />
            <span className="ml-1 h-px w-4 bg-[#8FB8EE]" />
          </span>
        </button>

      </header>


      <section className="relative z-10 flex min-h-screen items-center">

        <div className="mx-auto grid w-full max-w-[1600px] items-center px-6 pb-20 pt-28 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16">

          <div className="relative z-20" data-parallax="0.1">

            {/* Small label */}
            
            <div className="mb-8 flex items-center gap-3">

                <span className="h-px w-8 bg-[#4A90D9]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/40 sm:text-xs">
                Amrita Vishwa Vidyapeetham, Coimbatore Campus
              </span>

            </div>


            {/* Main typography */}
            <div ref={titleMouseRef} className="transition-transform duration-300 ease-out will-change-transform">
              <p className="mb-1 text-sm font-medium uppercase tracking-[0.35em] text-[#8FB8EE]">
                Welcome to
              </p>
              <h1 className="font-sans text-[12.5vw] font-black leading-[0.82] tracking-[-0.06em] sm:text-[9.5vw] lg:text-[6.2vw]">
                SALESFORCE
              </h1>
              <h1 className="ml-[4vw] text-[#8FB8EE] pb-2 font-sans text-[12vw] font-black leading-[0.86] tracking-[-0.06em] sm:text-[9vw] lg:text-[5.8vw]">
                CAMPUS CLUB
              </h1>
            </div>


            {/* Description */}
            <p className="mt-10 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              Empowering the next generation of{" "}
              <span className="text-white/80">AI</span> &{" "}
              <span className="text-white/80">Salesforce</span> innovators
              through community, collaboration and growth.
            </p>


            {/* Explore button */}
            <a
              href="#about"
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-4
                rounded-full
                border
                border-white/20
                bg-white/[0.06]
                px-5
                py-3
                backdrop-blur-md
                transition
                duration-300
                hover:border-[#8FB8EE]/60
                hover:bg-[#4A90D9]/10
              "
            >

              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Explore the Club
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0A0F1D] transition duration-300 group-hover:translate-x-1">
                →
              </span>

            </a>

          </div>


          {/* =================================================
              RIGHT — ASTRO
          ================================================= */}

          <div className="relative mt-10 flex h-[450px] items-center justify-center lg:mt-0 lg:h-[650px]" data-parallax="-0.05">

            {/* Outer glow */}
            

            <div ref={orbitMouseRef} className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out will-change-transform">
            {/* Orbit */}
            <div className="absolute h-[340px] w-[340px] rounded-full border border-white/[0.08] sm:h-[480px] sm:w-[480px]" />

            <div className="absolute h-[250px] w-[250px] rounded-full border border-[#4A90D9]/20 sm:h-[370px] sm:w-[370px]" />


            {/* Small orbit dots */}
            <div className="absolute right-[17%] top-[22%] h-2 w-2 rounded-full bg-[#8FB8EE] shadow-[0_0_20px_#8FB8EE]" />

            <div className="absolute bottom-[23%] left-[17%] h-1.5 w-1.5 rounded-full bg-[#1B96FF] shadow-[0_0_15px_#1B96FF]" />


            {/* Astro */}
            <div ref={astroMouseRef} className="transition-transform duration-300 ease-out will-change-transform">
            <div className="relative z-10 transition duration-700 hover:scale-105">

              <Image
                src="/images/Astro.webp"
                alt="Astro"
                width={600}
                height={600}
                priority
                className="
                  h-[350px]
                  w-[350px]
                  object-contain
                  drop-shadow-[0_35px_50px_rgba(0,0,0,0.45)]
                  sm:h-[470px]
                  sm:w-[470px]
                  lg:h-[590px]
                  lg:w-[590px]
                "
              />

            </div>
            </div>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM
      ===================================================== */}

      <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between sm:left-10 sm:right-10 lg:left-16 lg:right-16">

        <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
          Community • Collaboration • Growth
        </p>

        <div className="flex items-center gap-3">

          <span className="hidden text-[9px] uppercase tracking-[0.3em] text-white/25 sm:block">
            Explore
          </span>

          <span className="flex h-8 w-8 animate-bounce items-center justify-center rounded-full border border-white/10 text-xs text-white/50">
            ↓
          </span>

        </div>

      </div>


        
    
      <Navbar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

    </main>
  );
}
