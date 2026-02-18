import React from "react";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";
import Timeline from "../portfolio/comp/timeline";
import { Camera, Globe2, MapPin, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Learn more about Robert Foley – a full-stack developer who values learning, building, and finding beauty in the everyday.",
  keywords: [
    "About",
    "About Robert Foley",
    "Full Stack Developer",
    "Developer Story",
    "Career Journey",
    "Web Developer",
  ],
  openGraph: {
    title: "About | Robert Foley - Full Stack Developer",
    description:
      "Developer, traveler, and photographer – learn more about the person behind the projects.",
    url: "https://robertfoley.dev/about",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "About Robert Foley - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Robert Foley - Full Stack Developer",
    description:
      "Developer, traveler, and photographer – learn more about the person behind the projects.",
    images: ["/profile.jpg"],
  },
  alternates: {
    canonical: "https://robertfoley.dev/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 pb-16 pt-6 sm:pt-10">
      <AnimatedSection className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <div className="relative space-y-6">
          <div className="pointer-events-none absolute -inset-6 -z-10 bg-gradient-to-tr from-[#cfff04]/12 via-transparent to-[#00ff88]/10 blur-3xl" />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
            About
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Hi, I&apos;m Robert.
          </h1>
          <div className="space-y-4 text-sm sm:text-base text-base-content/80 leading-relaxed">
            <p>
              I&apos;m a developer who values learning, building, and finding
              beauty in the everyday. While I&apos;m naturally reserved, my work
              speaks through the projects I create and the experiences I
              pursue—from coding elegant solutions to capturing moments through
              travel and photography.
            </p>
            <p>
              I believe in crafting thoughtful, functional applications while
              staying curious about the world around me. When I&apos;m not at my
              keyboard, you&apos;ll find me exploring new places, behind a
              camera, or diving into the next challenge.
            </p>
            <p className="italic text-sm text-base-content/70 border-l-2 border-[#cfff04]/60 pl-4 mt-2">
              &quot;Never let your memories be greater than your dreams.&quot;
              <br />— Douglas Ivester
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm text-base-content/80">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1">
              <Globe2 className="w-4 h-4 text-[#cfff04]" />
              <span>Traveler & lifelong learner</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1">
              <Camera className="w-4 h-4 text-[#cfff04]" />
              <span>Photography & storytelling</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              href="/travel"
              className="btn btn-sm rounded-full border-none bg-gradient-to-r from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_28px_rgba(207,255,4,0.6)] hover:from-[#cfff04] hover:to-[#ff6b35]"
            >
              Explore Travel
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/photography"
              className="btn btn-sm btn-ghost rounded-full border border-white/15 bg-black/40 backdrop-blur-md"
            >
              View Photographs
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 via-slate-900/90 to-black/95 p-1 shadow-[0_18px_70px_rgba(0,0,0,0.85)]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.7rem]">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#cfff04]/18 via-transparent to-[#00ff88]/22 mix-blend-screen" />
              <img
                src="/profile.jpg"
                alt="Robert Foley"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <div className="space-y-2 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
            Journey
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Career & Education Timeline
          </h2>
          <p className="max-w-2xl text-sm text-base-content/80">
            A path that weaves together communication-heavy roles, problem
            solving, and a growing focus on software—from finance and client
            work to full-stack development.
          </p>
        </div>
        <Timeline />
      </AnimatedSection>

      <AnimatedSection className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
          Beyond the Code
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-base-content/80 leading-relaxed">
          Travel and photography keep me grounded and curious. They remind me
          that good software should feel like a well-told story: clear,
          intentional, and focused on the experience of the person on the other
          side of the screen.
        </p>
      </AnimatedSection>
    </div>
  );
}
