import React from "react";
import {
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  Instagram,
  Twitter,
} from "lucide-react";
import ContactForm from "../components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Robert Foley for web development projects, collaborations, or just to say hello. Available for freelance work and interesting opportunities.",
  keywords: [
    "Contact",
    "Contact Robert Foley",
    "Hire Developer",
    "Freelance Developer",
    "Web Development Contact",
    "Developer Contact",
    "Project Inquiry",
    "Collaboration",
  ],
  openGraph: {
    title: "Contact | Robert Foley - Full Stack Developer",
    description:
      "Get in touch with Robert Foley for web development projects, collaborations, or just to say hello. Available for freelance work and interesting opportunities.",
    url: "https://robertfoley.dev/contact",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Robert Foley - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Robert Foley - Full Stack Developer",
    description:
      "Get in touch with Robert Foley for web development projects and collaborations.",
    images: ["/profile.jpg"],
  },
  alternates: {
    canonical: "https://robertfoley.dev/contact",
  },
};

const Contact = () => {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 pb-16 pt-6 sm:pt-10">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
        {/* Intro + Form */}
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
              Contact
            </p>
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s work together.
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-base-content/80 leading-relaxed">
              Whether you&apos;re looking for a developer to help ship a
              product, want to collaborate on something new, or just want to say
              hi, feel free to reach out.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 via-slate-900/90 to-black/95 p-5 sm:p-6 shadow-[0_18px_70px_rgba(0,0,0,0.85)]">
            <ContactForm />
          </div>
        </div>

        {/* Direct contact + socials */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-black/60 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.85)]">
            <div className="flex items-center gap-3 mb-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_20px_rgba(207,255,4,0.7)]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-base-content/60">
                  Email
                </p>
                <p className="text-sm font-semibold">
                  <a
                    href="mailto:contact@robertfoley.us"
                    className="hover:text-[#cfff04] transition-colors"
                  >
                    contact@robertfoley.us
                  </a>
                </p>
              </div>
            </div>
            <p className="text-xs text-base-content/70">
              Prefer email? Reach out directly and I&apos;ll get back as soon as
              I can.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/60 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.85)] space-y-4">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#cfff04]" />
              <p className="text-sm font-semibold">Or reach out via social</p>
            </div>
            <p className="text-xs text-base-content/70">
              I&apos;m most active on GitHub and LinkedIn, but you can also find
              me on Instagram and X.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/apmanager001"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-ghost rounded-full border border-white/15 bg-black/40 hover:border-[#cfff04] hover:bg-black/80 gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/robertfoleyiii/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-ghost rounded-full border border-white/15 bg-black/40 hover:border-[#cfff04] hover:bg-black/80 gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/foleyautamatic/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-ghost rounded-full border border-white/15 bg-black/40 hover:border-[#cfff04] hover:bg-black/80 gap-2"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
              <a
                href="https://x.com/RobertFoley_"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-ghost rounded-full border border-white/15 bg-black/40 hover:border-[#cfff04] hover:bg-black/80 gap-2"
              >
                <Twitter className="w-4 h-4" />X
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
