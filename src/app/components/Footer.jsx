import React from "react";
import Link from "next/link";
import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-base-300/80 bg-base-100/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium">&copy; {year} Robert Foley</p>
          <p className="text-xs opacity-70 mt-1">
            Built with Next.js, Tailwind CSS & DaisyUI
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-3 text-sm"
          >
            <Link href="/" className="hover:text-[#cfff04] transition-colors">
              Home
            </Link>
            <Link
              href="/about"
              className="hover:text-[#cfff04] transition-colors"
            >
              About
            </Link>
            <Link
              href="/travel"
              className="hover:text-[#cfff04] transition-colors"
            >
              Travel
            </Link>
            <Link
              href="/photography"
              className="hover:text-[#cfff04] transition-colors"
            >
              Photographs
            </Link>
            <Link
              href="/contact"
              className="hover:text-[#cfff04] transition-colors"
            >
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/apmanager001"
              target="_blank"
              aria-label="GitHub"
              className="hover:text-[#cfff04] transition-colors"
            >
              <Github className="w-5 h-5" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/robertfoleyiii/"
              target="_blank"
              aria-label="LinkedIn"
              className="hover:text-[#cfff04] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="https://www.instagram.com/foleyautamatic/"
              target="_blank"
              aria-label="Instagram"
              className="hover:text-[#cfff04] transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="https://x.com/RobertFoley_"
              target="_blank"
              aria-label="Twitter/X"
              className="hover:text-[#cfff04] transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="https://robertfoley.substack.com/"
              target="_blank"
              aria-label="Substack"
              className="inline-flex items-center justify-center rounded-full border border-base-300 px-3 py-1 text-xs hover:border-[#cfff04] hover:text-[#cfff04] transition-colors"
            >
              Substack
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
