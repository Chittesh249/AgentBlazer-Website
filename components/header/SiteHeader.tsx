"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/navbar/Navbar";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navbar open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* =====================================================
          HEADER BAR
      ===================================================== */}
      <header className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#8FB8EE]/50 bg-[#4A90D9]/10">
            <Image
              src="/images/club logo.jpg"
              alt="Salesforce Campus Club Logo"
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm font-bold tracking-tight text-white">
            Salesforce <span className="text-[#8FB8EE]">Campus Club</span>
          </p>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {[
            { label: "About", href: "/about" },
            { label: "Events", href: "/events" },
            { label: "Projects", href: "/projects" },
            { label: "Team", href: "/team" },
            { label: "Join", href: "/join" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96A]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="
            group
            flex
            items-center
            gap-3
            rounded-full
            border
            border-white/15
            bg-white/5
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
    </>
  );
}
