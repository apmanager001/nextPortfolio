import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import AnimatedSection from "./components/AnimatedSection";
import ProjectGrid from "./components/ProjectGrid";
import SkillsGrid from "./components/SkillsGrid";
import Timeline from "./components/Timeline";
import { projects } from "./portfolio/projects";

export const metadata = {
  title: "Full-Stack Developer & Creative Problem Solver",
  description:
    "Portfolio of Robert Foley – full-stack developer building beautiful, functional web experiences with Next.js, React, and modern tooling.",
  keywords: [
    "Robert Foley",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Web Development",
    "JavaScript Developer",
    "Portfolio",
  ],
  openGraph: {
    title: "Robert Foley – Full-Stack Developer & Creative Problem Solver",
    description:
      "Explore projects, travel, and photography from full-stack developer Robert Foley.",
    url: "https://robertfoley.us",
    images: [
      {
        url: "/profile.jpg",
        alt: "Robert Foley - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robert Foley – Full-Stack Developer & Creative Problem Solver",
    description:
      "Explore projects, travel, and photography from full-stack developer Robert Foley.",
    images: ["/profile.jpg"],
  },
  alternates: {
    canonical: "https://robertfoley.us",
  },
};

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-16 pt-6 sm:pt-10">
      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center">
        <div className="relative space-y-6">
          <div className="pointer-events-none absolute -inset-8 -z-10 bg-gradient-to-tr from-[#cfff04]/10 via-transparent to-[#00ff88]/10 blur-3xl" />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
            Full-Stack Developer & Traveler
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Full-Stack Developer &
            <span className="bg-gradient-to-r from-[#cfff04] via-[#00ff88] to-[#ff6b35] bg-clip-text text-transparent">
              {" "}
              Creative Problem Solver
            </span>
          </h1>
          <p className="max-w-xl text-sm sm:text-base text-base-content/80 leading-relaxed">
            I build thoughtful, functional web experiences—from polished product
            interfaces to tools that make everyday life a little easier. When
            I&apos;m not shipping features, I&apos;m traveling, taking photos,
            and learning from the world around me.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="#projects"
              className="btn rounded-full border-none bg-gradient-to-r from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_35px_rgba(207,255,4,0.6)] hover:from-[#cfff04] hover:to-[#ff6b35]"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="btn btn-ghost rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-sm"
            >
              <Mail className="w-4 h-4" />
              Get In Touch
            </Link>
          </div>

          <div className="mt-6 grid max-w-lg grid-cols-3 gap-4 text-xs text-base-content/70">
            <div className="rounded-2xl border border-white/10 bg-black/40 px-3 py-3">
              <p className="font-semibold text-[#cfff04]">6+ years</p>
              <p>Building for the web</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 px-3 py-3">
              <p className="font-semibold text-[#cfff04]">Production</p>
              <p>Next.js, Node, DB-backed apps</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 px-3 py-3">
              <p className="font-semibold text-[#cfff04]">Also</p>
              <p>Travel, photography, and writing</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-[2.25rem] border border-white/10 bg-gradient-to-b from-white/10 via-slate-900/90 to-black/95 p-1 shadow-[0_18px_80px_rgba(0,0,0,0.85)]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.9rem]">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#cfff04]/20 via-transparent to-[#00ff88]/25 mix-blend-screen" />
              <Image
                src="/profile.jpg"
                alt="Robert Foley"
                className="h-full w-full object-cover"
                width={400}
                height={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <AnimatedSection id="projects" className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
              Selected Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Projects & Experiments
            </h2>
            <p className="mt-2 max-w-xl text-sm text-base-content/80">
              A mix of production apps, npm packages, and personal
              experiments—from calendars and habit trackers to travel tooling.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="text-sm font-medium text-base-content/80 hover:text-[#cfff04] flex items-center gap-1"
          >
            View full portfolio
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <ProjectGrid projects={projects} />
      </AnimatedSection>

      {/* Skills */}
      <AnimatedSection className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
            Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Technologies I Work With
          </h2>
          <p className="max-w-xl text-sm text-base-content/80">
            From product-ready frontends to API layers and data stores, I lean
            on modern tooling that helps ship quickly without sacrificing
            quality.
          </p>
        </div>
        <SkillsGrid />
      </AnimatedSection>

      {/* Experience */}
      <AnimatedSection className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
            Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Career & Education
          </h2>
          <p className="max-w-xl text-sm text-base-content/80">
            From client-facing finance roles to full-stack development—the
            path that shaped how I build.
          </p>
        </div>
        <Timeline />
      </AnimatedSection>

      {/* Resume / CTA */}
      <AnimatedSection className="mt-4">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 via-slate-900/90 to-black shadow-[0_18px_70px_rgba(0,0,0,0.8)] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Interested in working together?
            </h2>
            <p className="text-sm text-base-content/80 max-w-xl">
              I&apos;m open to roles and collaborations where I can design and
              build thoughtful experiences—whether that&apos;s product work,
              tooling, or something a bit more unconventional.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/resume/Robert_Foley_Resume.pdf"
              className="btn rounded-full border-none bg-gradient-to-r from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_35px_rgba(207,255,4,0.6)] hover:from-[#cfff04] hover:to-[#ff6b35]"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
            </a>
            <Link
              href="https://github.com/apmanager001"
              target="_blank"
              className="btn btn-ghost rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-sm"
            >
              View GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/robertfoleyiii/"
              target="_blank"
              className="btn btn-ghost rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-sm"
            >
              View LinkedIn
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
